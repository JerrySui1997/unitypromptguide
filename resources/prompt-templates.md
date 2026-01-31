---
layout: docs
title: Prompt Templates
description: Ready-to-use prompt templates for common game development tasks
category: resources
toc: true
---

Copy and customize these templates for your specific needs. Replace bracketed text `[LIKE THIS]` with your actual values.

## General Templates

### Script Creation

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">New Script Template</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Universal</span>
    </div>
  </div>
  <div class="prompt-content">I'm using [ENGINE] [VERSION].

Create a [SCRIPT TYPE] script that:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

Technical requirements:
- Use [SPECIFIC API/SYSTEM]
- Follow [NAMING CONVENTION] naming conventions
- Include [SerializeField]/[Export] for inspector variables
- Add comments explaining complex logic

Output the complete script with proper structure.</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Code Review

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Code Review Template</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Universal</span>
    </div>
  </div>
  <div class="prompt-content">Review this [ENGINE] code for:
1. Bugs or potential runtime errors
2. Performance issues
3. Best practice violations
4. Opportunities for improvement

```[LANGUAGE]
[PASTE YOUR CODE]
```

For each issue found, explain:
- What the problem is
- Why it's a problem
- How to fix it</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Architecture Design

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">System Architecture</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Universal</span>
    </div>
  </div>
  <div class="prompt-content">I need to design a [SYSTEM NAME] for my [GAME TYPE] in [ENGINE VERSION].

Requirements:
- [Functional requirement 1]
- [Functional requirement 2]
- [Non-functional requirement (performance, scalability, etc.)]

Constraints:
- [Constraint 1]
- [Constraint 2]

Please provide:
1. High-level architecture overview
2. Class/Component breakdown
3. Data flow description
4. Key interfaces
5. Implementation starting point</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Unity-Specific Templates

### MonoBehaviour Script

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Unity MonoBehaviour</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Unity</span>
    </div>
  </div>
  <div class="prompt-content">Create a Unity MonoBehaviour for [PURPOSE].

Unity Version: [VERSION]
Render Pipeline: [Built-in/URP/HDRP]
Input System: [Legacy/New Input System]

Features:
- [Feature 1]
- [Feature 2]
- [Feature 3]

Please include:
- Proper serialization with [SerializeField]
- Null checks with appropriate error handling
- RequireComponent attributes if needed
- Clear variable naming and organization</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### ScriptableObject

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Unity ScriptableObject</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Unity</span>
      <span class="prompt-tag">Data</span>
    </div>
  </div>
  <div class="prompt-content">Create a ScriptableObject-based data system for [DATA TYPE] in Unity [VERSION].

Data fields needed:
- [Field 1]: [Type] - [Description]
- [Field 2]: [Type] - [Description]
- [Field 3]: [Type] - [Description]

Include:
- CreateAssetMenu attribute with proper path
- Validation in OnValidate()
- Custom editor if complex (optional)
- Example of how to use it in a MonoBehaviour</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Unreal-Specific Templates

### Blueprint Request

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Unreal Blueprint</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Unreal</span>
      <span class="prompt-tag">Blueprints</span>
    </div>
  </div>
  <div class="prompt-content">Describe how to create a Blueprint in UE[VERSION] for [PURPOSE].

Functionality:
- [Feature 1]
- [Feature 2]
- [Feature 3]

Please provide:
1. Step-by-step node setup instructions
2. Variable configuration (types, defaults, replication if needed)
3. Key nodes to use and their configuration
4. Event graph flow description
5. Any functions that should be created</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### C++ Actor

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Unreal C++ Actor</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Unreal</span>
      <span class="prompt-tag">C++</span>
    </div>
  </div>
  <div class="prompt-content">Create an Unreal Engine [VERSION] C++ Actor class for [PURPOSE].

Class Name: A[ClassName]
Parent Class: [AActor/ACharacter/APawn/etc.]

Features:
- [Feature 1]
- [Feature 2]
- [Feature 3]

Include:
- Proper UCLASS, UPROPERTY, UFUNCTION macros
- Blueprint-exposed properties where appropriate
- Tick optimization (disable if not needed)
- Proper component initialization in constructor
- Both .h and .cpp files</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Godot-Specific Templates

### GDScript Node

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Godot GDScript</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Godot</span>
      <span class="prompt-tag">GDScript</span>
    </div>
  </div>
  <div class="prompt-content">Create a GDScript for Godot [3.x/4.x] that extends [NodeType].

Purpose: [DESCRIPTION]

Features:
- [Feature 1]
- [Feature 2]
- [Feature 3]

Requirements:
- Use static typing throughout
- Use @export for inspector variables
- Define signals for external communication
- Include class_name for easy referencing
- Add ## documentation comments</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Resource Class

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Godot Resource</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Godot</span>
      <span class="prompt-tag">Resources</span>
    </div>
  </div>
  <div class="prompt-content">Create a custom Resource class in Godot [4.x] for [DATA TYPE].

Properties:
- [Property 1]: [Type] - [Description]
- [Property 2]: [Type] - [Description]
- [Property 3]: [Type] - [Description]

Include:
- class_name declaration
- @export annotations with proper hints
- Utility methods for common operations
- Example usage in another script</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

## Debugging Templates

### Error Investigation

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Error Analysis</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Debugging</span>
    </div>
  </div>
  <div class="prompt-content">[ENGINE] [VERSION] Error Investigation

Error Type: [Error name/type]
Full Error Message:
```
[PASTE COMPLETE ERROR]
```

Code Location:
```[LANGUAGE]
[RELEVANT CODE SNIPPET]
```

Context:
- When does it occur: [On start/during play/on specific action]
- Frequency: [Always/Sometimes/Random]
- Recent changes: [What changed before this started]

What could cause this error and how do I fix it?</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>

### Performance Analysis

<div class="prompt-card">
  <div class="prompt-header">
    <h4 class="prompt-title">Performance Review</h4>
    <div class="prompt-tags">
      <span class="prompt-tag">Optimization</span>
    </div>
  </div>
  <div class="prompt-content">Analyze this [ENGINE] code for performance issues:

```[LANGUAGE]
[YOUR CODE]
```

Current behavior:
- Called: [How often - every frame/on event/etc.]
- Performance impact: [Observed FPS drop, profiler data if available]
- Target platform: [PC/Mobile/Console]

Identify:
1. Performance bottlenecks
2. Memory allocation issues
3. Unnecessary calculations
4. Caching opportunities
5. Better algorithmic approaches</div>
  <button class="prompt-copy-btn">Copy Prompt</button>
</div>
