import { Component } from 'react'

// Isolates a single section: if its subtree throws (or a lazy chunk fails to
// load), only this section is replaced with a quiet fallback — the rest of the
// page keeps working instead of white-screening.
// Pass `resetKey` (e.g. the current path) to clear the error when it changes.
export default class SectionBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidUpdate(prevProps) {
    if (this.state.failed && prevProps.resetKey !== this.props.resetKey) this.setState({ failed: false })
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('[SectionBoundary] section failed:', error, info)
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}
