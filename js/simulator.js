/*
    Flow State
*/
var flowState = {
    action: -1,
    actions: [],
    lastTimeout: null,
    init: null
}

/*
    Alpine
*/
document.addEventListener('alpine:init', () => {

    Alpine.store('actions', {
        loaded: false,
        manifest: {},
        views: [],
        sleep: false,
        current: {
            view: '',
            package: {},
            action: 0
        },
        past: {
            view: '',
            package: {},
        },
        packages: {},
        transitions: {'sleep': "fade"},

        init: function () { 

            if(manifest.loaded) {
                this.loaded = true; 
                this.manifest = manifest.data;
            }
        },

        populate: async function () {
            
            // Load i18n
            if(!Alpine.store('i18n').current(this.manifest?.i18n)){
                await Alpine.store('i18n').loadLanguage(this.manifest.i18n);
            }
            
            // Define views
            this.views = [...new Set(this.manifest.actions.map(item => item.type).filter(type => type !== 'notification'))];
            
            // Preload start view
            if(this.manifest.init != "action") {
                
                if(this.manifest.init == "sleep") {
                    this.sleep = true;
                    this.manifest.init = "lockscreen";
                }

                this.views.unshift(this.manifest.init);

                let { actions, ...start } = this.manifest;
                this.manifest.actions.unshift(start);
            }
            
            // Load views
            this.views.forEach((view, key) =>
                setTimeout(() => htmx.ajax('GET', `html/view-${view}.html`, `#view-${view}`), (key + 1) * 120)
            );

            setTimeout(() => htmx.ajax('GET', `html/view-notifications.html`, `#notifications`), 10)
            
            // Load app level
            window.document.body.classList.add(this.manifest.mode);

            // first non-notification action
            viewAction = this.manifest.actions.findIndex(action => action.type !== 'notification');
            
            // display first view
            if(viewAction > -1)
                this.setAction(viewAction, this.manifest.autoStart);

            this.presetNotifications(this.manifest.autoStart);
        },

        setAction: function (index, play = false) {
            
            let id = this.current.action = (index < this.manifest.actions.length)? index: index -1;

            if(this.manifest.actions[id].type == "notification") {
                Alpine.store('notifications').addNotification(this.manifest.actions[id]);
            } else this.setView(id);
            
            if(play) this.setNextAction(++id, play);
            pingBack(id);
        },

        setNextAction: function (id, play = false) {

            if(id < this.manifest.actions.length) {
                const interval = this.manifest.actions[id].interval;
                
                if(play && interval)
                    setTimeout(() => { this.sleep = false; this.setAction(id, play); }, interval? interval * 1000: 1);    
            }
        },

        setView: function (id) {

            this.past.view = this.current.view;
            
            this.current.view = this.manifest.actions[id].type || this.manifest.actions[id].init;
            this.packages[this.current.view] = this.manifest.actions[id];
        },

        patchCurrentSegment: function (segment) {
            
            this.sleep = false;

            if(segment)
                this.packages[this.current.view].segment = segment;
        },

        presetNotifications: function (reset = false) {

            if(reset) 
                Alpine.store('notifications').clearNotifications();

            else for (let n = 1; n < this.manifest.actions.length; n++) {

                if(this.manifest.actions[n].type == "notification" && this.manifest.actions[n].interval == 0) this.setAction(n);
                else break;
            }
        },

        transition: function (view) {
            const style = this.transitions[view] || "push";

            //if(style == "fade") return view == this.current.view? 'z-50 opacity-100': 'z-50 opacity-0 pointer-events-none';
            if(style == "push") return view == this.current.view? 'current z-20 translate-x-0': view == this.past.view? 'z-10 -translate-x-full': 'translate-x-full';
            if(style == "modal") return view == this.current.view? 'current z-20 translate-y-0' : 'z-10 translate-y-full';
        },

        isVisible: function(view) {
            return (this.current.view == view || this.past.view == view);
        },

        next: function () {
            const nextIndex = this.current.action +1;

            if(nextIndex < this.manifest.actions.length) {

                patchBack(this.manifest.actions[nextIndex]);
                this.setAction(nextIndex, true);
            }
        }
    });
});


