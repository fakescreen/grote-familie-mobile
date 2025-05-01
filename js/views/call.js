class Call {
        
    timeout = null;

    subtitles = {
        incoming: 'mobile',
        outgoing: 'calling',
        ongoing: 'connected',
        ended: 'call-ended',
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
        this.subtitle = Alpine.store('i18n').t(this.subtitles[this.action.segment]);
    }

    animations () {
        
        // Delays
        const delay = this.action.delay || this.action.timeout;
        
        if(delay && [`outgoing`, `incoming`].includes(this.action.segment))
            this.timeout = setTimeout(() => {
                this.updateSegment(this.action.timeout? 'ended': 'ongoing')
            }, Number(delay) * 1000);
    }

    updateSegment(segment) {

        if(this.timeout) clearTimeout(this.timeout);

        Alpine.store('actions').packages['call'].segment = segment;

        patchBack(Alpine.store('actions').packages['call']);
    }
}