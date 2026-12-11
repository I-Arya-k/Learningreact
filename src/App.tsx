// App.tsx shows every example, one after another.
// Each example is rendered inside <Example>, which gives it its own box,
// its own error boundary, and a scope class that its styles.css is tied to.
import Example from "./Example";

// Describing the UI / Your First Component
import Example1 from "./describing-the-ui/01-your-first-component/01-defining-a-component/App.jsx";
import Example2 from "./describing-the-ui/01-your-first-component/02-using-a-component/App.jsx";
import Example3 from "./describing-the-ui/01-your-first-component/challenge-1-export-the-component/App.jsx";
import Example4 from "./describing-the-ui/01-your-first-component/challenge-2-fix-the-return-statement/App.jsx";
import Example5 from "./describing-the-ui/01-your-first-component/challenge-2-fix-the-return-statement-2/App.jsx";
import Example6 from "./describing-the-ui/01-your-first-component/challenge-3-spot-the-mistake/App.jsx";
import Example7 from "./describing-the-ui/01-your-first-component/challenge-4-your-own-component/App.jsx";

// Describing the UI / Importing and Exporting Components
import Example8 from "./describing-the-ui/02-importing-and-exporting-components/01-the-root-component-file/App.jsx";
import Example9 from "./describing-the-ui/02-importing-and-exporting-components/02-exporting-and-importing-a-component/App.jsx";
import Example10 from "./describing-the-ui/02-importing-and-exporting-components/03-exporting-and-importing-multiple-components-from-the-same-file/App.jsx";
import Example11 from "./describing-the-ui/02-importing-and-exporting-components/challenge-1-split-the-components-further/App.jsx";
import Example12 from "./describing-the-ui/02-importing-and-exporting-components/challenge-1-split-the-components-further-2/App.jsx";

// Describing the UI / Writing Markup with JSX
import Example13 from "./describing-the-ui/03-writing-markup-with-jsx/02-pro-tip-use-a-jsx-converter/App.jsx";
import Example14 from "./describing-the-ui/03-writing-markup-with-jsx/challenge-1-convert-some-html-to-jsx/App.jsx";

// Describing the UI / JavaScript in JSX with Curly Braces
import Example15 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/01-passing-strings-with-quotes/App.jsx";
import Example16 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/02-passing-strings-with-quotes/App.jsx";
import Example17 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/03-using-curly-braces-a-window-into-the-javascript-world/App.jsx";
import Example18 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/04-using-curly-braces-a-window-into-the-javascript-world/App.jsx";
import Example19 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/05-using-double-curlies-css-and-other-objects-in-jsx/App.jsx";
import Example20 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/06-more-fun-with-javascript-objects-and-curly-braces/App.jsx";
import Example21 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-1-fix-the-mistake/App.jsx";
import Example22 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-2-extract-information-into-an-object/App.jsx";
import Example23 from "./describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-3-write-an-expression-inside-jsx-curly-braces/App.jsx";

// Describing the UI / Passing Props to a Component
import Example25 from "./describing-the-ui/05-passing-props-to-a-component/01-familiar-props/App.jsx";
import Example26 from "./describing-the-ui/05-passing-props-to-a-component/02-step-2-read-props-inside-the-child-component/App.jsx";
import Example27 from "./describing-the-ui/05-passing-props-to-a-component/03-passing-jsx-as-children/App.jsx";
import Example28 from "./describing-the-ui/05-passing-props-to-a-component/04-how-props-change-over-time/App.jsx";
import Example29 from "./describing-the-ui/05-passing-props-to-a-component/challenge-1-extract-a-component/App.jsx";
import Example30 from "./describing-the-ui/05-passing-props-to-a-component/challenge-1-extract-a-component-2/App.jsx";
import Example31 from "./describing-the-ui/05-passing-props-to-a-component/challenge-2-adjust-the-image-size-based-on-a-prop/App.jsx";
import Example32 from "./describing-the-ui/05-passing-props-to-a-component/challenge-2-adjust-the-image-size-based-on-a-prop-2/App.jsx";
import Example33 from "./describing-the-ui/05-passing-props-to-a-component/challenge-3-passing-jsx-in-a-children-prop/App.jsx";
import Example34 from "./describing-the-ui/05-passing-props-to-a-component/challenge-3-passing-jsx-in-a-children-prop-2/App.jsx";

// Describing the UI / Conditional Rendering
import Example35 from "./describing-the-ui/06-conditional-rendering/01-conditionally-returning-jsx/App.jsx";
import Example36 from "./describing-the-ui/06-conditional-rendering/02-conditionally-returning-jsx/App.jsx";
import Example37 from "./describing-the-ui/06-conditional-rendering/03-conditionally-returning-nothing-with-null/App.jsx";
import Example38 from "./describing-the-ui/06-conditional-rendering/04-are-these-two-examples-fully-equivalent/App.jsx";
import Example39 from "./describing-the-ui/06-conditional-rendering/05-logical-and-operator/App.jsx";
import Example40 from "./describing-the-ui/06-conditional-rendering/06-conditionally-assigning-jsx-to-a-variable/App.jsx";
import Example41 from "./describing-the-ui/06-conditional-rendering/07-conditionally-assigning-jsx-to-a-variable/App.jsx";
import Example42 from "./describing-the-ui/06-conditional-rendering/challenge-1-show-an-icon-for-incomplete-items-with/App.jsx";
import Example43 from "./describing-the-ui/06-conditional-rendering/challenge-2-show-the-item-importance-with/App.jsx";
import Example44 from "./describing-the-ui/06-conditional-rendering/challenge-3-refactor-a-series-of-to-if-and-variables/App.jsx";
import Example45 from "./describing-the-ui/06-conditional-rendering/challenge-3-refactor-a-series-of-to-if-and-variables-2/App.jsx";

