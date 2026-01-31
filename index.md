---
layout: default
title: Home
description: Comprehensive AI prompt tips and guides for Unity, Unreal Engine, and Godot game development
---
<header class="page-header">
  <h1 class="page-title">AI Prompt Guide</h1>
  <p class="page-description">Comprehensive AI prompt tips and guides for game development with Unity, Unreal Engine, and Godot</p>
</header>

<section class="intro-section">
  <p>Welcome to the AI Prompt Guide — your comprehensive resource for leveraging AI assistants in game development. Whether you're working with Unity, Unreal Engine, or Godot, this guide provides curated prompts, best practices, and tips to accelerate your development workflow.</p>
</section>

<h2>Choose Your Engine</h2>

<div class="card-grid">
  <div class="card unity">
    <svg class="card-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
    <h3 class="card-title"><a href="{{ '/unity/' | relative_url }}">Unity</a></h3>
    <p class="card-description">AI prompts for C# scripting, UI development, physics, animation, and more in Unity.</p>
  </div>
  
  <div class="card unreal">
    <svg class="card-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
    <h3 class="card-title"><a href="{{ '/unreal/' | relative_url }}">Unreal Engine</a></h3>
    <p class="card-description">AI prompts for Blueprints, C++ programming, materials, Niagara VFX, and more in Unreal.</p>
  </div>
  
  <div class="card godot">
    <svg class="card-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
    <h3 class="card-title"><a href="{{ '/godot/' | relative_url }}">Godot</a></h3>
    <p class="card-description">AI prompts for GDScript, nodes and scenes, 2D/3D development, and more in Godot.</p>
  </div>
</div>

<h2>Getting Started</h2>

<p>New to using AI for game development? Start with these resources:</p>

<ul>
  <li><a href="{{ '/getting-started/quick-start/' | relative_url }}">Quick Start Guide</a> — Learn the basics of effective AI prompting</li>
  <li><a href="{{ '/getting-started/best-practices/' | relative_url }}">Best Practices</a> — Tips for getting the most out of AI assistants</li>
  <li><a href="{{ '/resources/prompt-templates/' | relative_url }}">Prompt Templates</a> — Ready-to-use templates for common tasks</li>
</ul>

<h2>Featured Prompts</h2>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Player Movement Controller (Unity)</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Unity</span>
      <span class="prompt-tag">Scripting</span>
      <span class="prompt-tag">Movement</span>
    </div>
  </div>
  <div class="prompt-content">Create a player movement script for a 3D character in Unity using CharacterController. Include:
- WASD movement relative to camera direction
- Smooth acceleration and deceleration
- Jump with ground check using raycasts
- Adjustable speed, jump height, and gravity multiplier
- Slope handling up to 45 degrees</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Blueprint Inventory System (Unreal)</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Unreal</span>
      <span class="prompt-tag">Blueprints</span>
      <span class="prompt-tag">UI</span>
    </div>
  </div>
  <div class="prompt-content">Design a Blueprint-based inventory system for Unreal Engine 5. Include:
- Item data structure with name, description, icon, stack limit, and category
- Inventory component attachable to any Actor
- UI widget showing grid-based inventory
- Drag and drop functionality between slots
- Item pickup, drop, and use interactions</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">State Machine (Godot)</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Godot</span>
      <span class="prompt-tag">GDScript</span>
      <span class="prompt-tag">AI</span>
    </div>
  </div>
  <div class="prompt-content">Create a reusable state machine system in GDScript for Godot 4.x. Include:
- Base State class with enter(), exit(), update(), and physics_update()
- StateMachine node that manages state transitions
- Signal-based state change notifications
- Example states: Idle, Walk, Jump, and Fall
- Easy to extend for AI or player characters</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

<h2>Why Use AI for Game Development?</h2>

<p>AI assistants can significantly accelerate your game development workflow:</p>

<ul>
  <li><strong>Rapid Prototyping</strong> — Quickly generate boilerplate code and systems</li>
  <li><strong>Learning Tool</strong> — Understand complex concepts through explanations and examples</li>
  <li><strong>Problem Solving</strong> — Debug issues and explore alternative solutions</li>
  <li><strong>Documentation</strong> — Generate comments and documentation for your code</li>
  <li><strong>Code Review</strong> — Get suggestions for improvements and optimizations</li>
</ul>

<div class="callout callout-tip">
  <div class="callout-title">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
    Tip
  </div>
  <p>For best results, be specific about your requirements, include version numbers (e.g., "Unity 2022.3 LTS" or "Godot 4.2"), and mention any particular coding style or patterns you want to follow.</p>
</div>
