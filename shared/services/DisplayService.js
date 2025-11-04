class DisplayService {
    constructor(apiManager) {
        this.apiManager = apiManager;
        this.nodecg = apiManager.nodecg;
        
        this.displayUrl = apiManager.getSharedReplicant('displayUrl', 'shared', {
            defaultValue: 'http://erik:6080/vnc.html?autoconnect=true&password=9299LLgg$$!!'
        });
        
        this.displayMode = apiManager.getSharedReplicant('displayMode', 'shared', {
            defaultValue: { mode: 'iframe', layout: 'single' }
        });
        
        this.agentPresets = {
            erik: 'http://erik:6080/vnc.html?autoconnect=true&password=9299LLgg$$!!',
            david: 'http://david:6080/vnc.html?autoconnect=true&password=9299LLgg$$!!',
            hugo: 'http://hugo:6080/vnc.html?autoconnect=true&password=9299LLgg$$!!',
            nic: 'http://nic:6080/vnc.html?autoconnect=true&password=9299LLgg$$!!'
        };
        
        this.setupEventListeners();
        this.nodecg.log.info('[DisplayService] Initialized');
    }
    
    setupEventListeners() {
        this.displayUrl.on('change', (newVal, oldVal) => {
            this.apiManager.emit('display:urlChanged', { newVal, oldVal });
            this.nodecg.log.info('[DisplayService] URL changed to: ' + newVal);
        });
        
        this.displayMode.on('change', (newVal) => {
            this.apiManager.emit('display:modeChanged', newVal);
        });
    }
    
    setUrl(url) {
        this.displayUrl.value = url;
        return { success: true, url: url };
    }
    
    setAgentPreset(agent) {
        const url = this.agentPresets[agent.toLowerCase()];
        if (!url) {
            const available = Object.keys(this.agentPresets).join(', ');
            throw new Error('Unknown agent: ' + agent + '. Available: ' + available);
        }
        
        this.displayUrl.value = url;
        this.nodecg.log.info('[DisplayService] Set to agent ' + agent);
        return { success: true, agent: agent, url: url };
    }
    
    getUrl() {
        return this.displayUrl.value;
    }
    
    getAgentPresets() {
        return Object.keys(this.agentPresets);
    }
    
    setDisplayMode(mode, layout) {
        layout = layout || 'single';
        this.displayMode.value = { mode: mode, layout: layout };
        return { success: true, mode: mode, layout: layout };
    }
    
    getStatus() {
        return {
            url: this.displayUrl.value,
            mode: this.displayMode.value,
            availableAgents: Object.keys(this.agentPresets)
        };
    }
}

module.exports = DisplayService;
