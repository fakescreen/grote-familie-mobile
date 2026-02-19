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
        source: null,
        populated: false,
        manifest: {},
        i18n: {},
        sleep: false,
        current: {
            actionId: null,
            index: null,
        },
        past: {
            actionId: null,
        },
        views: [],
        action: null,
        actions: [],

        loadManifest: async function () { 
            const urlParams = new URLSearchParams(window.location.search);
            let manifestParam = urlParams.get('manifest');

            if (manifestParam) {
                
                connectToManifest((manifest) => {
                    
                    // Populate from stream
                    if (!this.populated) {
                        this.manifest = manifest;
                        this.source = 'websocket';
                    
                        Alpine.nextTick(() => this.populate());
                    } 
                    else if(this.manifest) {

                        // Update Patch
                        if(this.manifest && manifest.patch && JSON.stringify(manifest.patch) !== JSON.stringify(this.manifest.patch)) {
                            processPatch(manifest.patch)
                        }
                    }
                });
            }
            else {
                this.manifest = mock;
                Alpine.nextTick(() => this.populate());
            }

            
        },

        populate: async function () {

            // Load i18n
            if(!Alpine.store('i18n').current(this.manifest?.i18n)){
                await Alpine.store('i18n').loadLanguage(this.manifest.i18n);
            }

            // Preload start view
            if(this.manifest.init != "action") {
                
                if(this.manifest.init == "sleep") {
                    this.sleep = true;
                    this.manifest.init = "lockscreen";
                }
            }

            this.actions = this.manifest.actions.filter(action => action.id != undefined);
            this.views = this.manifest.actions.filter(action => action.type !== 'notification');

            this.views.forEach((view, key) => {
                addComponent(`html/view-${view.type}.html`, `view-${view.id}`, (key + 1) * 40)
            });

            // Load notifications layer
            addComponent(`html/view-notifications.html`, `notifications`);
            this.presetNotifications(this.manifest.autoStart);
            
            // Load dark/light mode
            window.document.body.classList.add(this.manifest.mode);

            // display first view
            if(this.views.length)
                this.setNextAction(0, this.manifest.autoStart);

            this.populated = true;
        },

        updateAction: function (index, patch) {

            if(patch && this.actions[index]) {
                Object.assign(this.actions[index], patch);
            }
        },

        setAction: function (index, play = false) {
            
            index = this.current.index = (index < this.actions.length)? index: index -1;
            const type = this.actions[index].type;

            if(type == "notification") {
                Alpine.store('notifications').addNotification(this.actions[index]);
            } else this.setView(index);
            
            if(play) this.setNextAction(++index, play);
            
            patchBack(Alpine.store('actions').action);

            return type;
        },

        setNextAction: function (id, play = false) {
            
            if(id < this.actions.length) {
                const interval = this.actions[id].interval;
                
                if(play && interval)
                    setTimeout(() => { this.sleep = false; this.setAction(id, play); }, interval? interval * 1000: 1);    
            }
        },

        setView: function (index = null) {
            
            if(this.action) this.action.initiate = false;

            this.past.actionId = (index === null)? null: this.current.actionId;
            this.current.actionId = (index === null)? null: this.actions[index].id;
            this.action = (index === null)? null: this.actions[index];

            // Update notifications lockscreen state
            Alpine.store('notifications').lockscreen = (index === null);

            if(this.action) this.action.initiate = true;
        },



        presetNotifications: function (reset = false) {

            if(reset) Alpine.store('notifications').clearNotifications();

            for (let n = 0; n < this.actions.length; n++) {

                if(this.actions[n].type == "notification" && this.actions[n].interval == 0) this.setAction(n);
                else break;
            }
        },

        transition: function (id) {
            
            return id == this.current.actionId? 'current z-20 translate-x-0': id == this.past.actionId? 'z-10 -translate-x-full': 'translate-x-full';
        },

        next: function () {
            const nextIndex = this.current.index +1;

            if(nextIndex < this.actions.length) {

                this.setAction(nextIndex, true);

                this.action.play = true;
                patchBack(this.action);
            }
        },

        retract: function () {
            this.setView(null)
        }
    });
    Alpine.store('actions').loadManifest();
});

