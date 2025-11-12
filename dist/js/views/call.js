class Call {
        
    timeout = null;

    subtitles = {
        incoming: 'mobile',
        outgoing: 'calling',
        ongoing: 'connected',
        ended: 'call-ended',
        missed: 'missed'
    }

    videoSubtitles = {
        incoming: 'call-video',
        outgoing: 'calling-video',
        ongoing: 'connected',
        ended: 'call-ended-video',
        missed: 'missed'
    }

    constructor(action, i18n) { 
        this.action = action;

        this.styling();
        this.animations();

        if(this.action.proximity)
            actionBack( "call", this.action);
    }

    styling () {
        
        this.bgOpacity = ['ended', 'missed'].includes(this.action.segment)? 'opacity-25': 'opacity-80';
        this.bgSecondary = ['ended', 'missed'].includes(this.action.segment)? 'bg-black': 'bg-white';
        this.titleSize = ['incoming', 'ongoing'].includes(this.action.segment)? 'text-xl': 'text-3xl';
        this.subtitle = Alpine.store('i18n').t(
            this.action.videocall? 
                this.videoSubtitles[this.action.segment] : this.subtitles[this.action.segment]);
    }

    animations () {
        
        // Delays
        if(this.action.delay && [`outgoing`, `incoming`].includes(this.action.segment)) {
            this.timeout = setTimeout(() => {
                this.updateSegment('ongoing', false)
            }, Number(this.action.delay) * 1000);
        }

        if(this.action.timeout && [`outgoing`, `incoming`].includes(this.action.segment)) {
            this.timeout = setTimeout(() => {
                this.updateSegment('ended', false)
            }, Number(this.action.timeoutInterval) * 1000);
        }
    }

    updateSegment(segment, clearTimers = true) {

        Alpine.store('actions').packages['call'].segment = segment;
        patchBack(Alpine.store('actions').packages['call']);

        if(this.timeout && clearTimers) clearTimeout(this.timeout);
    }
}