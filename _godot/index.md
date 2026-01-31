---
layout: docs
title: Godot
description: AI prompt guides for Godot game development, including GDScript, nodes, and 2D/3D development
engine: godot
toc: true
permalink: /godot/
---

Godot is an open-source game engine known for its lightweight design and node-based architecture. This section provides AI prompts optimized for Godot 4.x development.

## Topics

### GDScript

Godot's Python-like scripting language:

- [GDScript Basics](/godot/gdscript/basics/) — Variables, functions, classes, and typing
- [Signals & Groups](/godot/gdscript/signals/) — Event-driven communication

### Nodes & Scenes

Godot's core architecture:

- [Node System](/godot/nodes/) — Node types, scene tree, and instancing
- [Scene Composition](/godot/nodes/) — Building reusable scenes

### 2D Development

Create 2D games:

- [Sprites & Animation](/godot/2d/) — AnimatedSprite2D and AnimationPlayer
- [TileMap](/godot/2d/) — Level design with tilemaps

### 3D Development

Create 3D games:

- [3D Basics](/godot/3d/) — MeshInstance3D, cameras, and lighting
- [Character Controller](/godot/3d/) — CharacterBody3D movement

## Featured Prompts

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Platform Controller</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">2D</span>
      <span class="prompt-tag">Movement</span>
    </div>
  </div>
  <div class="prompt-content">Create a 2D platformer character controller in Godot 4 using GDScript:
- CharacterBody2D with move_and_slide()
- Variable jump height based on button hold time
- Coyote time (grace period after leaving platform)
- Jump buffering (register jump before landing)
- Wall slide and wall jump
- Exported variables for all physics values
- Proper animation state machine integration</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Dialogue System</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">UI</span>
      <span class="prompt-tag">Narrative</span>
    </div>
  </div>
  <div class="prompt-content">Create a dialogue system in Godot 4 that:
- Loads dialogue from JSON resource files
- Supports branching conversations with choices
- Uses typed text effect (character by character)
- Displays speaker name and portrait
- Supports BBCode for text formatting
- Emits signals for dialogue events
- Integrates with InputMap for advancing text
- Supports localization-ready text keys</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Resource-based Inventory</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Resources</span>
      <span class="prompt-tag">Data</span>
    </div>
  </div>
  <div class="prompt-content">Create a resource-based inventory system in Godot 4:
- ItemData extends Resource with name, description, icon, stackable, max_stack
- Inventory class that stores items with quantities
- Add, remove, transfer, and check item methods
- Signal emissions for inventory changes
- Save/load support using ResourceSaver
- Example item types: Consumable, Equipment, Quest items
- UI binding signals for inventory display</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Best Practices

<div class="callout callout-tip">
  <div class="callout-title">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
    Tip
  </div>
  <p>When prompting for Godot code, always specify:</p>
  <ul>
    <li>Godot version (3.x vs 4.x — syntax differs significantly)</li>
    <li>Whether you prefer static typing (recommended for Godot 4)</li>
    <li>2D or 3D context</li>
    <li>Any particular design patterns (composition vs inheritance)</li>
  </ul>
</div>

<div class="callout callout-note">
  <div class="callout-title">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
    Note
  </div>
  <p>Godot 4 introduced many breaking changes from Godot 3, including renamed nodes (e.g., KinematicBody &rarr; CharacterBody), GDScript syntax changes (e.g., <code>yield</code> &rarr; <code>await</code>), and new features like typed arrays. Always specify your version!</p>
</div>
