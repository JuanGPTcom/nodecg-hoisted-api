# NodeCG Hoisted API Architecture

## Overview

This architecture provides a centralized shared API layer for NodeCG that enables cross-bundle communication, shared state management, unified REST API endpoints, event-driven architecture, and service-oriented design.

## Architecture Components

### 1. ApiManager

The core of the hoisted API system located at /shared/api/ApiManager.js

Provides service registration, shared replicants, event bus, unified endpoints, and action system.

### 2. Core Services

- AudioService: Manages audio playback, TTS, and live audio mode
- DisplayService: Manages screen sharing and iframe content

### 3. Core API Bundle

Located at /bundles/core-api - Initializes the shared API layer.

## REST API Endpoints

All endpoints are under /api/shared/

- GET /services - List all registered services
- GET /health - System health check
- GET /audio/status - Get audio status
- POST /audio/play - Play audio (body: url, volume)
- POST /audio/pause - Pause audio
- POST /audio/stop - Stop audio
- POST /tts/speak - Speak text (body: text, voice, rate, pitch)
- POST /tts/stop - Stop TTS
- POST /audio/live-mode - Toggle live audio (body: active)
- GET /display/status - Get display status
- GET /display/url - Get current URL
- POST /display/url - Set URL (body: url)
- POST /display/agent - Set agent preset (body: agent)
- GET /display/agents - List available agents
- POST /display/mode - Set display mode (body: mode, layout)

## Usage

Access services in any bundle:

```javascript
const apiManager = global.nodecgApiManager;
const audio = apiManager.getService('audio');
const display = apiManager.getService('display');

audio.speak('Hello World');
display.setAgentPreset('hugo');
```

## Benefits

- Unified state management
- Decoupled architecture
- Consistent API
- Easy testing
- Scalability
- Event-driven
