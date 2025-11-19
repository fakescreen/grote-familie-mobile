class Special {

    viewOpacity = 1;

    constructor(action) { 
        this.action = action;
        this.action.countdown = 3;
    }

    update() {
        if(this.action.initiate) {
            
            this.animations();
            this.action.initiate = false;
        }
    }

    goToStart () {
        
        const type = Alpine.store('actions').setView(0);
    }

    snooze () {
        this.viewOpacity= 0;
    }

    animations () {
        
        if(this.action.segment == `emergency` && this.action.animated) {
            
            const timer = setInterval(() => {

                this.action.countdown--;
                if(this.action.countdown <= 0) clearInterval(timer); 

            }, 1.5*1000);
        }

        if(this.action.segment == `booting` && this.action.timeout) {
            
            //console.log("booting with timeout", Number(this.action.timeout) * 1000 + 1, this.action)

            /*this.timeout = setTimeout(() => {
                Alpine.store('actions').setAction(0, false);
            }, Number(this.action.timeout) * 1000 + 1);*/
        }
    }
 }