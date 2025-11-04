/**
 * Example: Using Rhubarb JSON with wolf3d_head_bust.glb
 * This demonstrates how to integrate the Rhubarb lip-sync with the GLB model
 */

const RhubarbLipSync = require('./rhubarb_integration');

// Example Rhubarb JSON data
const exampleRhubarbData = {
    "metadata": {
        "soundFile": "goodmorning_sir.wav",
        "duration": 2.69
    },
    "mouthCues": [
        {"start": 0.00, "end": 0.01, "value": "X"},
        {"start": 0.01, "end": 0.07, "value": "A"},
        {"start": 0.07, "end": 0.31, "value": "B"},
        {"start": 0.31, "end": 0.45, "value": "C"},
        {"start": 0.45, "end": 0.58, "value": "D"},
        {"start": 0.58, "end": 0.70, "value": "B"},
        {"start": 0.70, "end": 2.69, "value": "X"}
    ]
};

// Three.js integration example with NodeCG workspace control
function initializeLipSync() {
    let lipSync = null;
    let headMesh = null;
    let animationId = null;

    // Three.js GLB loader setup
    const loader = new THREE.GLTFLoader();
    loader.load('./wolf3d_head_bust.glb', (gltf) => {
        const model = gltf.scene;

        // Find the head mesh (adjust selector based on your GLB structure)
        headMesh = model.getObjectByName('head') ||
                  model.children.find(child => child.isMesh);

        if (headMesh && headMesh.morphTargetDictionary) {
            console.log('Available morph targets:', Object.keys(headMesh.morphTargetDictionary));

            // Initialize with example data (this will be overridden by workspace data)
            lipSync = new RhubarbLipSync();
            lipSync.loadRhubarbData(exampleRhubarbData);

            // Start animation loop that responds to workspace controls
            startAnimationLoop();

        } else {
            console.error('No suitable mesh found or no morph targets available');
        }
    });

    function startAnimationLoop() {
        const animate = () => {
            if (lipSync && headMesh) {
                // Apply mouth animation based on current lip sync state
                lipSync.applyToThreeJSMesh(headMesh, 'mouthOpen');

                // Send frame data to NodeCG if available
                if (typeof nodecg !== 'undefined' && lipSync.isPlaying) {
                    const frameData = lipSync.getAnimationFrame();
                    nodecg.sendMessage('lipSyncFrame', frameData);
                }
            }

            animationId = requestAnimationFrame(animate);
        };

        animate();
    }

    // NodeCG integration for workspace control
    if (typeof nodecg !== 'undefined') {
        // Listen for lip sync data updates from workspace
        nodecg.Replicant('lipSyncData').on('change', (newValue) => {
            if (newValue && newValue.rhubarbData && lipSync) {
                lipSync.loadRhubarbData(newValue.rhubarbData);
                console.log('Updated lip sync data from workspace');
            }
        });

        // Listen for control updates from workspace
        nodecg.Replicant('lipSyncControl').on('change', (newValue) => {
            if (lipSync && newValue) {
                if (newValue.isPlaying && !lipSync.isPlaying) {
                    lipSync.start();
                } else if (!newValue.isPlaying && lipSync.isPlaying) {
                    lipSync.stop();
                }
            }
        });

        // Listen for direct lip sync frame messages
        nodecg.listenFor('lipSyncFrame', (frameData) => {
            if (headMesh && frameData) {
                // Directly apply the frame data to the mesh
                const morphIndex = headMesh.morphTargetDictionary['mouthOpen'];
                if (morphIndex !== undefined) {
                    headMesh.morphTargetInfluences[morphIndex] = frameData.mouthOpen || 0;
                }
            }
        });
    }

    return { lipSync, headMesh };
}

// Web Audio API integration for synchronized playback
function playAudioWithLipSync(audioFile, rhubarbData) {
    const lipSync = new RhubarbLipSync();
    lipSync.loadRhubarbData(rhubarbData);
    
    const audio = new Audio(audioFile);
    
    audio.addEventListener('play', () => {
        lipSync.start();
    });
    
    audio.addEventListener('pause', () => {
        lipSync.stop();
    });
    
    audio.addEventListener('ended', () => {
        lipSync.stop();
    });
    
    return { audio, lipSync };
}

// NodeCG-specific integration
if (typeof nodecg !== 'undefined') {
    // Create replicants for workspace control
    const lipSyncDataReplicant = nodecg.Replicant('lipSyncData');
    const lipSyncControlReplicant = nodecg.Replicant('lipSyncControl', {
        defaultValue: { isPlaying: false, currentTime: 0 }
    });

    let currentLipSync = null;

    // Handle lip sync data changes
    lipSyncDataReplicant.on('change', (newValue) => {
        if (newValue && newValue.rhubarbData) {
            currentLipSync = new RhubarbLipSync();
            currentLipSync.loadRhubarbData(newValue.rhubarbData);
            console.log('Lip sync data loaded from workspace');
        }
    });

    // Handle workspace control changes
    lipSyncControlReplicant.on('change', (newValue) => {
        if (currentLipSync && newValue) {
            if (newValue.isPlaying && !currentLipSync.isPlaying) {
                currentLipSync.start();
                console.log('Started lip sync from workspace control');
            } else if (!newValue.isPlaying && currentLipSync.isPlaying) {
                currentLipSync.stop();
                console.log('Stopped lip sync from workspace control');
            }

            // Sync current time if provided
            if (newValue.currentTime !== undefined) {
                const frameData = currentLipSync.getAnimationFrame(newValue.currentTime);
                nodecg.sendMessage('lipSyncFrame', frameData);
            }
        }
    });

    // Listen for workspace control messages
    nodecg.listenFor('startLipSync', () => {
        if (currentLipSync) {
            currentLipSync.start();
            lipSyncControlReplicant.value = {
                ...lipSyncControlReplicant.value,
                isPlaying: true
            };
        }
    });

    nodecg.listenFor('stopLipSync', () => {
        if (currentLipSync) {
            currentLipSync.stop();
            lipSyncControlReplicant.value = {
                ...lipSyncControlReplicant.value,
                isPlaying: false
            };
        }
    });

    nodecg.listenFor('setLipSyncTime', (data) => {
        if (currentLipSync && data.time !== undefined) {
            lipSyncControlReplicant.value = {
                ...lipSyncControlReplicant.value,
                currentTime: data.time
            };
        }
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeLipSync,
        playAudioWithLipSync,
        exampleRhubarbData
    };
}
