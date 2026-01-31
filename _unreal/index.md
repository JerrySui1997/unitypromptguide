---
layout: docs
title: Unreal Engine
description: AI prompt guides for Unreal Engine development, including Blueprints, C++, materials, and VFX
engine: unreal
toc: true
permalink: /unreal/
---

Unreal Engine is a powerful game engine used for AAA games, architectural visualization, and film production. This section provides AI prompts tailored for Unreal development workflows.

## Topics

### Blueprints

Visual scripting without code:

- [Blueprint Basics](/unreal/blueprints/basics/) — Variables, functions, events, and flow control
- [Events & Functions](/unreal/blueprints/events/) — Custom events, dispatchers, and interfaces

### C++ Programming

High-performance game code:

- [Actors & Components](/unreal/cpp/actors/) — Creating gameplay elements in C++
- [Gameplay Framework](/unreal/cpp/gameplay/) — GameMode, PlayerController, and Character classes

### Materials

Create stunning visuals:

- [Material Basics](/unreal/materials/) — PBR materials and texture sampling
- [Material Functions](/unreal/materials/) — Reusable material logic

### Niagara VFX

Particle systems and visual effects:

- [Niagara Systems](/unreal/niagara/) — Emitters, modules, and simulation
- [GPU Particles](/unreal/niagara/) — High-performance particle effects

## Featured Prompts

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Interaction System</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Blueprints</span>
      <span class="prompt-tag">Gameplay</span>
    </div>
  </div>
  <div class="prompt-content">Create a Blueprint-based interaction system for UE5 that:
- Uses line trace from camera center for detection
- Implements IInteractable interface for all interactive objects
- Shows UI widget with interaction prompt
- Supports different interaction types (instant, hold, toggle)
- Includes highlight effect when looking at interactable
- Works with both first-person and third-person cameras</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">GAS Ability Setup</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">C++</span>
      <span class="prompt-tag">Gameplay Ability System</span>
    </div>
  </div>
  <div class="prompt-content">Create a basic Gameplay Ability System setup in UE5 C++ that includes:
- AbilitySystemComponent attached to Character
- Custom GameplayAbility base class with cooldown and cost
- AttributeSet with Health, Mana, and Stamina
- Example ability (Dash) with montage and gameplay effect
- Ability activation via input binding
- Proper server/client ability execution</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Procedural Material</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Materials</span>
      <span class="prompt-tag">Procedural</span>
    </div>
  </div>
  <div class="prompt-content">Create a procedural brick wall material in UE5 that:
- Generates brick pattern using math nodes (no textures)
- Has adjustable brick size, spacing, and offset
- Includes color variation between bricks
- Adds procedural grout with roughness variation
- Supports normal map generation from height
- Has edge wear effect based on AO
- All parameters exposed to material instances</div>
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
  <p>When prompting for Unreal code, always specify:</p>
  <ul>
    <li>Unreal Engine version (e.g., "UE5.3" or "UE5.4")</li>
    <li>Whether you need Blueprints, C++, or both</li>
    <li>Target platform if performance is critical</li>
    <li>Whether using Enhanced Input or legacy input</li>
  </ul>
</div>

<div class="callout callout-note">
  <div class="callout-title">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
    Note
  </div>
  <p>Unreal uses a specific naming convention: classes are prefixed (A for Actors, U for UObjects, F for structs, E for enums). Mention this if you want the AI to follow these conventions.</p>
</div>
