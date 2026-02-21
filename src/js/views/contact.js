class Contact {
        
   constructor(action) { 
        this.action = action;
    }

    message() {
        const next_action = evaluateNextAction(this.action.id, ['external', 'notification', 'single']);
        if(next_action?.response === true) {
            Alpine.store('actions').retract()
            Alpine.store('notifications').expandNext(next_action);
        }
    }
}