# Rhubarb JSON Integration with GLB Models

This integration allows you to use Rhubarb-generated lip-sync data with 3D GLB models.

## Files
- wolf3d_head_bust.glb - 3D head model
- rhubarb_integration.js - Main lip-sync class
- glb_rhubarb_example.js - Usage examples

## Mouth Shape Mapping
- A: Closed mouth → 0.0
- B: Slightly open → 0.3  
- C: Medium open → 0.6
- D: Wide open → 1.0
- X: Idle/silence → 0.0

## Basic Usage
Load Rhubarb data, start animation, and get mouth values for your 3D model.

## Requirements
- Three.js for 3D rendering
- GLB model with mouth morph targets
- Rhubarb JSON data

Generated with Claude Code
