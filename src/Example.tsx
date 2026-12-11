import { Component, type ErrorInfo, type ReactNode } from "react";
import "./Example.css";

// Catches a crash inside ONE example so it can't blank the whole page.
class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Example crashed:", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="example-error">
          <strong>This example crashed:</strong> {this.state.error.message}
        </div>
      );
    }
    return this.props.children;
  }
}

type ExampleProps = {
  title: string;
  /** folder of the example, shown so you can find the source quickly */
  path: string;
  /** class that this example's styles.css is scoped to */
  scope: string;
  children: ReactNode;
};

export default function Example({ title, path, scope, children }: ExampleProps) {
  return (
    <section className="example">
      <header className="example-header">
        <h3 className="example-title">{title}</h3>
        <code className="example-path">{path}</code>
      </header>

      {/* .example-stage plays the role of <body> in the original sandbox,
          .example-root plays the role of <div id="root">. That way selectors
          like "body > div > div" in an example's styles.css still work. */}
      <div className={`example-stage ${scope}`}>
        <div className="example-root">
          <ErrorBoundary>{children}</ErrorBoundary>
        </div>
      </div>
    </section>
  );
}
