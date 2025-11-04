#!/bin/bash

# NodeCG Hoisted API Test Examples
# Base URL for all API calls
BASE_URL="http://localhost:9090/api/shared"

echo "=== NodeCG Hoisted API Examples ==="
echo ""

# Health Check
echo "1. Health Check:"
curl -s "$BASE_URL/health" | python3 -m json.tool
echo ""

# List Services
echo "2. List Services:"
curl -s "$BASE_URL/services" | python3 -m json.tool
echo ""

# Display Status
echo "3. Display Status:"
curl -s "$BASE_URL/display/status" | python3 -m json.tool
echo ""

# Audio Status
echo "4. Audio Status:"
curl -s "$BASE_URL/audio/status" | python3 -m json.tool
echo ""

# List Available Agents
echo "5. Available Agents:"
curl -s "$BASE_URL/display/agents" | python3 -m json.tool
echo ""

# Set Agent Preset
echo "6. Set Display to Hugo:"
curl -s -X POST "$BASE_URL/display/agent" \
  -H 'Content-Type: application/json' \
  -d '{"agent": "hugo"}' | python3 -m json.tool
echo ""

# Speak Text
echo "7. TTS Speak:"
curl -s -X POST "$BASE_URL/tts/speak" \
  -H 'Content-Type: application/json' \
  -d '{"text": "Hello from the hoisted API", "rate": 1.0}' | python3 -m json.tool
echo ""

# Set Custom URL
echo "8. Set Custom Display URL:"
curl -s -X POST "$BASE_URL/display/url" \
  -H 'Content-Type: application/json' \
  -d '{"url": "https://google.com"}' | python3 -m json.tool
echo ""

# Stop TTS
echo "9. Stop TTS:"
curl -s -X POST "$BASE_URL/tts/stop" | python3 -m json.tool
echo ""

# Toggle Live Audio Mode
echo "10. Enable Live Audio Mode:"
curl -s -X POST "$BASE_URL/audio/live-mode" \
  -H 'Content-Type: application/json' \
  -d '{"active": true}' | python3 -m json.tool
echo ""

echo "=== All tests complete ==="