// Describing the UI / Rendering Lists
import Example46 from "./describing-the-ui/07-rendering-lists/01-rendering-data-from-arrays/App.jsx";
import Example47 from "./describing-the-ui/07-rendering-lists/02-filtering-arrays-of-items/App.jsx";
import Example48 from "./describing-the-ui/07-rendering-lists/03-keeping-list-items-in-order-with-key/App.jsx";
import Example49 from "./describing-the-ui/07-rendering-lists/challenge-1-splitting-a-list-in-two/App.jsx";
import Example50 from "./describing-the-ui/07-rendering-lists/challenge-1-splitting-a-list-in-two-2/App.jsx";
import Example51 from "./describing-the-ui/07-rendering-lists/challenge-1-splitting-a-list-in-two-3/App.jsx";
import Example52 from "./describing-the-ui/07-rendering-lists/challenge-2-nested-lists-in-one-component/App.jsx";
import Example53 from "./describing-the-ui/07-rendering-lists/challenge-3-extracting-a-list-item-component/App.jsx";
import Example54 from "./describing-the-ui/07-rendering-lists/challenge-4-list-with-a-separator/App.jsx";
import Example55 from "./describing-the-ui/07-rendering-lists/challenge-4-list-with-a-separator-2/App.jsx";

// Describing the UI / Keeping Components Pure
import Example56 from "./describing-the-ui/08-keeping-components-pure/01-purity-components-as-formulas/App.jsx";
import Example57 from "./describing-the-ui/08-keeping-components-pure/02-side-effects-unintended-consequences/App.jsx";
import Example58 from "./describing-the-ui/08-keeping-components-pure/03-side-effects-unintended-consequences/App.jsx";
import Example59 from "./describing-the-ui/08-keeping-components-pure/04-local-mutation-your-components-little-secret/App.jsx";
import Example60 from "./describing-the-ui/08-keeping-components-pure/challenge-1-fix-a-broken-clock/App.jsx";
import Example61 from "./describing-the-ui/08-keeping-components-pure/challenge-2-fix-a-broken-profile/App.jsx";
import Example62 from "./describing-the-ui/08-keeping-components-pure/challenge-3-fix-a-broken-story-tray/App.jsx";
import Example63 from "./describing-the-ui/08-keeping-components-pure/challenge-3-fix-a-broken-story-tray-2/App.jsx";

// Describing the UI / Understanding Your UI as a Tree
import Example64 from "./describing-the-ui/09-understanding-your-ui-as-a-tree/01-the-render-tree/App.jsx";
import Example65 from "./describing-the-ui/09-understanding-your-ui-as-a-tree/02-where-are-the-html-elements-in-the-render-tree/App.jsx";

// Adding Interactivity / Responding to Events
import Example66 from "./adding-interactivity/01-responding-to-events/01-adding-event-handlers/App.jsx";
import Example67 from "./adding-interactivity/01-responding-to-events/02-adding-event-handlers/App.jsx";
import Example68 from "./adding-interactivity/01-responding-to-events/03-reading-props-in-event-handlers/App.jsx";
import Example69 from "./adding-interactivity/01-responding-to-events/04-passing-event-handlers-as-props/App.jsx";
import Example70 from "./adding-interactivity/01-responding-to-events/05-naming-event-handler-props/App.jsx";
import Example71 from "./adding-interactivity/01-responding-to-events/06-naming-event-handler-props/App.jsx";
import Example72 from "./adding-interactivity/01-responding-to-events/07-event-propagation/App.jsx";
import Example73 from "./adding-interactivity/01-responding-to-events/08-stopping-propagation/App.jsx";
import Example74 from "./adding-interactivity/01-responding-to-events/09-preventing-default-behavior/App.jsx";
import Example75 from "./adding-interactivity/01-responding-to-events/10-preventing-default-behavior/App.jsx";
import Example76 from "./adding-interactivity/01-responding-to-events/challenge-1-fix-an-event-handler/App.jsx";
import Example77 from "./adding-interactivity/01-responding-to-events/challenge-1-fix-an-event-handler-2/App.jsx";
import Example78 from "./adding-interactivity/01-responding-to-events/challenge-2-wire-up-the-events/App.jsx";

// Adding Interactivity / State: A Component's Memory
import Example79 from "./adding-interactivity/02-state-a-components-memory/01-when-a-regular-variable-isnt-enough/App.jsx";
import Example80 from "./adding-interactivity/02-state-a-components-memory/02-adding-a-state-variable/App.jsx";
import Example81 from "./adding-interactivity/02-state-a-components-memory/03-giving-a-component-multiple-state-variables/App.jsx";
import Example82 from "./adding-interactivity/02-state-a-components-memory/05-state-is-isolated-and-private/App.jsx";
import Example83 from "./adding-interactivity/02-state-a-components-memory/challenge-1-complete-the-gallery/App.jsx";
import Example84 from "./adding-interactivity/02-state-a-components-memory/challenge-2-fix-stuck-form-inputs/App.jsx";
import Example85 from "./adding-interactivity/02-state-a-components-memory/challenge-3-fix-a-crash/App.jsx";
import Example86 from "./adding-interactivity/02-state-a-components-memory/challenge-3-fix-a-crash-2/App.jsx";
import Example87 from "./adding-interactivity/02-state-a-components-memory/challenge-4-remove-unnecessary-state/App.jsx";

// Adding Interactivity / Render and Commit
import Example88 from "./adding-interactivity/03-render-and-commit/03-step-3-react-commits-changes-to-the-dom/App.jsx";

// Adding Interactivity / State as a Snapshot
import Example89 from "./adding-interactivity/04-state-as-a-snapshot/01-setting-state-triggers-renders/App.jsx";
import Example90 from "./adding-interactivity/04-state-as-a-snapshot/02-rendering-takes-a-snapshot-in-time/App.jsx";
import Example91 from "./adding-interactivity/04-state-as-a-snapshot/03-state-over-time/App.jsx";
import Example92 from "./adding-interactivity/04-state-as-a-snapshot/04-state-over-time/App.jsx";
import Example93 from "./adding-interactivity/04-state-as-a-snapshot/05-state-over-time/App.jsx";
import Example94 from "./adding-interactivity/04-state-as-a-snapshot/challenge-1-implement-a-traffic-light/App.jsx";

// Adding Interactivity / Queueing a Series of State Updates
import Example95 from "./adding-interactivity/05-queueing-a-series-of-state-updates/01-react-batches-state-updates/App.jsx";
import Example96 from "./adding-interactivity/05-queueing-a-series-of-state-updates/02-updating-the-same-state-multiple-times-before-the-next-render/App.jsx";
import Example97 from "./adding-interactivity/05-queueing-a-series-of-state-updates/03-what-happens-if-you-update-state-after-replacing-it/App.jsx";
import Example98 from "./adding-interactivity/05-queueing-a-series-of-state-updates/04-what-happens-if-you-replace-state-after-updating-it/App.jsx";
import Example99 from "./adding-interactivity/05-queueing-a-series-of-state-updates/challenge-1-fix-a-request-counter/App.jsx";
import Example100 from "./adding-interactivity/05-queueing-a-series-of-state-updates/challenge-2-implement-the-state-queue-yourself/App.jsx";

