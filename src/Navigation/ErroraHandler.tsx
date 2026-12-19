import { Component, type ReactNode } from "react";

class ErrorHandler extends Component<{ children: ReactNode }> {
  state = { hasError: false };
  componentDidCatch(error: unknown) {
    console.error("ErrorBoundary caught an error:", error);
    this.setState({ hasError: true });
  }
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}
export default ErrorHandler