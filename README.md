# React Learning

Code examples from the React docs (https://react.dev/learn):
**Describing the UI** and **Adding Interactivity**.

## Run it

```bash
npm install
npm run dev
```

## Where the code is

```
src/
  main.tsx                 starts React (don't need to change)
  App.tsx                  shows every example, each wrapped in <Example>
  Example.tsx / .css       the box around each example (scoping + error boundary)
  describing-the-ui/       one folder per topic, one folder per example
  adding-interactivity/    one folder per topic, one folder per example
```

Each example folder has an `App.jsx` (plus any other files that example needs).
Folders named `challenge-...` are the solutions to the challenges on react.dev.

## See a different example

Open `src/App.tsx` and change the path in the `import` line, for example:

```tsx
import Example from './adding-interactivity/02-state-a-components-memory/02-adding-a-state-variable/App.jsx';
```

Code examples are from react.dev, licensed under CC BY 4.0.

## Why each example is wrapped

Every example's `styles.css` was written for its own sandbox, using selectors
like `img`, `body` or `.avatar`. Vite bundles all CSS globally, so without
isolation they overwrite each other. Each `styles.css` is therefore scoped to
a class (`.ex-...`) that `<Example scope="...">` puts on its wrapper, and
`body` in the original CSS now means that wrapper. If you add a new example,
prefix its selectors with a unique class the same way.
