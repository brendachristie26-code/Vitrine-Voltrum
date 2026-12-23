import { Component } from 'react'

// Garante que uma falha no WebGL/Three.js (contexto indisponível, driver
// headless, etc.) nunca derrube a página inteira — o conteúdo real (overlay
// HTML) precisa continuar visível e navegável mesmo sem a cena 3D.
export default class SceneBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error('[Voltrum] cena 3D falhou, seguindo apenas com o overlay:', error)
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}
