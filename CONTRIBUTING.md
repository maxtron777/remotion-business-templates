# Contributing to remotion-business-templates

Thanks for your interest in contributing! This project aims to provide production-ready Remotion video templates for real business use cases.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `npm install`
4. Open Remotion Studio: `npx remotion studio`
5. Create a new branch for your work: `git checkout -b feature/your-template-name`

## Adding a New Template

Each template lives in its own directory under `src/templates/`. Follow this structure:

```
src/templates/your-template/
  index.tsx    # The main React component
  schema.ts    # Zod schema for props validation
```

### Requirements for new templates

- **Self-contained**: Each template should work independently with its own props
- **No hardcoded content**: All text, images, colours, and data must be configurable via props
- **Zod schema**: Every template needs a schema with sensible defaults so it renders out of the box
- **Professional design**: Clean, modern aesthetic suitable for business/agency use
- **Remotion best practices**: Use `useCurrentFrame`, `interpolate`, `spring`, `Sequence`, and `AbsoluteFill`
- **Reuse shared components**: Use `Logo`, `AnimatedText`, and `CountUp` from `src/components/` where appropriate
- **TypeScript**: Fully typed with explicit prop interfaces
- **Comments**: Brief JSDoc comments explaining the template structure and phases

### Register the composition

Add your template to `src/Root.tsx` with:
- A unique composition ID
- Appropriate dimensions and frame rate
- The Zod schema for props validation
- Sensible default props

## Code Style

- **Language**: Australian English in all comments and text (organisation, colour, favour, etc.)
- **TypeScript**: Strict mode, no `any` types
- **Formatting**: 2-space indentation, single quotes, trailing commas
- **Naming**: PascalCase for components, camelCase for variables and props

## Shared Components

If your template needs a reusable UI element, consider adding it to `src/components/`:
- `Logo.tsx` — Logo display with entrance animations
- `AnimatedText.tsx` — Text with word-by-word, char-by-char, fade, or typewriter animations
- `CountUp.tsx` — Animated number counter with prefix/suffix support

## Testing

1. Open Remotion Studio and verify your template renders correctly with default props
2. Test with different prop values to ensure flexibility
3. Render a test video: `npx remotion render YourTemplateId out/test.mp4`
4. Check that all animations are smooth at 30fps

## Pull Request Process

1. Ensure your template renders without errors
2. Include a screenshot or GIF preview in your PR description
3. Update `README.md` with your template's props reference
4. Keep commits focused and descriptive

## Questions?

Open an issue if you have questions or suggestions for new template types.
