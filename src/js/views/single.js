class Single {

    cameraStream = null;
    cameraActive = false;

    constructor(action) {
        this.action = action;

        if (action.segment == "camera")
            sendOS({ camera: true });
    }

    update() {

        if (this.action.initiate) {
            if (this.action.segment === 'camera') {
                this.initializeCamera();
            }
            this.action.initiate = false;
        }
    }


    initializeCamera() {
        const player = document.getElementById('cameraVideo');
        if (!player) return;

        const facingMode = this.action.frontfacing ? 'user' : 'environment';

        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: { facingMode: facingMode } })
                .then(stream => {
                    this.cameraStream = stream;
                    this.cameraActive = true;
                    player.srcObject = stream;
                })
                .catch(err => {
                    console.error('Camera access error:', err);
                    alert('Could not access camera. Please ensure you have granted camera permissions.');
                });
        } else {
            alert('Your browser does not support camera access');
        }
    }

    stopCamera() {
        if (this.cameraStream) {
            this.cameraStream.getTracks().forEach(track => track.stop());
            this.cameraActive = false;
            this.cameraStream = null;
        }
    }

    captureImage() {
        if (!this.cameraActive) return null;

        const video = document.getElementById('cameraVideo');
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video, 0, 0);
        return canvas.toDataURL('image/jpeg');
    }

    toggleCameraFacing() {
        this.action.frontfacing = !this.action.frontfacing; this.initializeCamera();
    }
}