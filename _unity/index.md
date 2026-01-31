---
layout: docs
title: Unity
description: AI prompt guides for Unity game development, including C# scripting, UI, physics, and more
engine: unity
toc: true
permalink: /unity/
---

Unity is one of the most popular game engines, known for its versatility and ease of use. This section provides comprehensive AI prompts to help you with various aspects of Unity development.

## Topics

### Scripting

Master C# programming in Unity with AI-assisted prompts:

- [C# Basics](/unity/scripting/c-sharp-basics/) — Variables, data types, classes, and Unity-specific patterns
- [MonoBehaviour](/unity/scripting/monobehaviour/) — Lifecycle methods, coroutines, and component communication

### UI Development

Build responsive user interfaces:

- [Canvas System](/unity/ui/canvas/) — Legacy UI system with Canvas, panels, and event handling
- [UI Toolkit](/unity/ui/ui-toolkit/) — Modern USS/UXML-based UI development

### Physics

Implement realistic physics simulations:

- [Rigidbody & Colliders](/unity/physics/) — Collision detection, triggers, and physics materials
- [Raycasting](/unity/physics/) — Line traces and physics queries

### Animation

Bring your games to life:

- [Animator Controller](/unity/animation/) — State machines and animation blending
- [Animation Events](/unity/animation/) — Triggering code from animations

### Networking

Create multiplayer experiences:

- [Netcode for GameObjects](/unity/networking/) — Unity's official networking solution
- [Mirror](/unity/networking/) — Community networking library

## Featured Prompts

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Singleton Pattern</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Design Pattern</span>
      <span class="prompt-tag">C#</span>
    </div>
  </div>
  <div class="prompt-content">Create a generic Singleton MonoBehaviour base class in Unity that:
- Uses lazy initialization
- Persists across scene loads (DontDestroyOnLoad)
- Handles duplicate instances gracefully
- Is thread-safe
- Includes OnApplicationQuit cleanup
- Can be inherited by any manager class (GameManager, AudioManager, etc.)</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Object Pooling System</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Performance</span>
      <span class="prompt-tag">Memory</span>
    </div>
  </div>
  <div class="prompt-content">Create an object pooling system in Unity that:
- Uses a generic pool that works with any prefab
- Pre-instantiates a configurable number of objects
- Grows dynamically when pool is exhausted
- Provides Get() and Return() methods
- Automatically returns objects after a delay (optional)
- Works with Unity's new ObjectPool&lt;T&gt; API
- Includes inspector setup for multiple pool configurations</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Save/Load System</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Persistence</span>
      <span class="prompt-tag">JSON</span>
    </div>
  </div>
  <div class="prompt-content">Create a save/load system for Unity that:
- Serializes game state to JSON using JsonUtility
- Saves to Application.persistentDataPath
- Supports multiple save slots
- Handles versioning for backward compatibility
- Encrypts sensitive data (optional)
- Provides async save/load operations
- Includes ISaveable interface for game objects
- Auto-saves at configurable intervals</div>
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
  <p>When prompting for Unity code, always specify:</p>
  <ul>
    <li>Unity version (e.g., "Unity 2022.3 LTS")</li>
    <li>Render pipeline (Built-in, URP, or HDRP)</li>
    <li>Input system (Legacy or new Input System)</li>
    <li>Any specific coding conventions or patterns you follow</li>
  </ul>
</div>
