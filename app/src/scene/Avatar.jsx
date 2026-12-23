import { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

// Avatar: o boneco visível do modo Explorar. Modelo CC0 (KayKit — Kay Lousberg,
// kaylousberg.com), encapuzado, combina com o clima de culto/santuário.
// Recebe de ExploreController a animação a tocar ('Idle' parado, 'Walking_A' andando)
// e troca com crossfade suave entre clips.
// O site é publicado em base relativa (vite.config.js: base: './'), não na raiz do
// domínio — https://brendachristie26-code.github.io/Vitrine-Voltrum/. Um caminho
// começando com "/" (ex: '/models/x.glb') ignora esse base e tenta buscar na raiz do
// domínio (.../models/x.glb, 404). import.meta.env.BASE_URL é o jeito correto: o Vite
// preenche com o base configurado, resolvendo pro path certo em qualquer ambiente.
const MODEL_URL = `${import.meta.env.BASE_URL}models/guardian-avatar.glb`

export default function Avatar({ moveState }) {
  const group = useRef()
  const { scene, animations } = useGLTF(MODEL_URL)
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

useGLTF.preload(MODEL_URL)
