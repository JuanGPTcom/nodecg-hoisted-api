# NodeCG Hoisted API Architecture

## What Is This?

The hoisted API architecture provides a centralized, shared API layer for NodeCG that allows all bundles to communicate and share functionality through a unified system.

## Key Benefits

1. **Unified API Endpoints** - All functionality accessible via /api/shared/*
2. **Cross-Bundle Communication** - Bundles can share services and state
3. **Centralized State** - Shared replicants for consistent data
4. **Event-Driven** - Real-time notifications across the system
5. **Easy Integration** - Simple service registration and usage

## Quick Start

### Available Endpoints

Base URL: http://localhost:9090/api/shared

#### System Endpoints
- GET /health - System health and uptime
- GET /services - List all registered services

#### Display Endpoints
- GET /display/status - Current display state
- GET /display/url - Current display URL
- GET /display/agents - Available agent presets
- POST /display/url - Set custom URL
- POST /display/agent - Set agent preset (erik, david, hugo, nic)
- POST /display/mode - Set display mode

#### Audio Endpoints
- GET /audio/status - Audio system status
- POST /audio/play - Play audio file
- POST /audio/pause - Pause audio
- POST /audio/stop - Stop audio
- POST /audio/live-mode - Toggle live audio

#### TTS Endpoints
- POST /tts/speak - Speak text
- POST /tts/stop - Stop speaking

## Example Usage

### Set Agent Display
```bash
curl -X POST http://localhost:9090/api/shared/display/agent \
  -H 'Content-Type: application/json' \
  -d '{"agent": "hugo"}'
```

### Speak Text
```bash
curl -X POST http://localhost:9090/api/shared/tts/speak \
  -H 'Content-Type: application/json' \
  -d '{"text": "Hello World", "rate": 1.2}'
```

### Check System Health
```bash
curl http://localhost:9090/api/shared/health
```

## Using Services in Bundles

```javascript
module.exports = function(nodecg) {
  setTimeout(() => {
    const apiManager = global.nodecgApiManager;
    
    // Get services
    const audio = apiManager.getService('audio');
    const display = apiManager.getService('display');
    
    // Use them
    audio.speak('Hello');
    display.setAgentPreset('hugo');
    
    // Listen for events
    apiManager.on('audio:changed', (data) => {
      nodecg.log.info('Audio changed', data);
    });
  }, 100);
};
```

## Architecture

- **/shared/api/ApiManager.js** - Core API manager
- **/shared/services/** - Shared service implementations
  - AudioService.js - Audio and TTS management
  - DisplayService.js - Display and iframe management
- **/bundles/core-api/** - Core API bundle (loads first)

## Testing

Run the test script:
```bash
./api-test-examples.sh
```

## Adding New Services

1. Create service class in /shared/services/
2. Register in core-api/extension/index.js
3. Create endpoints for the service
4. Use from any bundle via apiManager.getService()

## Documentation

See API_ARCHITECTURE.md for complete documentation.

## Current Status

- Status: ACTIVE
- Services: audio, display
- Bundles using hoisted API: share-my-screen
- Endpoints: 15+ REST endpoints
