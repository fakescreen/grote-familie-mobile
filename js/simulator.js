/*
    Event Listeners
*/
document.addEventListener('alpine:init', () => {

    // Listen for messages from parent window
    window.addEventListener('message', (event) => {

        const message = (typeof event.data == 'string')? JSON.parse(event.data): event.data;
        
        if(message.id) {
            Alpine.store('app').updateCurrentPage(message.init, message);
            flowState.init = message;
            // Run scenario
            if(message.autoStart) scenario(message.actions);
            else flowState.actions = message.actions;
        } else {
            // Controller overrides
            controller(message);
        }
    });

   // Use mock data when required
   if(!window.location.href.includes("scene")) 
   {
    var message = {"id":"1","autoStart": true,"deviceName":"2nd iPhone","background":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fbackground-3.jpg-1710871538400?alt=media&token=aa1b13c5-442b-4991-97be-3c5e4cbac2f8","mode":"light","i18n":"en","nickname":"Jay","actions":[{"info":"From Miss K.","opponent":"Miss K.","type":"call","interval":3,"segment":"incoming","avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_creative_grungy_instagram_avatar_made_by_a_teenag_09488974-5646-4f02-af95-3c13981e58d5.png-1710854365795?alt=media&token=6a13883e-f8fb-436d-8eb7-b87a4ef32dc9"},{"info":"I don't know","type":"notification","segment":"messages","avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544","interval":2,"opponent":"Jazz","text":"I don't know"},{"type":"external","info":"Redirect","segment":"figma"},{"clickable":true,"type":"keypad","keypad":"911","info":"Leading action"},{"segment":"outgoing","info":"To 911","timeout":10,"opponent":"Unknown","type":"call","keypad":"911"}],"title":"Scene 1","deviceId":"1","init":"lockscreen","ref":"POC"};
    window.postMessage(JSON.stringify(message), window.location.origin);
   }
});

// Reactivity after component load
document.addEventListener('htmx:afterSwap', (event) => {
    if (event.detail.target.id === 'pageA' || event.detail.target.id === 'pageB')
    {
        //Alpine.initTree(event.detail.target);
    }
});

/*
    Simulator functions
*/

var flowState = {
    action: 0,
    actions: [],
    lastTimeout: null,
    init: null
}

// Run Scenario from manifest
function scenario(actions) {
    flowState.actions = actions;

    // Handle first interval
    first = actions[0];
    if(first && first.interval) {

        flowState.lastTimeout = setTimeout(() => {
            triggerAction(flowState.actions, 0);
        }, first.interval*1000);
    }
}

function triggerAction(actions, n) {

    if(!actions.length > n) return null;
    action = actions[n];
    nextAction = actions[++n];
    

    if(['sleep', 'ping', 'lockscreen', 'homescreen', 'call'].includes(action.type)) {
        Alpine.store('app').updateCurrentPage(action.type, action);
        pingBack(action.id);
    }
    else if(action.type == "notification"){
        Alpine.store('notifications').addNotification(action);
    }

    if(nextAction && nextAction.interval) {
        
        
        flowState.lastTimeout = setTimeout(() => {
            triggerAction(actions, n);
        }, nextAction.interval*1000);
    }
}

// Receive scenario update from Controller
function controller(event) {
    // Start Play
    if(event.startPlay && flowState.actions) {
        scenario(flowState.actions);
    }

    // Jump to Action
    else if(event.forceAction) {
        if(flowState.lastTimeout) {
            clearTimeout(flowState.lastTimeout);
        }
        triggerAction(flowState.actions, event.index);
    }

    // Rewind and Pause
    else if(event.rewind) {
        
        if(flowState.lastTimeout) {
            clearTimeout(flowState.lastTimeout);
        }
        flowState.action = 0;
        Alpine.store('app').updateCurrentPage(flowState.init.init, flowState.init);
        Alpine.store('notifications').list = [];
    }

    // Forward and Pause
    else if(event.forward) {
        
        if(flowState.lastTimeout) {
            clearTimeout(flowState.lastTimeout);
        }
        flowState.action = flowState.actions.length-1;
        triggerAction(flowState.actions, flowState.action);
        
        Alpine.store('notifications').list = [];
    }
}

// Send message back to Controller
function pingBack(actionId) {
    window.parent.postMessage({
        type: "pingback",
        actionId: actionId
    }, "*");
}