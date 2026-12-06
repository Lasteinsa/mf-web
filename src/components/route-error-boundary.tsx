import { Component, type ReactNode } from 'react'

interface RouteErrorBoundaryProps {
  onRetry: () => void
  renderError: (onRetry: () => void) => ReactNode
  children: ReactNode
}

interface RouteErrorBoundaryState {
  hasError: boolean
}

export class RouteErrorBoundary extends Component<RouteErrorBoundaryProps, RouteErrorBoundaryState> {
  state: RouteErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true }
  }

  handleRetry = (): void => {
    this.props.onRetry()
    this.setState({ hasError: false })
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.renderError(this.handleRetry)
    }
    return this.props.children
  }
}
