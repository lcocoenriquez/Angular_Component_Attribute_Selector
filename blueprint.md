# Project Blueprint

## Overview

This is a simple Angular application.

## Style, Design, and Features

*   **HelloWorld Component**: Displays a simple "¡Hola mundo!" message.

## Current Task: Add "Highlight" component

### Plan

1.  **Create `HighlightText` component**: Generate a new standalone component at `src/app/highlight/highlight.component.ts`.
2.  **Implement Component Logic**:
    *   Set the selector to `[highlight]`.
    *   Use the template `<span style="background: yellow">Texto resaltado</span>`.
    *   Apply `ChangeDetectionStrategy.OnPush`.
3.  **Integrate into `AppComponent`**:
    *   Import `HighlightText` component into `src/app/app.ts`.
    *   Add `HighlightText` to the `imports` array of `AppComponent`.
4.  **Update `AppComponent` Template**:
    *   Add a `div` with the `highlight` attribute to `src/app/app.html` to display the new component.
