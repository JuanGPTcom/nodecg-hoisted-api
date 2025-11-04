/**
 * Shared Audio Service
 * Provides audio playback functionality across all bundles
 */

class AudioService {
    constructor(apiManager) {
        this.apiManager = apiManager;
        this.nodecg = apiManager.nodecg;
        
        // Create shared replicants for audio state
        this.audioPlaybackState = apiManager.getSharedReplicant('audioPlayback', 'shared', {
            defaultValue: { action: 'stop', url: '', volume: 1.0 }
        });
        
        this.ttsState = apiManager.getSharedReplicant('ttsPlayback', 'shared', {
            defaultValue: { action: 'stop', text: '', voice: '', rate: 1.0, pitch: 1.0 }
        });
        
        this.liveAudioState = apiManager.getSharedReplicant('liveAudioMode', 'shared', {
            defaultValue: { active: false }
        });
        
        this.setupEventListeners();
        this.nodecg.log.info('[AudioService] Initialized');
    }
    
    setupEventListeners() {
        this.audioPlaybackState.on('change', (newVal) => {
            this.apiManager.emit('audio:changed', newVal);
        });
        
        this.ttsState.on('change', (newVal) => {
            this.apiManager.emit('tts:changed', newVal);
        });
        
        this.liveAudioState.on('change', (newVal) => {
            this.apiManager.emit('liveAudio:changed', newVal);
        });
    }
    
    playAudio(url, volume = 1.0) {
        this.audioPlaybackState.value = {
            action: 'play',
            url: url,
            volume: volume,
            timestamp: Date.now()
        };
        return { success: true };
    }
    
    pauseAudio() {
        this.audioPlaybackState.value = {
            ...this.audioPlaybackState.value,
            action: 'pause',
            timestamp: Date.now()
        };
        return { success: true };
    }
    
    stopAudio() {
        this.audioPlaybackState.value = {
            action: 'stop',
            url: '',
            volume: 1.0,
            timestamp: Date.now()
        };
        return { success: true };
    }
    
    speak(text, options = {}) {
        this.ttsState.value = {
            action: 'speak',
            text: text,
            voice: options.voice || '',
            rate: options.rate || 1.0,
            pitch: options.pitch || 1.0,
            timestamp: Date.now()
        };
        return { success: true };
    }
    
    stopTTS() {
        this.ttsState.value = {
            action: 'stop',
            text: '',
            voice: '',
            rate: 1.0,
            pitch: 1.0,
            timestamp: Date.now()
        };
        return { success: true };
    }
    
    setLiveAudioMode(active) {
        this.liveAudioState.value = {
            active: active,
            timestamp: Date.now()
        };
        return { active: active };
    }
    
    getStatus() {
        return {
            audio: this.audioPlaybackState.value,
            tts: this.ttsState.value,
            liveAudio: this.liveAudioState.value
        };
    }
}

module.exports = AudioService;
