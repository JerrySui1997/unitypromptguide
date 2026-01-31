---
layout: docs
title: Best Practices
description: Advanced techniques for getting the most out of AI assistants in game development
category: getting-started
toc: true
---

These best practices will help you get consistently better results from AI assistants and avoid common pitfalls.

## Prompting Techniques

### Chain of Thought

Break complex tasks into steps. This helps the AI provide more accurate and detailed responses.

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Step-by-Step Request</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Technique</span>
    </div>
  </div>
  <div class="prompt-content">I need to create a health system in Unity. Let's break this down:

1. First, create a Health component with current and max health
2. Then, add methods for taking damage and healing
3. Add events/UnityEvents for health changes
4. Create a simple health bar UI that subscribes to these events

Please implement each step one at a time, explaining your decisions.</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Few-Shot Learning

Show examples of what you want to help the AI understand your expectations.

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Example-Based Request</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Technique</span>
    </div>
  </div>
  <div class="prompt-content">Create GDScript functions following this pattern:

Example:
```gdscript
## Calculates the damage after applying armor reduction.
## Returns the final damage value (minimum 1).
func calculate_damage(base_damage: int, armor: int) -> int:
    var reduced = base_damage - armor
    return max(reduced, 1)
```

Now create similar functions for:
1. Calculate critical hit damage (base_damage, crit_multiplier)
2. Calculate healing with overheal cap (current_health, heal_amount, max_health)</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Role Assignment

Assign a role to get specialized responses.

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Expert Role</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Technique</span>
    </div>
  </div>
  <div class="prompt-content">You are an expert Unity developer specializing in multiplayer games using Netcode for GameObjects.

I need to implement server-authoritative player movement. The server should validate all movement requests and correct the client if there's a significant mismatch.

What's the best approach for this, and can you provide a basic implementation?</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Code Quality

### Request Clean Code

Always ask for well-structured, maintainable code:

- Ask for comments and documentation
- Request SOLID principles adherence
- Specify naming conventions
- Ask for error handling

### Specify Standards

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Code Standards</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Quality</span>
    </div>
  </div>
  <div class="prompt-content">Create a [SYSTEM] following these standards:

Code Style:
- Use PascalCase for public members, camelCase for private
- Add XML documentation comments for public methods
- Use [SerializeField] instead of public fields
- Keep methods under 20 lines when possible

Architecture:
- Follow single responsibility principle
- Use interfaces for dependencies (for testability)
- Use events for loose coupling

Error Handling:
- Validate all public method inputs
- Use Debug.LogWarning for recoverable issues
- Use Debug.LogError for critical problems</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Avoiding Common Mistakes

### Don't Assume Knowledge

❌ **Bad:** "Add networking to my game"

✅ **Good:** "I have a single-player game in Unreal Engine 5.3 with a character that can move and shoot. I want to convert it to a 4-player co-op game using Unreal's replication system. What's the best approach?"

### Don't Skip Version Info

Engine APIs change significantly between versions. Always specify:

- Engine version (Unity 2022.3, UE5.4, Godot 4.2)
- Language version if relevant (C# 9, C++17)
- Specific packages/plugins and their versions

### Verify Generated Code

Always review AI-generated code before using it:

- Check for deprecated APIs
- Verify it matches your project structure
- Test edge cases
- Look for potential performance issues

<div class="callout callout-warning">
  <div class="callout-title">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
    </svg>
    Warning
  </div>
  <p>AI assistants can sometimes generate plausible-looking but incorrect code, especially for newer APIs or niche features. Always test thoroughly and consult official documentation when in doubt.</p>
</div>

## Iterative Development

### Build Incrementally

1. Start with a minimal working version
2. Test it thoroughly
3. Add features one at a time
4. Refactor as needed

### Use Follow-up Prompts

- "This works, but can you optimize the Update loop?"
- "How would I add object pooling to this?"
- "Can you refactor this to use events instead of direct references?"

## Getting Help with Bugs

When asking for debugging help, provide:

1. **The exact error message** (copy-paste, don't paraphrase)
2. **Relevant code** (not your entire project)
3. **What you expected** vs **what happened**
4. **What you've already tried**

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Bug Report Template</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Debugging</span>
    </div>
  </div>
  <div class="prompt-content">I'm having an issue in [ENGINE VERSION].

**Error Message:**
[PASTE EXACT ERROR]

**Relevant Code:**
```
[YOUR CODE]
```

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**What I've Tried:**
- [Attempt 1]
- [Attempt 2]

Can you help identify the problem?</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>
