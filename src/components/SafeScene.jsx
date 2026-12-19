import { Component } from 'react'

// ¿El navegador puede dibujar 3D? (puede fallar con la aceleración por hardware apagada o drivers viejos)
// Con ?sin3d en la dirección se fuerza la versión de respaldo, para probarla.
export function hasWebGL() {
  try {
    if (new URLSearchParams(window.location.search).has('sin3d')) return false
    const canvas = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

/**
 * Si el 3D falla por cualquier motivo, se muestra `fallback` (la versión en Canvas 2D)
 * y el resto de la página sigue funcionando.
 */
export default class SafeScene extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('No se pudo mostrar el 3D, se usa la versión 2D:', error)
    this.props.onError?.(error)
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
