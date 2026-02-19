let globalManifestWs = null;
let reconnectAttempts = 0;
let intentionalClose = false;
const maxReconnectAttempts = 10;
const baseReconnectDelay = 1000;

/**
 * Connect to WebSocket and listen for manifest
 * Server sends manifest immediately on connection
 * Auto-reconnects on unexpected disconnection
 * @param {function} onManifest - Callback when manifest received
 * @returns {function} - Cleanup function
 */
function connectToManifest(onManifest) {
    // Don't create duplicate connections
    if (globalManifestWs && globalManifestWs.readyState === WebSocket.OPEN) {
        console.log('🔌 WebSocket already connected');
        return () => closeManifestConnection();
    }
    
    console.log('🔌 Connecting to WebSocket...');
    intentionalClose = false;
    
    globalManifestWs = new WebSocket('ws://127.0.0.1:8080/ws');
    
    globalManifestWs.onopen = () => {
        console.log('✅ WebSocket connected, sending ready signal...');
        reconnectAttempts = 0; // Reset on successful connection
        
        // Send ready signal to request manifest
        // This ensures manifest is sent even if the snapshot listener already fired
        globalManifestWs.send(JSON.stringify({ ready: true }));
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
    
    globalManifestWs.onclose = (event) => {
        console.log('⏹️  WebSocket disconnected');
        globalManifestWs = null;
        
        // Auto-reconnect unless intentionally closed
        if (!intentionalClose && reconnectAttempts < maxReconnectAttempts) {
            const delay = Math.min(baseReconnectDelay * Math.pow(2, reconnectAttempts), 30000);
            reconnectAttempts++;
            console.log(`🔄 Reconnecting in ${delay}ms (attempt ${reconnectAttempts}/${maxReconnectAttempts})...`);
            setTimeout(() => {
                connectToManifest(onManifest);
            }, delay);
        } else if (reconnectAttempts >= maxReconnectAttempts) {
            console.error('❌ Max reconnect attempts reached');
        }
    };
    
    // Return cleanup function
    return () => closeManifestConnection();
}

/**
 * Close WebSocket connection intentionally (no auto-reconnect)
 */
function closeManifestConnection() {
    intentionalClose = true;
    reconnectAttempts = 0;
    if (globalManifestWs) {
        globalManifestWs.close();
        globalManifestWs = null;
    }
}