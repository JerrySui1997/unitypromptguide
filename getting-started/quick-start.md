---
layout: docs
title: Quick Start Guide
description: Learn the basics of using AI assistants for game development in 5 minutes
category: getting-started
toc: true
---

This guide will get you up and running with AI-assisted game development in just a few minutes. Whether you're using ChatGPT, Claude, Copilot, or another AI assistant, these fundamentals apply.

## The Anatomy of a Good Prompt

A well-structured prompt typically includes:

1. **Context** — What engine, version, and setup you're using
2. **Goal** — What you want to achieve
3. **Constraints** — Specific requirements or limitations
4. **Output Format** — How you want the response structured

### Example Structure

```
I'm using [ENGINE] [VERSION] with [SPECIFIC SETUP].

I need to [GOAL/TASK].

Requirements:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

Please provide [OUTPUT FORMAT].
```

## Your First Prompts

### Basic Script Request

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Simple Movement</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Beginner</span>
    </div>
  </div>
  <div class="prompt-content">I'm using Unity 2022.3 LTS with the new Input System.

Create a basic first-person camera controller script that:
- Rotates the camera based on mouse input
- Clamps vertical rotation to prevent over-rotation
- Has adjustable sensitivity

Please include comments explaining each section.</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Debugging Help

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Debug Assistance</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Debugging</span>
    </div>
  </div>
  <div class="prompt-content">I'm getting a NullReferenceException in Unity when trying to access a component.

Here's my code:
[PASTE YOUR CODE HERE]

The error occurs on line [X].

What's causing this error and how can I fix it?</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Learning Concepts

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Concept Explanation</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Learning</span>
    </div>
  </div>
  <div class="prompt-content">Explain how [CONCEPT] works in [ENGINE].

Include:
- A simple explanation suitable for beginners
- A practical code example
- Common use cases
- Common mistakes to avoid</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Tips for Better Results

### Be Specific

❌ **Too vague:** "Make a player controller"

✅ **Better:** "Create a 3D character controller for Unity using CharacterController with WASD movement, jumping with ground detection, and smooth camera follow"

### Provide Context

❌ **Missing context:** "How do I make a button?"

✅ **With context:** "How do I create a button in Unity using UI Toolkit (not the legacy UI system) that plays a sound when clicked?"

### Iterate and Refine

Don't expect perfect results on the first try. Use follow-up prompts:

- "Can you add [FEATURE] to this code?"
- "How would I modify this to also handle [EDGE CASE]?"
- "Can you optimize this for better performance?"

## Next Steps

- Read the [Best Practices](/getting-started/best-practices/) guide for advanced techniques
- Explore engine-specific prompts in [Unity](/unity/), [Unreal](/unreal/), or [Godot](/godot/)
- Check out the [Prompt Templates](/resources/prompt-templates/) for ready-to-use prompts
