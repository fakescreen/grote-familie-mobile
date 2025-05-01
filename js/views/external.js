class External {

    constructor(action, i18n) { 
        this.action = action;

        if(action.segment=="prototype" && action.target) {
            
            actionBack("external", action);
            console.log(`Attempt to open ${action.target}://#`);
        }
    }
 }