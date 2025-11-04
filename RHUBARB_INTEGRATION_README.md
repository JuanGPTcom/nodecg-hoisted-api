# Rhubarb JSON Integration with GLB Models

This integration allows you to use Rhubarb-generated lip-sync data with 3D GLB models in your NodeCG project.

## Files

-  - 3D head model created in Blender
-  - Main Rhubarb lip-sync class
-  - Usage examples and integration code

## Rhubarb JSON Structure



## Mouth Shape Mapping

- **A**: Closed mouth → mouthOpen: 0.0
- **B**: Slightly open → mouthOpen: 0.3
- **C**: Medium open → mouthOpen: 0.6
- **D**: Wide open → mouthOpen: 1.0
- **X**: Idle/silence → mouthOpen: 0.0

## Basic Usage



## Three.js Integration



## NodeCG Integration

The integration supports NodeCG replicants for real-time lip-sync data sharing:



## Audio Synchronization

For synchronized audio playback:



## Requirements

- Three.js (for 3D rendering)
- GLB model with morph targets named 'mouthOpen' or similar
- Rhubarb-generated JSON data
- Web Audio API support (for audio sync)

## Generating Rhubarb Data

1. Install Rhubarb Lip Sync: https://github.com/DanielSWolf/rhubarb-lip-sync
2. Run: 
3. Use the generated JSON with this integration

## Notes

- The GLB model should have morph targets for mouth animation
- Adjust the  parameter if your model uses different naming
- The integration uses  for timing accuracy
- Supports both manual time control and automatic animation loops
