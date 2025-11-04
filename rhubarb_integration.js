/**
 * Rhubarb JSON Integration for GLB Models
 * Integrates lip-sync data from Rhubarb with 3D head models
 */

class RhubarbLipSync {
    constructor() {
        this.mouthShapeMapping = {
            'A': 0.0,   // Closed mouth
            'B': 0.3,   // Slightly open
            'C': 0.6,   // Medium open  
            'D': 1.0,   // Wide open
            'X': 0.0    // Idle/silence
        };
        
        this.currentCue = null;
        this.isPlaying = false;
        this.startTime = 0;
    }

    /**
     * Load and parse Rhubarb JSON data
     */
    loadRhubarbData(rhubarbData) {
        if (typeof rhubarbData === 'string') {
            this.rhubarbData = JSON.parse(rhubarbData);
        } else {
            this.rhubarbData = rhubarbData;
        }
        
        console.log('Loaded Rhubarb data:', {
            duration: this.rhubarbData.metadata.duration,
            cues: this.rhubarbData.mouthCues.length
        });
        
        return this.rhubarbData;
    }

    /**
     * Start lip-sync animation
     */
    start() {
        if (!this.rhubarbData) {
            console.error('No Rhubarb data loaded');
            return;
        }
        
        this.isPlaying = true;
        this.startTime = performance.now() / 1000;
        console.log('Starting lip-sync animation');
    }

    /**
     * Stop lip-sync animation
     */
    stop() {
        this.isPlaying = false;
        this.currentCue = null;
        console.log('Stopped lip-sync animation');
    }

    /**
     * Get current mouth shape value based on elapsed time
     */
    getCurrentMouthValue(currentTime = null) {
        if (!this.isPlaying || !this.rhubarbData) {
            return 0.0;
        }

        const elapsedTime = currentTime || (performance.now() / 1000 - this.startTime);
        
        // Find the current mouth cue
        const currentCue = this.rhubarbData.mouthCues.find(cue => 
            elapsedTime >= cue.start && elapsedTime <= cue.end
        );

        if (currentCue) {
            this.currentCue = currentCue;
            return this.mouthShapeMapping[currentCue.value] || 0.0;
        }

        return 0.0; // Default to closed mouth
    }

    /**
     * Get detailed animation frame data
     */
    getAnimationFrame(currentTime = null) {
        const elapsedTime = currentTime || (performance.now() / 1000 - this.startTime);
        const mouthValue = this.getCurrentMouthValue(elapsedTime);
        
        return {
            time: elapsedTime,
            mouthOpen: mouthValue,
            currentCue: this.currentCue,
            isActive: this.isPlaying && elapsedTime <= this.rhubarbData.metadata.duration
        };
    }

    /**
     * Apply lip-sync to Three.js mesh morphTargets
     */
    applyToThreeJSMesh(mesh, mouthMorphName = 'mouthOpen') {
        if (!mesh || !mesh.morphTargetInfluences) {
            console.error('Invalid mesh or no morph targets available');
            return;
        }

        const morphIndex = mesh.morphTargetDictionary[mouthMorphName];
        if (morphIndex === undefined) {
            console.error('Morph target not found:', mouthMorphName);
            return;
        }

        const mouthValue = this.getCurrentMouthValue();
        mesh.morphTargetInfluences[morphIndex] = mouthValue;
    }

    /**
     * Create animation update loop
     */
    createAnimationLoop(updateCallback) {
        const animate = () => {
            if (this.isPlaying) {
                const frameData = this.getAnimationFrame();
                updateCallback(frameData);
                
                if (frameData.isActive) {
                    requestAnimationFrame(animate);
                } else {
                    this.stop();
                }
            }
        };
        
        animate();
    }
}

module.exports = RhubarbLipSync;