// Adding Interactivity / Updating Objects in State
import Example101 from "./adding-interactivity/06-updating-objects-in-state/01-treat-state-as-read-only/App.jsx";
import Example102 from "./adding-interactivity/06-updating-objects-in-state/02-treat-state-as-read-only/App.jsx";
import Example103 from "./adding-interactivity/06-updating-objects-in-state/03-copying-objects-with-the-spread-syntax/App.jsx";
import Example104 from "./adding-interactivity/06-updating-objects-in-state/04-copying-objects-with-the-spread-syntax/App.jsx";
import Example105 from "./adding-interactivity/06-updating-objects-in-state/05-using-a-single-event-handler-for-multiple-fields/App.jsx";
import Example106 from "./adding-interactivity/06-updating-objects-in-state/06-updating-a-nested-object/App.jsx";
import Example107 from "./adding-interactivity/06-updating-objects-in-state/07-how-does-immer-work/App.jsx";
import Example108 from "./adding-interactivity/06-updating-objects-in-state/challenge-1-fix-incorrect-state-updates/App.jsx";
import Example109 from "./adding-interactivity/06-updating-objects-in-state/challenge-2-find-and-fix-the-mutation/App.jsx";
import Example110 from "./adding-interactivity/06-updating-objects-in-state/challenge-3-update-an-object-with-immer/App.jsx";

// Adding Interactivity / Updating Arrays in State
import Example111 from "./adding-interactivity/07-updating-arrays-in-state/01-adding-to-an-array/App.jsx";
import Example112 from "./adding-interactivity/07-updating-arrays-in-state/02-adding-to-an-array/App.jsx";
import Example113 from "./adding-interactivity/07-updating-arrays-in-state/03-removing-from-an-array/App.jsx";
import Example114 from "./adding-interactivity/07-updating-arrays-in-state/04-transforming-an-array/App.jsx";
import Example115 from "./adding-interactivity/07-updating-arrays-in-state/05-replacing-items-in-an-array/App.jsx";
import Example116 from "./adding-interactivity/07-updating-arrays-in-state/06-inserting-into-an-array/App.jsx";
import Example117 from "./adding-interactivity/07-updating-arrays-in-state/07-making-other-changes-to-an-array/App.jsx";
import Example118 from "./adding-interactivity/07-updating-arrays-in-state/08-updating-objects-inside-arrays/App.jsx";
import Example119 from "./adding-interactivity/07-updating-arrays-in-state/09-updating-objects-inside-arrays/App.jsx";
import Example120 from "./adding-interactivity/07-updating-arrays-in-state/10-write-concise-update-logic-with-immer/App.jsx";
import Example121 from "./adding-interactivity/07-updating-arrays-in-state/challenge-1-update-an-item-in-the-shopping-cart/App.jsx";
import Example122 from "./adding-interactivity/07-updating-arrays-in-state/challenge-2-remove-an-item-from-the-shopping-cart/App.jsx";
import Example123 from "./adding-interactivity/07-updating-arrays-in-state/challenge-3-fix-the-mutations-using-non-mutative-methods/App.jsx";
import Example124 from "./adding-interactivity/07-updating-arrays-in-state/challenge-4-fix-the-mutations-using-immer/App.jsx";
import Example125 from "./adding-interactivity/07-updating-arrays-in-state/challenge-4-fix-the-mutations-using-immer-2/App.jsx";

