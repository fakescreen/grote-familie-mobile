/**
 * Fetch manifest via WebSocket by ID
 * @param {string} manifestId - The manifest ID to request
 * @returns {Promise<object>} - Promise resolving to the manifest object
 */
function fetchManifestViaWebSocket(manifestId) {
    return new Promise((resolve, reject) => {
        try {
            const ws = new WebSocket('ws://localhost:8080/ws');
            const timeout = setTimeout(() => {
                ws.close();
                reject(new Error('WebSocket connection timeout'));
            }, 3000);

            ws.onopen = () => {
                console.log(`📡 WebSocket connected, waiting for manifest: ${manifestId}`);
            };

            ws.onmessage = (event) => {
                try {
                    const manifest = JSON.parse(event.data);
                    
                    // Only accept manifest that matches our ID
                    if (manifest.id === manifestId) {
                        clearTimeout(timeout);
                        ws.close();
                        resolve(manifest);
                    }
                } catch (e) {
                    clearTimeout(timeout);
                    ws.close();
                    reject(new Error('Failed to parse WebSocket message'));
                }
            };

            ws.onerror = (error) => {
                clearTimeout(timeout);
                reject(new Error('WebSocket error: ' + error));
            };

            ws.onclose = () => {
                clearTimeout(timeout);
            };
        } catch (error) {
            reject(new Error('WebSocket creation failed: ' + error.message));
        }
    });
}
