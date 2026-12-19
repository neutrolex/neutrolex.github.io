import { Component } from 'react'

// ¿El navegador puede dibujar 3D? (puede fallar con la aceleración por hardware apagada o drivers viejos)
export function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

/**
 * Si el 3D falla por cualquier motivo, se oculta solo el 3D y el resto de la página sigue funcionando.
 */
export default class SafeScene extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('No se pudo mostrar el 3D:', error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