/*
    WS Messaging
*/
function processPatch(patch) {   
    
    if(Alpine.store('actions').action?.id === patch.id) { return; }

    if(patch?.type == "sleep" && !patch.segment) {
        Alpine.store('actions').sleep = false;
    }
    else if(patch?.reset === true) {
        
        window.location.reload();
    }
    else if(patch) {
        
        const index = Alpine.store('actions').actions.findIndex(action => action.id === patch.id);

        if(index >= 0) {
            const type = Alpine.store('actions').setAction(index, patch.play);

            Alpine.store('actions').sleep = false;

            // 🚧 CHECK IF CORRECT: 
            if(type != "notification" && patch.segment) {
                Alpine.store('actions').action.segment = patch.segment;
            }
        }
    }
};

/*
    Simulator functions
*/
function triggerAction(n) {

    action = flowState.actions[n];
    if(!action) return;
    
    flowState.action = n;
    nextAction = flowState.actions[++n];

    if(action.type == "notification"){
        Alpine.store('notifications').addNotification(action);
    }
    else {
        Alpine.store('app').updateCurrentPage(action.type, action);
        
        /*/ External target
        if(action.segment=="prototype" && action.target) {
            
            console.log(`Attempt to open ${action.target}://#`);
            actionBack(action);
            
        }

        // Proximity
        if(action.type=="call" && action.proximity) {
            actionBack(action);
        }*/
    }

    if(nextAction && nextAction.interval) {
        
        flowState.lastTimeout = setTimeout(() => {
            triggerAction(n);
        }, nextAction.interval*1000);
    } 
    else if(nextAction && action.type == "notification") {
        
        triggerAction(n);
    }

    patchBack(Alpine.store('actions').action);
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

function getAction(id_or_index) {

    if(!id_or_index) return null;

    if(typeof id_or_index === 'number') {
        return Alpine.store('actions').actions[id_or_index] || null;
    }
    
    return Alpine.store('actions').actions.find(action => action.id === id_or_index) || null;
}

function updateAction(id, patch) {
  
    const index = Alpine.store('actions').actions.findIndex(action => action.id === id);
    
    if(index >= 0) {
        Alpine.store('actions').actions[index] = {...Alpine.store('actions').actions[index], ...patch};
    }
    else return null;
    

    patchBack({id:id, ...patch});
}


// Send message back to Controller
function patchBack(patch = null) {

    Alpine.store('actions').manifest.patch = patch;

    if (globalManifestWs && globalManifestWs.readyState === WebSocket.OPEN) {
        globalManifestWs.send(JSON.stringify({patch: Alpine.store('actions').manifest.patch}));
    }
    else console.log("🌐 WS: would send patch", patch)
}



// Send message back to Controller
function sendBack(type, action) {

    const message = {
        action: true,
        type: type,
        action: Alpine.raw(action)
    }

    if(window.location.href.includes("scene") || Alpine.store('actions').source) window.parent.postMessage(message, "*");
    else console.log(message);
}

function sendOS(action) {

    if (globalManifestWs && globalManifestWs.readyState === WebSocket.OPEN) {
        globalManifestWs.send(JSON.stringify({os: action}));
    }
    else console.log("🌐 WS: would send OS", action);
}

randint = function (min, max){
    if(typeof max !== 'number') max = max.length-1;
    return min + Math.round(Math.random()*(max-min));
}

// Internal navigating
evaluateNextAction = function(id, appTypes, patch = null) {
    
    // When an explicit non cleared is present, do not evaluate further
    if(Alpine.store("actions").manifest.cleared === false) { return; }
    
    const origIndex = id? Alpine.store("actions").actions.findIndex(item => item.id === id)+1: 0;
    const actions = Alpine.store("actions").actions.slice(origIndex);
    
    const matchIndex = actions.findIndex(item => appTypes.includes(item.type));
    const actionIndex = matchIndex !== -1 ? origIndex + matchIndex : null;
    
    if(matchIndex > -1){
        if(patch) Alpine.store('actions').updateAction(actionIndex, patch);
        Alpine.store('actions').setAction(actionIndex, true);
        return Alpine.store("actions").actions[actionIndex];
    }
    return null;
}

addComponent = function(location, targetId, delay = 10) {
    setTimeout(() => {
        const target = document.getElementById(targetId);
        
        if(!target) throw new Error(`Target element ${targetId} not found`);
        else {  
            htmx.ajax('GET', location, `#${targetId}`);
        }
    }, delay);
}

wakeUp = function() {
    Alpine.store('actions').sleep = false;
    patchBack({id: null, type: "sleep", segment: false}); 
}

settings = function(key) {
    return Alpine.store('actions').manifest[key] || null;
}

/*/ Receive scenario update from Controller 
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
}*/

