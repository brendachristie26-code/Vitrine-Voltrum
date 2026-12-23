import { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

// Avatar: o boneco visível do modo Explorar. Modelo CC0 (KayKit — Kay Lousberg,
// kaylousberg.com), encapuzado, combina com o clima de culto/santuário.
// Recebe de ExploreController a animação a tocar ('Idle' parado, 'Walking_A' andando)
// e troca com crossfade suave entre clips.
export default function Avatar({ moveState }) {
  const group = useRef()
  const { scene, animations } = useGLTF('/models/guardian-avatar.glb')
  const { actions } = useAnimations(animations, group)
  const current = useRef(null)

  useEffect(() => {
    // sombra + ajuste de material para a paleta da cena (o modelo vem com textura
    // própria colorida — deixamos ela passar, só garantindo que projeta/recebe sombra)
    scene.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })
  }, [scene])

  useEffect(() => {
    const name = moveState.current.moving ? 'Walking_A' : 'Idle'
    if (current.current === name) return
    const next = actions[name]
    const prev = current.current ? actions[current.current] : null
    if (next) {
      next.reset().fadeIn(0.25).play()
    }
    if (prev && prev !== next) {
      prev.fadeOut(0.25)
    }
    current.current = name
  })

  return <primitive ref={group} object={scene} scale={1.1} />
}

useGLTF.preload('/models/guardian-avatar.glb')
