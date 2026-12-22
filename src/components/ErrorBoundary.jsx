import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error, info) { console.error(error, info); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="page"><section className="wrap narrow">
        <h1>This page did not load</h1><p>Reload to try again.</p>
        <button type="button" className="btn" onClick={() => window.location.reload()}>Reload</button>
      </section></main>
    );
  }
}
