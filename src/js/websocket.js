let globalManifestWs = null;

/**
 * Connect to WebSocket and listen for manifest
 * Server sends manifest immediately on connection
 * @param {function} onManifest - Callback when manifest received
 * @returns {function} - Cleanup function
 */
function connectToManifest(onManifest) {
    console.log('🔌 Connecting to WebSocket...');
    
    globalManifestWs = new WebSocket('ws://127.0.0.1:8080/ws');
    
    globalManifestWs.onopen = () => {
        console.log('✅ WebSocket connected, waiting for manifest...');
    };
    
    globalManifestWs.onmessage = (event) => {

        // Ignore empty or non-JSON-looking messages
        if (!event.data || !event.data.startsWith('{')) {
            console.log('⚠️ Ignoring non-manifest message');
            return;
        }
        
        try {
            const manifest = JSON.parse(event.data);
            console.log('📦 Received manifest:', manifest.title);
            onManifest(manifest);
        } catch (e) {
            console.error('❌ Failed to parse message:', e);
        }
    };
    
    globalManifestWs.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
    };
    
    globalManifestWs.onclose = () => {
        console.log('⏹️  WebSocket disconnected');
        globalManifestWs = null;
    };
    
    // Return cleanup function
    return () => {
        if (globalManifestWs) {
            globalManifestWs.close();
            globalManifestWs = null;
        }
    };
}