/*
    DOM Messaging
*/
window.addEventListener('message', async (event) => {
    const message = event.data;

    // Start of manifest
    if(message.init) {

        if (window.Alpine) {
            Alpine.store("actions").loaded = true;
            Alpine.store("actions").manifest = message;
        }
        else {
            manifest.loaded = true;
            manifest.data = message;
        }
    
    } else if(message.patch) {

        console.log(message.patch)
        if(message.patch.reset) {

            Alpine.store('notifications').clearNotifications();
            Alpine.store('actions').manifest = message.patch.pristine;
            Alpine.store('actions').populate();
        } 
        else {
            const index = Alpine.store('actions').manifest.actions.findIndex(action => action.id === message.patch.id);
        
            if(index >= 0) {
                Alpine.store('actions').setAction(index, message.patch.play);
                Alpine.store('actions').patchCurrentSegment(message.patch?.segment)
            }
        }
    }
});

/*/ Listen for action tick
window.addEventListener('scenario:nextAction', function() {
    
    if(flowState.action < 0) flowState.action = 0;
    triggerAction(++flowState.action);
});*/

/*
    Simulator functions
*/
function triggerAction(n) {

    action = flowState.actions[n];
    if(!action) return;

    pingBack(n);
    
    flowState.action = n;
    nextAction = flowState.actions[++n];

    if(action.type == "notification"){
        Alpine.store('notifications').addNotification(action);
    }
    else {
        Alpine.store('app').updateCurrentPage(action.type, action);
        
        // External target
        if(action.segment=="prototype" && action.target) {
            
            console.log(`Attempt to open ${action.target}://#`);
            actionBack(action);
        }

        // Proximity
        if(action.type=="call" && action.proximity) {
            
            actionBack(action);
        }
    }

    if(nextAction && nextAction.interval) {
        
        flowState.lastTimeout = setTimeout(() => {
            triggerAction(n);
        }, nextAction.interval*1000);
    } 
    else if(nextAction && action.type == "notification") {
        
        triggerAction(n);
    }
}

function negotiateInterval(n) {
    action = flowState.actions[n];

    if(action && action.interval) {

        flowState.lastTimeout = setTimeout(() => {
            triggerAction(n);
        }, action.interval*1000);

        return true;
    } 
    else return false;
}

// Receive scenario update from Controller
function controller(ping) {
    if(!flowState.actions) return;
    
    // Handle first interval 
    if(ping.startPlay) negotiateInterval(0);

    // Play-Pause
    else if(ping.index === undefined) {

        if(flowState.lastTimeout) clearTimeout(flowState.lastTimeout);
        if(ping.playing) {
            triggered = negotiateInterval(++flowState.action);
            if(!triggered) triggerAction(flowState.action);
        }
    }

    // Jump to Action
    else if(ping.playing) {
        if(flowState.lastTimeout) clearTimeout(flowState.lastTimeout);
        triggerAction(ping.index);
    }

    // Reset
    else if(ping.index === 0) {
        Alpine.store('app').updateCurrentPage(flowState.init.init, flowState.init);
        Alpine.store('notifications').clearNotifications();

        flowState.action = -1;
    }
}

// Send message back to Controller
function pingBack(actionId) {
    if(window.location.href.includes("scene"))

        window.parent.postMessage({
            type: "pingback",
            actionId: actionId
        }, "*");
}

// Send message back to Controller
function patchBack(patch) {

    const message = {
        type: "patch",
        patch: {id: patch.id, type: patch.type, segment: patch.segment, play: true}
    }

    if(window.location.href.includes("scene")) window.parent.postMessage(message, "*");
    else console.log(message);
}

// Send message back to Controller
function actionBack(type, package) {

    const message = {
        action: true,
        type: type,
        package: Alpine.raw(package)
    }

    if(window.location.href.includes("scene")) window.parent.postMessage(message, "*");
    else console.log(message);
}

randint = function (min, max){
    if(typeof max !== 'number') max = max.length-1;
    return min + Math.round(Math.random()*(max-min));
}

// Internal navigating
evaluateNextAction = function(notif) {
            
    const notifIndex = Alpine.store("actions").manifest.actions.findIndex(item => item.id === notif.id);
    const matchIndex = Alpine.store("actions").manifest.actions.slice(notifIndex + 1).findIndex(item => item.type === notif.appType);
    const actionIndex = matchIndex !== -1 ? notifIndex + 1 + matchIndex : false;
    
    if(actionIndex) {

        notif.faded = true;
        notif.first = false;
        Alpine.store('actions').setAction(actionIndex, true);
    }
}