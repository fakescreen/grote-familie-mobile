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
    var message = mock;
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

// Listen for action tick
window.addEventListener('scenario:nextAction', function(event) {
    flowState.action++;
    triggerAction(flowState.actions, flowState.action);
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
    

    if(['sleep', 'ping', 'lockscreen', 'homescreen', 'call', 'special', 'external', 'contact', 'keypad'].includes(action.type)) {
        
        Alpine.store('app').updateCurrentPage(action.type, action);
        pingBack(action.id);

        // External target
        if(action.segment=="prototype" && action.target) {

            console.log(`Attempt to open ${action.target}://#`);
            window.open(`${action.target}://#`, '_blank');
        }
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

// Font size adjustments
document.addEventListener('alpine:init', () => {
    Alpine.data('autoFontSize', function () {
        return {
            fontSize: 64, // Initial large font size
            init() {
                this.$nextTick(() => { // Ensures DOM is fully ready
                    this.adjustFontSize();
                });

                this.$watch('action.typedKeypad', () => {
                    
                    this.adjustFontSize();
                });
            },
            adjustFontSize() {
                const maxWidth = this.$refs.numDisplayContainer.offsetWidth - 80;
                while (this.$refs.numDisplay.scrollWidth > maxWidth && this.fontSize > 10) {
                    this.fontSize--;
                    this.$refs.numDisplay.style.fontSize = this.fontSize + 'px';
                }
            }
        }
    });
});

// Example data
const mock = {
    "autoStart": true,
    "id":"1",
    "init":"sleep", 
    "opponent":"Unknown",
    "title":"Scene 1",
    "ping":{"rewind":true},
    "background":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fwallpaper-1.jpg-1710926800188?alt=media&token=1ecda510-f911-4116-99fd-58a0d94b55e9",
    "actions":[
        {
            "clickable": true,
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            
            "firstname": "Jamie",
            "id":"contact-0",
            "name": "Laster",
            "nickname": "Jazz",
            "phone": "-",
            "type": "contact",
            "interval": 1
        },
        {
            "id":"keypad-0",
            "keypad": "0476858168",
            "type": "keypad",
            "interval": 200
        },
        
        {
            "id":"1",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2FIMG_2428.jpeg-1711206147027?alt=media&token=bc6bd014-c47b-4caf-a4c3-0f372f9b7aca",
            "opponent":"Father",
            "type":"call",
            "interval":40,
            "info":"From Father",
            "segment":"incoming",
            "timeout": "20",
            "ongoing": false,
            "sos": false
        },{
            "info":"I don't know what to say...",
            "id":"j2TX5y3beDOJiWJQ63Zb",
            "type":"notification",
            "segment":"email",
            "text":"I don't know what to say...",
            "avatar":"https://firebasestorage.googleapis.com/v0/b/prop-os.appspot.com/o/accounts%2F1%2Fkoenbetsens_a_profile_picture_in_instagram_of_a_young_adult_wit_9c6f1fa2-2f2e-43c0-9f74-e20352e64f76.png-1709999260244?alt=media&token=c682d996-b1cf-40a3-8b4a-447d7d140544",
            "opponent":"Jazz",
            "interval":1
        },{
            "info":"U do not know me",
            "interval":1,
            "text":"U do not know me",
            "segment":"messages",
            "id":"YiK1d68BK8W6dSsAP8Pt",
            "type":"notification",
            "timeout":5
        },{
            "keypad":"911",
            "type":"keypad",
            "info":"Leading action",
            "id":"keypad-3",
            "clickable":true
        },{
            "timeout":10,
            "segment":"outgoing",
            "keypad":"911",
            "info":"To 911",
            "type":"call",
            "id":"c8d6NkvV2iS3CnI1KafL",
            "interval":0
        },{
            "interval":0,
            "type":"external",
            "segment":"figma",
            "id":"TLiTcGo2NNDvX5YOFlPS",
            "info":"Redirect"
        },{
            "type":"call",
            "interval":0,
            "id":"4SJiSR5aXCIVk5lemD0f",
            "info":"From Unknown",
            "segment":"incoming"
        }
    ],
    "forceClick":false,
    "nickname":"D Jay",
    "i18n":"en",
    "mode":"light",
    "deviceRef":{},
    "timestamp":{},
    "ref":"POC"
};