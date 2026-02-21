class External {

    constructor(action, i18n) { 
        this.action = action;

        if(action.segment=="prototype" && action.target) {
            
            //actionBack("external", action);
            sendOS({external: true, target: action.target});
            console.log(`Attempt to open ${action.target}://#`);
        }
    }
 }