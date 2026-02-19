document.addEventListener('alpine:init', () => {
    Alpine.store('notifications', {
        list: [],
        lockscreen: true,  // Default to lockscreen (centered notifications)
        responding: false,

        addNotification: function(item) {
            const unique = !this.list.some(notification => notification.id === item.id);

            if(unique) {
                this.list.unshift(new Notification(item));
                setTimeout(() => { this.updateSiblingClasses(); }, 24);
            } 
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
        endResponding: function() {
            this.responding = false;
            this.list.forEach(notification => { notification.blur(); });
        },
        expandNext(notif) {
            setTimeout(() => {
                const el = document.getElementById(notif.id);
                if (el) {
                    el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, cancelable: true }));
                }
            }, 80);
        }
    });
});

/* Notification */
class Notification {

    threshold = 300;
    expanded = false;
    sendable = false;
    touchable = false;
    sent = false;
    currentInput = "";
    progress = 0;
    

    constructor(item) {
        Object.assign(this, item);

        this.el = null;
        this.state = this.segment;
        this.currentTime = this.convertAudioTime(+this.audioDuration);
    }

    expand(e) {
        
        Alpine.store('notifications').responding = true;
        this.el = e.target;

        this.expanded = true;
        setTimeout(() => { this.touchable = true; }, 380);
        //e.target.parentElement.querySelector('.notifications')?.classList.add('overlay');

        //document.body.classList.add('responding');
        this.el.parentElement.querySelector('.respondable')?.classList.remove('respondable');
        this.el.classList.add('respondable');
        
        if(this.segment == "text") {
            const input = e.target.querySelector('input');
            input.value = "";
            setTimeout(() => { input.focus(); }, 400);
        } 
        else if(this.segment == "audio") {
            this.progress = 0;
            this.currentTime = this.convertAudioTime(+this.audioDuration);
            setTimeout(() => {
                this.startAudio();
            }, 600);
        }
    }

    blur() {
        this.expanded = false;
        this.sendable = false;
        this.sent = false;
        this.state = this.segment;
        this.currentInput = "";
        this.progress = 0;
        this.playing = false;
    }

    record() {
        if(this.state != "rec") this.sendable = false;
        else this.sendable = true;
        
        this.state = "rec";

        if(!this.sendable) {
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