export default function App() {
  return (
    <main className="page">
      <h1 className="chapter-title">Describing the UI</h1>

      <h2 className="topic-title">Your First Component</h2>
      <Example
        title="01. Defining a component"
        path="describing-the-ui/01-your-first-component/01-defining-a-component"
        scope="ex-d01-01-defining-a-component"
      >
        <Example1 />
      </Example>
      <Example
        title="02. Using a component"
        path="describing-the-ui/01-your-first-component/02-using-a-component"
        scope="ex-d01-02-using-a-component"
      >
        <Example2 />
      </Example>
      <Example
        title="Challenge 1: export the component"
        path="describing-the-ui/01-your-first-component/challenge-1-export-the-component"
        scope="ex-d01-challenge-1-export-the-component"
      >
        <Example3 />
      </Example>
      <Example
        title="Challenge 2: fix the return statement"
        path="describing-the-ui/01-your-first-component/challenge-2-fix-the-return-statement"
        scope="ex-d01-challenge-2-fix-the-return-statement"
      >
        <Example4 />
      </Example>
      <Example
        title="Challenge 2: fix the return statement (part 2)"
        path="describing-the-ui/01-your-first-component/challenge-2-fix-the-return-statement-2"
        scope="ex-d01-challenge-2-fix-the-return-statement-2"
      >
        <Example5 />
      </Example>
      <Example
        title="Challenge 3: spot the mistake"
        path="describing-the-ui/01-your-first-component/challenge-3-spot-the-mistake"
        scope="ex-d01-challenge-3-spot-the-mistake"
      >
        <Example6 />
      </Example>
      <Example
        title="Challenge 4: your own component"
        path="describing-the-ui/01-your-first-component/challenge-4-your-own-component"
        scope="ex-d01-challenge-4-your-own-component"
      >
        <Example7 />
      </Example>

      <h2 className="topic-title">Importing and Exporting Components</h2>
      <Example
        title="01. The root component file"
        path="describing-the-ui/02-importing-and-exporting-components/01-the-root-component-file"
        scope="ex-d02-01-the-root-component-file"
      >
        <Example8 />
      </Example>
      <Example
        title="02. Exporting and importing a component"
        path="describing-the-ui/02-importing-and-exporting-components/02-exporting-and-importing-a-component"
        scope="ex-d02-02-exporting-and-importing-a-component"
      >
        <Example9 />
      </Example>
      <Example
        title="03. Exporting and importing multiple components from the same file"
        path="describing-the-ui/02-importing-and-exporting-components/03-exporting-and-importing-multiple-components-from-the-same-file"
        scope="ex-d02-03-exporting-and-importing-multiple-components-from-the-same-file"
      >
        <Example10 />
      </Example>
      <Example
        title="Challenge 1: split the components further"
        path="describing-the-ui/02-importing-and-exporting-components/challenge-1-split-the-components-further"
        scope="ex-d02-challenge-1-split-the-components-further"
      >
        <Example11 />
      </Example>
      <Example
        title="Challenge 1: split the components further (part 2)"
        path="describing-the-ui/02-importing-and-exporting-components/challenge-1-split-the-components-further-2"
        scope="ex-d02-challenge-1-split-the-components-further-2"
      >
        <Example12 />
      </Example>

      <h2 className="topic-title">Writing Markup with JSX</h2>
      <Example
        title="02. Pro tip use a jsx converter"
        path="describing-the-ui/03-writing-markup-with-jsx/02-pro-tip-use-a-jsx-converter"
        scope="ex-d03-02-pro-tip-use-a-jsx-converter"
      >
        <Example13 />
      </Example>
      <Example
        title="Challenge 1: convert some html to jsx"
        path="describing-the-ui/03-writing-markup-with-jsx/challenge-1-convert-some-html-to-jsx"
        scope="ex-d03-challenge-1-convert-some-html-to-jsx"
      >
        <Example14 />
      </Example>

      <h2 className="topic-title">JavaScript in JSX with Curly Braces</h2>
      <Example
        title="01. Passing strings with quotes"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/01-passing-strings-with-quotes"
        scope="ex-d04-01-passing-strings-with-quotes"
      >
        <Example15 />
      </Example>
      <Example
        title="02. Passing strings with quotes"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/02-passing-strings-with-quotes"
        scope="ex-d04-02-passing-strings-with-quotes"
      >
        <Example16 />
      </Example>
      <Example
        title="03. Using curly braces a window into the javascript world"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/03-using-curly-braces-a-window-into-the-javascript-world"
        scope="ex-d04-03-using-curly-braces-a-window-into-the-javascript-world"
      >
        <Example17 />
      </Example>
      <Example
        title="04. Using curly braces a window into the javascript world"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/04-using-curly-braces-a-window-into-the-javascript-world"
        scope="ex-d04-04-using-curly-braces-a-window-into-the-javascript-world"
      >
        <Example18 />
      </Example>
      <Example
        title="05. Using double curlies css and other objects in jsx"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/05-using-double-curlies-css-and-other-objects-in-jsx"
        scope="ex-d04-05-using-double-curlies-css-and-other-objects-in-jsx"
      >
        <Example19 />
      </Example>
      <Example
        title="06. More fun with javascript objects and curly braces"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/06-more-fun-with-javascript-objects-and-curly-braces"
        scope="ex-d04-06-more-fun-with-javascript-objects-and-curly-braces"
      >
        <Example20 />
      </Example>
      <Example
        title="Challenge 1: fix the mistake"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-1-fix-the-mistake"
        scope="ex-d04-challenge-1-fix-the-mistake"
      >
        <Example21 />
      </Example>
      <Example
        title="Challenge 2: extract information into an object"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-2-extract-information-into-an-object"
        scope="ex-d04-challenge-2-extract-information-into-an-object"
      >
        <Example22 />
      </Example>
      <Example
        title="Challenge 3: write an expression inside jsx curly braces"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-3-write-an-expression-inside-jsx-curly-braces"
        scope="ex-d04-challenge-3-write-an-expression-inside-jsx-curly-braces"
      >
        <Example23 />
      </Example>
      <Example
        title="Challenge 3: write an expression inside jsx curly braces (part 2)"
        path="describing-the-ui/04-javascript-in-jsx-with-curly-braces/challenge-3-write-an-expression-inside-jsx-curly-braces-2"
        scope="ex-d04-challenge-3-write-an-expression-inside-jsx-curly-braces-2"
      >
        <Example25 />
      </Example>
      <Example
        title="02. Step 2 read props inside the child component"
        path="describing-the-ui/05-passing-props-to-a-component/02-step-2-read-props-inside-the-child-component"
        scope="ex-d05-02-step-2-read-props-inside-the-child-component"
      >
        <Example26 />
      </Example>
      <Example
        title="03. Passing jsx as children"
        path="describing-the-ui/05-passing-props-to-a-component/03-passing-jsx-as-children"
        scope="ex-d05-03-passing-jsx-as-children"
      >
        <Example27 />
      </Example>
      <Example
        title="04. How props change over time"
        path="describing-the-ui/05-passing-props-to-a-component/04-how-props-change-over-time"
        scope="ex-d05-04-how-props-change-over-time"
      >
        <Example28 />
      </Example>
      <Example
        title="Challenge 1: extract a component"
        path="describing-the-ui/05-passing-props-to-a-component/challenge-1-extract-a-component"
        scope="ex-d05-challenge-1-extract-a-component"
      >
        <Example29 />
      </Example>
      <Example
        title="Challenge 1: extract a component (part 2)"
        path="describing-the-ui/05-passing-props-to-a-component/challenge-1-extract-a-component-2"
        scope="ex-d05-challenge-1-extract-a-component-2"
      >
        <Example30 />
      </Example>
      <Example
        title="Challenge 2: adjust the image size based on a prop"
        path="describing-the-ui/05-passing-props-to-a-component/challenge-2-adjust-the-image-size-based-on-a-prop"
        scope="ex-d05-challenge-2-adjust-the-image-size-based-on-a-prop"
      >
        <Example31 />
      </Example>
      <Example
        title="Challenge 2: adjust the image size based on a prop (part 2)"
        path="describing-the-ui/05-passing-props-to-a-component/challenge-2-adjust-the-image-size-based-on-a-prop-2"
        scope="ex-d05-challenge-2-adjust-the-image-size-based-on-a-prop-2"
      >
        <Example32 />
      </Example>
      <Example
        title="Challenge 3: passing jsx in a children prop"
        path="describing-the-ui/05-passing-props-to-a-component/challenge-3-passing-jsx-in-a-children-prop"
        scope="ex-d05-challenge-3-passing-jsx-in-a-children-prop"
      >
        <Example33 />
      </Example>
      <Example
        title="Challenge 3: passing jsx in a children prop (part 2)"
        path="describing-the-ui/05-passing-props-to-a-component/challenge-3-passing-jsx-in-a-children-prop-2"
        scope="ex-d05-challenge-3-passing-jsx-in-a-children-prop-2"
      >
        <Example34 />
      </Example>

      <h2 className="topic-title">Conditional Rendering</h2>
      <Example
        title="01. Conditionally returning jsx"
        path="describing-the-ui/06-conditional-rendering/01-conditionally-returning-jsx"
        scope="ex-d06-01-conditionally-returning-jsx"
      >
        <Example35 />
      </Example>
      <Example
        title="02. Conditionally returning jsx"
        path="describing-the-ui/06-conditional-rendering/02-conditionally-returning-jsx"
        scope="ex-d06-02-conditionally-returning-jsx"
      >
        <Example36 />
      </Example>
      <Example
        title="03. Conditionally returning nothing with null"
        path="describing-the-ui/06-conditional-rendering/03-conditionally-returning-nothing-with-null"
        scope="ex-d06-03-conditionally-returning-nothing-with-null"
      >
        <Example37 />
      </Example>
      <Example
        title="04. Are these two examples fully equivalent"
        path="describing-the-ui/06-conditional-rendering/04-are-these-two-examples-fully-equivalent"
        scope="ex-d06-04-are-these-two-examples-fully-equivalent"
      >
        <Example38 />
      </Example>
      <Example
        title="05. Logical and operator"
        path="describing-the-ui/06-conditional-rendering/05-logical-and-operator"
        scope="ex-d06-05-logical-and-operator"
      >
        <Example39 />
      </Example>
      <Example
        title="06. Conditionally assigning jsx to a variable"
        path="describing-the-ui/06-conditional-rendering/06-conditionally-assigning-jsx-to-a-variable"
        scope="ex-d06-06-conditionally-assigning-jsx-to-a-variable"
      >
        <Example40 />
      </Example>
      <Example
        title="07. Conditionally assigning jsx to a variable"
        path="describing-the-ui/06-conditional-rendering/07-conditionally-assigning-jsx-to-a-variable"
        scope="ex-d06-07-conditionally-assigning-jsx-to-a-variable"
      >
        <Example41 />
      </Example>
      <Example
        title="Challenge 1: show an icon for incomplete items with"
        path="describing-the-ui/06-conditional-rendering/challenge-1-show-an-icon-for-incomplete-items-with"
        scope="ex-d06-challenge-1-show-an-icon-for-incomplete-items-with"
      >
        <Example42 />
      </Example>
      <Example
        title="Challenge 2: show the item importance with"
        path="describing-the-ui/06-conditional-rendering/challenge-2-show-the-item-importance-with"
        scope="ex-d06-challenge-2-show-the-item-importance-with"
      >
        <Example43 />
      </Example>
      <Example
        title="Challenge 3: refactor a series of to if and variables"
        path="describing-the-ui/06-conditional-rendering/challenge-3-refactor-a-series-of-to-if-and-variables"
        scope="ex-d06-challenge-3-refactor-a-series-of-to-if-and-variables"
      >
        <Example44 />
      </Example>
      <Example
        title="Challenge 3: refactor a series of to if and variables (part 2)"
        path="describing-the-ui/06-conditional-rendering/challenge-3-refactor-a-series-of-to-if-and-variables-2"
        scope="ex-d06-challenge-3-refactor-a-series-of-to-if-and-variables-2"
      >
        <Example45 />
      </Example>

      <h2 className="topic-title">Rendering Lists</h2>
      <Example
        title="01. Rendering data from arrays"
        path="describing-the-ui/07-rendering-lists/01-rendering-data-from-arrays"
        scope="ex-d07-01-rendering-data-from-arrays"
      >
        <Example46 />
      </Example>
      <Example
        title="02. Filtering arrays of items"
        path="describing-the-ui/07-rendering-lists/02-filtering-arrays-of-items"
        scope="ex-d07-02-filtering-arrays-of-items"
      >
        <Example47 />
      </Example>
      <Example
        title="03. Keeping list items in order with key"
        path="describing-the-ui/07-rendering-lists/03-keeping-list-items-in-order-with-key"
        scope="ex-d07-03-keeping-list-items-in-order-with-key"
      >
        <Example48 />
      </Example>
      <Example
        title="Challenge 1: splitting a list in two"
        path="describing-the-ui/07-rendering-lists/challenge-1-splitting-a-list-in-two"
        scope="ex-d07-challenge-1-splitting-a-list-in-two"
      >
        <Example49 />
      </Example>
      <Example
        title="Challenge 1: splitting a list in two (part 2)"
        path="describing-the-ui/07-rendering-lists/challenge-1-splitting-a-list-in-two-2"
        scope="ex-d07-challenge-1-splitting-a-list-in-two-2"
      >
        <Example50 />
      </Example>
      <Example
        title="Challenge 1: splitting a list in two (part 3)"
        path="describing-the-ui/07-rendering-lists/challenge-1-splitting-a-list-in-two-3"
        scope="ex-d07-challenge-1-splitting-a-list-in-two-3"
      >
        <Example51 />
      </Example>
      <Example
        title="Challenge 2: nested lists in one component"
        path="describing-the-ui/07-rendering-lists/challenge-2-nested-lists-in-one-component"
        scope="ex-d07-challenge-2-nested-lists-in-one-component"
      >
        <Example52 />
      </Example>
      <Example
        title="Challenge 3: extracting a list item component"
        path="describing-the-ui/07-rendering-lists/challenge-3-extracting-a-list-item-component"
        scope="ex-d07-challenge-3-extracting-a-list-item-component"
      >
        <Example53 />
      </Example>
      <Example
        title="Challenge 4: list with a separator"
        path="describing-the-ui/07-rendering-lists/challenge-4-list-with-a-separator"
        scope="ex-d07-challenge-4-list-with-a-separator"
      >
        <Example54 />
      </Example>
      <Example
        title="Challenge 4: list with a separator (part 2)"
        path="describing-the-ui/07-rendering-lists/challenge-4-list-with-a-separator-2"
        scope="ex-d07-challenge-4-list-with-a-separator-2"
      >
        <Example55 />
      </Example>

      <h2 className="topic-title">Keeping Components Pure</h2>
      <Example
        title="01. Purity components as formulas"
        path="describing-the-ui/08-keeping-components-pure/01-purity-components-as-formulas"
        scope="ex-d08-01-purity-components-as-formulas"
      >
        <Example56 />
      </Example>
      <Example
        title="02. Side effects unintended consequences"
        path="describing-the-ui/08-keeping-components-pure/02-side-effects-unintended-consequences"
        scope="ex-d08-02-side-effects-unintended-consequences"
      >
        <Example57 />
      </Example>
      <Example
        title="03. Side effects unintended consequences"
        path="describing-the-ui/08-keeping-components-pure/03-side-effects-unintended-consequences"
        scope="ex-d08-03-side-effects-unintended-consequences"
      >
        <Example58 />
      </Example>
      <Example
        title="04. Local mutation your components little secret"
        path="describing-the-ui/08-keeping-components-pure/04-local-mutation-your-components-little-secret"
        scope="ex-d08-04-local-mutation-your-components-little-secret"
      >
        <Example59 />
      </Example>
      <Example
        title="Challenge 1: fix a broken clock"
        path="describing-the-ui/08-keeping-components-pure/challenge-1-fix-a-broken-clock"
        scope="ex-d08-challenge-1-fix-a-broken-clock"
      >
        <Example60 />
      </Example>
      <Example
        title="Challenge 2: fix a broken profile"
        path="describing-the-ui/08-keeping-components-pure/challenge-2-fix-a-broken-profile"
        scope="ex-d08-challenge-2-fix-a-broken-profile"
      >
        <Example61 />
      </Example>
      <Example
        title="Challenge 3: fix a broken story tray"
        path="describing-the-ui/08-keeping-components-pure/challenge-3-fix-a-broken-story-tray"
        scope="ex-d08-challenge-3-fix-a-broken-story-tray"
      >
        <Example62 />
      </Example>
      <Example
        title="Challenge 3: fix a broken story tray (part 2)"
        path="describing-the-ui/08-keeping-components-pure/challenge-3-fix-a-broken-story-tray-2"
        scope="ex-d08-challenge-3-fix-a-broken-story-tray-2"
      >
        <Example63 />
      </Example>

      <h2 className="topic-title">Understanding Your UI as a Tree</h2>
      <Example
        title="01. The render tree"
        path="describing-the-ui/09-understanding-your-ui-as-a-tree/01-the-render-tree"
        scope="ex-d09-01-the-render-tree"
      >
        <Example64 />
      </Example>
      <Example
        title="02. Where are the html elements in the render tree"
        path="describing-the-ui/09-understanding-your-ui-as-a-tree/02-where-are-the-html-elements-in-the-render-tree"
        scope="ex-d09-02-where-are-the-html-elements-in-the-render-tree"
      >
        <Example65 />
      </Example>

      <h1 className="chapter-title">Adding Interactivity</h1>

      <h2 className="topic-title">Responding to Events</h2>
      <Example
        title="01. Adding event handlers"
        path="adding-interactivity/01-responding-to-events/01-adding-event-handlers"
        scope="ex-a01-01-adding-event-handlers"
      >
        <Example66 />
      </Example>
      <Example
        title="02. Adding event handlers"
        path="adding-interactivity/01-responding-to-events/02-adding-event-handlers"
        scope="ex-a01-02-adding-event-handlers"
      >
        <Example67 />
      </Example>
      <Example
        title="03. Reading props in event handlers"
        path="adding-interactivity/01-responding-to-events/03-reading-props-in-event-handlers"
        scope="ex-a01-03-reading-props-in-event-handlers"
      >
        <Example68 />
      </Example>
      <Example
        title="04. Passing event handlers as props"
        path="adding-interactivity/01-responding-to-events/04-passing-event-handlers-as-props"
        scope="ex-a01-04-passing-event-handlers-as-props"
      >
        <Example69 />
      </Example>
      <Example
        title="05. Naming event handler props"
        path="adding-interactivity/01-responding-to-events/05-naming-event-handler-props"
        scope="ex-a01-05-naming-event-handler-props"
      >
        <Example70 />
      </Example>
      <Example
        title="06. Naming event handler props"
        path="adding-interactivity/01-responding-to-events/06-naming-event-handler-props"
        scope="ex-a01-06-naming-event-handler-props"
      >
        <Example71 />
      </Example>
      <Example
        title="07. Event propagation"
        path="adding-interactivity/01-responding-to-events/07-event-propagation"
        scope="ex-a01-07-event-propagation"
      >
        <Example72 />
      </Example>
      <Example
        title="08. Stopping propagation"
        path="adding-interactivity/01-responding-to-events/08-stopping-propagation"
        scope="ex-a01-08-stopping-propagation"
      >
        <Example73 />
      </Example>
      <Example
        title="09. Preventing default behavior"
        path="adding-interactivity/01-responding-to-events/09-preventing-default-behavior"
        scope="ex-a01-09-preventing-default-behavior"
      >
        <Example74 />
      </Example>
      <Example
        title="10. Preventing default behavior"
        path="adding-interactivity/01-responding-to-events/10-preventing-default-behavior"
        scope="ex-a01-10-preventing-default-behavior"
      >
        <Example75 />
      </Example>
      <Example
        title="Challenge 1: fix an event handler"
        path="adding-interactivity/01-responding-to-events/challenge-1-fix-an-event-handler"
        scope="ex-a01-challenge-1-fix-an-event-handler"
      >
        <Example76 />
      </Example>
      <Example
        title="Challenge 1: fix an event handler (part 2)"
        path="adding-interactivity/01-responding-to-events/challenge-1-fix-an-event-handler-2"
        scope="ex-a01-challenge-1-fix-an-event-handler-2"
      >
        <Example77 />
      </Example>
      <Example
        title="Challenge 2: wire up the events"
        path="adding-interactivity/01-responding-to-events/challenge-2-wire-up-the-events"
        scope="ex-a01-challenge-2-wire-up-the-events"
      >
        <Example78 />
      </Example>

      <h2 className="topic-title">State: A Component's Memory</h2>
      <Example
        title="01. When a regular variable isnt enough"
        path="adding-interactivity/02-state-a-components-memory/01-when-a-regular-variable-isnt-enough"
        scope="ex-a02-01-when-a-regular-variable-isnt-enough"
      >
        <Example79 />
      </Example>
      <Example
        title="02. Adding a state variable"
        path="adding-interactivity/02-state-a-components-memory/02-adding-a-state-variable"
        scope="ex-a02-02-adding-a-state-variable"
      >
        <Example80 />
      </Example>
      <Example
        title="03. Giving a component multiple state variables"
        path="adding-interactivity/02-state-a-components-memory/03-giving-a-component-multiple-state-variables"
        scope="ex-a02-03-giving-a-component-multiple-state-variables"
      >
        <Example81 />
      </Example>
      <Example
        title="05. State is isolated and private"
        path="adding-interactivity/02-state-a-components-memory/05-state-is-isolated-and-private"
        scope="ex-a02-05-state-is-isolated-and-private"
      >
        <Example82 />
      </Example>
      <Example
        title="Challenge 1: complete the gallery"
        path="adding-interactivity/02-state-a-components-memory/challenge-1-complete-the-gallery"
        scope="ex-a02-challenge-1-complete-the-gallery"
      >
        <Example83 />
      </Example>
      <Example
        title="Challenge 2: fix stuck form inputs"
        path="adding-interactivity/02-state-a-components-memory/challenge-2-fix-stuck-form-inputs"
        scope="ex-a02-challenge-2-fix-stuck-form-inputs"
      >
        <Example84 />
      </Example>
      <Example
        title="Challenge 3: fix a crash"
        path="adding-interactivity/02-state-a-components-memory/challenge-3-fix-a-crash"
        scope="ex-a02-challenge-3-fix-a-crash"
      >
        <Example85 />
      </Example>
      <Example
        title="Challenge 3: fix a crash (part 2)"
        path="adding-interactivity/02-state-a-components-memory/challenge-3-fix-a-crash-2"
        scope="ex-a02-challenge-3-fix-a-crash-2"
      >
        <Example86 />
      </Example>
      <Example
        title="Challenge 4: remove unnecessary state"
        path="adding-interactivity/02-state-a-components-memory/challenge-4-remove-unnecessary-state"
        scope="ex-a02-challenge-4-remove-unnecessary-state"
      >
        <Example87 />
      </Example>

      <h2 className="topic-title">Render and Commit</h2>
      <Example
        title="03. Step 3 react commits changes to the dom"
        path="adding-interactivity/03-render-and-commit/03-step-3-react-commits-changes-to-the-dom"
        scope="ex-a03-03-step-3-react-commits-changes-to-the-dom"
      >
        <Example88 />
      </Example>

      <h2 className="topic-title">State as a Snapshot</h2>
      <Example
        title="01. Setting state triggers renders"
        path="adding-interactivity/04-state-as-a-snapshot/01-setting-state-triggers-renders"
        scope="ex-a04-01-setting-state-triggers-renders"
      >
        <Example89 />
      </Example>
      <Example
        title="02. Rendering takes a snapshot in time"
        path="adding-interactivity/04-state-as-a-snapshot/02-rendering-takes-a-snapshot-in-time"
        scope="ex-a04-02-rendering-takes-a-snapshot-in-time"
      >
        <Example90 />
      </Example>
      <Example
        title="03. State over time"
        path="adding-interactivity/04-state-as-a-snapshot/03-state-over-time"
        scope="ex-a04-03-state-over-time"
      >
        <Example91 />
      </Example>
      <Example
        title="04. State over time"
        path="adding-interactivity/04-state-as-a-snapshot/04-state-over-time"
        scope="ex-a04-04-state-over-time"
      >
        <Example92 />
      </Example>
      <Example
        title="05. State over time"
        path="adding-interactivity/04-state-as-a-snapshot/05-state-over-time"
        scope="ex-a04-05-state-over-time"
      >
        <Example93 />
      </Example>
      <Example
        title="Challenge 1: implement a traffic light"
        path="adding-interactivity/04-state-as-a-snapshot/challenge-1-implement-a-traffic-light"
        scope="ex-a04-challenge-1-implement-a-traffic-light"
      >
        <Example94 />
      </Example>

      <h2 className="topic-title">Queueing a Series of State Updates</h2>
      <Example
        title="01. React batches state updates"
        path="adding-interactivity/05-queueing-a-series-of-state-updates/01-react-batches-state-updates"
        scope="ex-a05-01-react-batches-state-updates"
      >
        <Example95 />
      </Example>
      <Example
        title="02. Updating the same state multiple times before the next render"
        path="adding-interactivity/05-queueing-a-series-of-state-updates/02-updating-the-same-state-multiple-times-before-the-next-render"
        scope="ex-a05-02-updating-the-same-state-multiple-times-before-the-next-render"
      >
        <Example96 />
      </Example>
      <Example
        title="03. What happens if you update state after replacing it"
        path="adding-interactivity/05-queueing-a-series-of-state-updates/03-what-happens-if-you-update-state-after-replacing-it"
        scope="ex-a05-03-what-happens-if-you-update-state-after-replacing-it"
      >
        <Example97 />
      </Example>
      <Example
        title="04. What happens if you replace state after updating it"
        path="adding-interactivity/05-queueing-a-series-of-state-updates/04-what-happens-if-you-replace-state-after-updating-it"
        scope="ex-a05-04-what-happens-if-you-replace-state-after-updating-it"
      >
        <Example98 />
      </Example>
      <Example
        title="Challenge 1: fix a request counter"
        path="adding-interactivity/05-queueing-a-series-of-state-updates/challenge-1-fix-a-request-counter"
        scope="ex-a05-challenge-1-fix-a-request-counter"
      >
        <Example99 />
      </Example>
      <Example
        title="Challenge 2: implement the state queue yourself"
        path="adding-interactivity/05-queueing-a-series-of-state-updates/challenge-2-implement-the-state-queue-yourself"
        scope="ex-a05-challenge-2-implement-the-state-queue-yourself"
      >
        <Example100 />
      </Example>

      <h2 className="topic-title">Updating Objects in State</h2>
      <Example
        title="01. Treat state as read only"
        path="adding-interactivity/06-updating-objects-in-state/01-treat-state-as-read-only"
        scope="ex-a06-01-treat-state-as-read-only"
      >
        <Example101 />
      </Example>
      <Example
        title="02. Treat state as read only"
        path="adding-interactivity/06-updating-objects-in-state/02-treat-state-as-read-only"
        scope="ex-a06-02-treat-state-as-read-only"
      >
        <Example102 />
      </Example>
      <Example
        title="03. Copying objects with the spread syntax"
        path="adding-interactivity/06-updating-objects-in-state/03-copying-objects-with-the-spread-syntax"
        scope="ex-a06-03-copying-objects-with-the-spread-syntax"
      >
        <Example103 />
      </Example>
      <Example
        title="04. Copying objects with the spread syntax"
        path="adding-interactivity/06-updating-objects-in-state/04-copying-objects-with-the-spread-syntax"
        scope="ex-a06-04-copying-objects-with-the-spread-syntax"
      >
        <Example104 />
      </Example>
      <Example
        title="05. Using a single event handler for multiple fields"
        path="adding-interactivity/06-updating-objects-in-state/05-using-a-single-event-handler-for-multiple-fields"
        scope="ex-a06-05-using-a-single-event-handler-for-multiple-fields"
      >
        <Example105 />
      </Example>
      <Example
        title="06. Updating a nested object"
        path="adding-interactivity/06-updating-objects-in-state/06-updating-a-nested-object"
        scope="ex-a06-06-updating-a-nested-object"
      >
        <Example106 />
      </Example>
      <Example
        title="07. How does immer work"
        path="adding-interactivity/06-updating-objects-in-state/07-how-does-immer-work"
        scope="ex-a06-07-how-does-immer-work"
      >
        <Example107 />
      </Example>
      <Example
        title="Challenge 1: fix incorrect state updates"
        path="adding-interactivity/06-updating-objects-in-state/challenge-1-fix-incorrect-state-updates"
        scope="ex-a06-challenge-1-fix-incorrect-state-updates"
      >
        <Example108 />
      </Example>
      <Example
        title="Challenge 2: find and fix the mutation"
        path="adding-interactivity/06-updating-objects-in-state/challenge-2-find-and-fix-the-mutation"
        scope="ex-a06-challenge-2-find-and-fix-the-mutation"
      >
        <Example109 />
      </Example>
      <Example
        title="Challenge 3: update an object with immer"
        path="adding-interactivity/06-updating-objects-in-state/challenge-3-update-an-object-with-immer"
        scope="ex-a06-challenge-3-update-an-object-with-immer"
      >
        <Example110 />
      </Example>

      <h2 className="topic-title">Updating Arrays in State</h2>
      <Example
        title="01. Adding to an array"
        path="adding-interactivity/07-updating-arrays-in-state/01-adding-to-an-array"
        scope="ex-a07-01-adding-to-an-array"
      >
        <Example111 />
      </Example>
      <Example
        title="02. Adding to an array"
        path="adding-interactivity/07-updating-arrays-in-state/02-adding-to-an-array"
        scope="ex-a07-02-adding-to-an-array"
      >
        <Example112 />
      </Example>
      <Example
        title="03. Removing from an array"
        path="adding-interactivity/07-updating-arrays-in-state/03-removing-from-an-array"
        scope="ex-a07-03-removing-from-an-array"
      >
        <Example113 />
      </Example>
      <Example
        title="04. Transforming an array"
        path="adding-interactivity/07-updating-arrays-in-state/04-transforming-an-array"
        scope="ex-a07-04-transforming-an-array"
      >
        <Example114 />
      </Example>
      <Example
        title="05. Replacing items in an array"
        path="adding-interactivity/07-updating-arrays-in-state/05-replacing-items-in-an-array"
        scope="ex-a07-05-replacing-items-in-an-array"
      >
        <Example115 />
      </Example>
      <Example
        title="06. Inserting into an array"
        path="adding-interactivity/07-updating-arrays-in-state/06-inserting-into-an-array"
        scope="ex-a07-06-inserting-into-an-array"
      >
        <Example116 />
      </Example>
      <Example
        title="07. Making other changes to an array"
        path="adding-interactivity/07-updating-arrays-in-state/07-making-other-changes-to-an-array"
        scope="ex-a07-07-making-other-changes-to-an-array"
      >
        <Example117 />
      </Example>
      <Example
        title="08. Updating objects inside arrays"
        path="adding-interactivity/07-updating-arrays-in-state/08-updating-objects-inside-arrays"
        scope="ex-a07-08-updating-objects-inside-arrays"
      >
        <Example118 />
      </Example>
      <Example
        title="09. Updating objects inside arrays"
        path="adding-interactivity/07-updating-arrays-in-state/09-updating-objects-inside-arrays"
        scope="ex-a07-09-updating-objects-inside-arrays"
      >
        <Example119 />
      </Example>
      <Example
        title="10. Write concise update logic with immer"
        path="adding-interactivity/07-updating-arrays-in-state/10-write-concise-update-logic-with-immer"
        scope="ex-a07-10-write-concise-update-logic-with-immer"
      >
        <Example120 />
      </Example>
      <Example
        title="Challenge 1: update an item in the shopping cart"
        path="adding-interactivity/07-updating-arrays-in-state/challenge-1-update-an-item-in-the-shopping-cart"
        scope="ex-a07-challenge-1-update-an-item-in-the-shopping-cart"
      >
        <Example121 />
      </Example>
      <Example
        title="Challenge 2: remove an item from the shopping cart"
        path="adding-interactivity/07-updating-arrays-in-state/challenge-2-remove-an-item-from-the-shopping-cart"
        scope="ex-a07-challenge-2-remove-an-item-from-the-shopping-cart"
      >
        <Example122 />
      </Example>
      <Example
        title="Challenge 3: fix the mutations using non mutative methods"
        path="adding-interactivity/07-updating-arrays-in-state/challenge-3-fix-the-mutations-using-non-mutative-methods"
        scope="ex-a07-challenge-3-fix-the-mutations-using-non-mutative-methods"
      >
        <Example123 />
      </Example>
      <Example
        title="Challenge 4: fix the mutations using immer"
        path="adding-interactivity/07-updating-arrays-in-state/challenge-4-fix-the-mutations-using-immer"
        scope="ex-a07-challenge-4-fix-the-mutations-using-immer"
      >
        <Example124 />
      </Example>
      <Example
        title="Challenge 4: fix the mutations using immer (part 2)"
        path="adding-interactivity/07-updating-arrays-in-state/challenge-4-fix-the-mutations-using-immer-2"
        scope="ex-a07-challenge-4-fix-the-mutations-using-immer-2"
      >
        <Example125 />
      </Example>
    </main>
  );
}
