# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

This section will be populated as features are added.

## Current Task: Add "Hello World" component

### Plan

1.  **Create `HelloWorld` component**: Generate a new standalone component at `src/app/hello-world/hello-world.component.ts`.
2.  **Implement Component Logic**:
    *   Set the selector to `hello-world`.
    *   Use the template `<p>¡Hola mundo!</p>`.
    *   Apply `ChangeDetectionStrategy.OnPush`.
3.  **Integrate into `AppComponent`**:
    *   Import `HelloWorld` component into `src/app/app.ts`.
    *   Add `HelloWorld` to the `imports` array of `AppComponent`.
4.  **Update `AppComponent` Template**:
    *   Add `<hello-world></hello-world>` to `src/app/app.html` to display the new component.
