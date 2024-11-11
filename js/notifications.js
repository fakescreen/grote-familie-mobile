document.addEventListener('alpine:init', () => {
    Alpine.store('notifications', {
        list: [],
        lockscreen: false,
        responding: false,
        addNotification: function(item) {
            console.log(item);
            this.list.unshift(new Notification(item));
            setTimeout(() => { this.updateSiblingClasses(); }, 24);
        },
        updateSiblingClasses: function() {
            this.list.forEach((notification, index) => {
                notification.faded = index >= 1;
                notification.first = !index;
                if(notification.timeout) this.timeoutNotification(notification);      
            });
        },
        timeoutNotification: function(notification) {
            setTimeout(() => {
                notification.faded = true;
                notification.first = false;
            }, notification.timeout *1000);
        },
        clearNotifications: function() {
            this.list = [];
        },
    });
});

/* Notification */
class Notification {

    treshold = 300;
    expanded = false;

    constructor(item) {
        Object.assign(this, item);

        
        this.state = this.segment;
        this.sendable = false;
        this.sent = false;

        this.currentInput = "";
        this.progress = 0;
        this.playing = false;
        this.currentTime = this.convertAudioTime(+this.audioDuration);
    }

    expand(e) {
        Alpine.store('notifications').responding = true;

        //this.expanded = true;
        //e.target.parentElement.querySelector('.notifications')?.classList.add('overlay');

        //document.body.classList.add('responding');
        e.target.parentElement.querySelector('.respondable')?.classList.remove('respondable');
        e.target.classList.add('respondable');
        
        //if(this.segment == "text") {
        //    setTimeout(() => { e.target.querySelector('input')?.focus(); }, 400);
        //} else 

        if(this.segment == "audio") {
            this.progress = 0;
            this.currentTime = this.convertAudioTime(+this.audioDuration);
            setTimeout(() => {
                this.startAudio();
            }, 600);
        }
    }

    record(mode) {
        this.state = "rec";
        this.sendable = !mode;

        if(mode) {
            this.progress = 0;
            this.currentInput = this.convertAudioTime(0);

            const interval = setInterval(() => {
                if(this.state != "rec" || this.sendable) {
                    this.progress = 0;
                    clearInterval(interval);
                } 
                else this.currentInput = this.convertAudioTime(++this.progress);
            }, 1000);
        }
    }

    startAudio() {
        this.progress = +this.audioDuration;
        this.currentTime = this.convertAudioTime(this.progress-1);
        const interval = setInterval(() => {
            --this.progress;
            this.currentTime = this.convertAudioTime(this.progress-1);
            if(!this.progress) {
                this.currentTime = this.convertAudioTime(+this.audioDuration);
                clearInterval(interval);
            }
        }, 1000);
    }

    convertAudioTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    }

    handleInput(e) {
        this.currentInput = Array.from(this.responseText).slice(0, e.target.value.length).join('');
        this.sendable = this.currentInput.length > 0;
    }

    /*handleEnter(e) {
        this.sendable = false;

        e.target.parentElement.classList.add('opacity-40')
        this.currentInput = `${Alpine.store('i18n').t('sending')}...`;
        setTimeout(() => { 
            this.currentInput = this.responseText;
            e.target.parentElement.classList.remove('opacity-40')
            e.target.parentElement.classList.add('sent');
        }, 800);
        setTimeout(() => { 
            document.body.classList.remove('responding');
            e.target.parentElement.classList.remove('sent');
            e.target.closest('.respondable')?.classList.remove('respondable');
            this.currentInput = "";
            e.target.value = "";
            e.target.blur();
        }, 5000);
    }*/

    send(e) {
        setTimeout(()=>{
            this.sent = true;
            this.sendable = false;
        }, 320)
    }
}
