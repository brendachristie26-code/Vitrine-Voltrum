import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Avatar from './Avatar'
import { TOTAL_DEPTH } from '../data/sections'

// ExploreController: dono do avatar, do input (teclado desktop + joystick virtual
// touch) e da câmera em terceira pessoa. É a experiência inteira agora — não há mais
// modo scroll-trilho separado (ver App.jsx/Scene.jsx: o site É isto).

const GROUND_Y = -8.6 // nível do chão do santuário (Sanctuary.jsx usa y=-9.6 pro plano, personagem fica um pouco acima)
const SPEED = 6.2
const TURN_SPEED = 3.2
// Portal fica no fim do percurso narrativo (zona "contato", z=-186) — um pouco além
// dela, numa pequena antecâmara final, pra dar espaço pro arco físico (Portal.jsx)
const PORTAL_Z = -(TOTAL_DEPTH - 6)

export default function ExploreController({ joystickRef, posRef, onEnterPortal }) {
  const { camera } = useThree()
  const avatarGroup = useRef()
  const pos = useRef(new THREE.Vector3(0, GROUND_Y, 6))
  // heading é o ângulo de "pra onde o personagem anda/olha": com a fórmula de
  // movimento abaixo (x += sin(h), z += cos(h)), heading=Math.PI move em -Z — ou
  // seja, pra dentro do santuário, que se estende em profundidade negativa. A câmera
  // fica em pos - (sin(h), cos(h))*dist, do lado oposto de pra onde o personagem
  // olha: com heading=Math.PI isso dá pos.z + dist, Z MAIOR que o personagem —
  // portanto atrás dele (mais perto da entrada/+Z).
  const heading = useRef(Math.PI)
  const camCurrent = useRef(new THREE.Vector3(0, GROUND_Y + 3.4, 11.2))
  const keys = useRef({ forward: false, back: false, left: false, right: false })
  const moveState = useRef({ moving: false })
  const portalTriggered = useRef(false)

  useEffect(() => {
    function down(e) {
      if (['KeyW', 'ArrowUp'].includes(e.code)) keys.current.forward = true
      if (['KeyS', 'ArrowDown'].includes(e.code)) keys.current.back = true
      if (['KeyA', 'ArrowLeft'].includes(e.code)) keys.current.left = true
      if (['KeyD', 'ArrowRight'].includes(e.code)) keys.current.right = true
    }
    function up(e) {
      if (['KeyW', 'ArrowUp'].includes(e.code)) keys.current.forward = false
      if (['KeyS', 'ArrowDown'].includes(e.code)) keys.current.back = false
      if (['KeyA', 'ArrowLeft'].includes(e.code)) keys.current.left = false
      if (['KeyD', 'ArrowRight'].includes(e.code)) keys.current.right = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    // combina teclado + joystick virtual (joystickRef.current = {x, y} em -1..1, ou null)
    const stick = joystickRef.current
    let moveX = 0
    let moveZ = 0
    if (keys.current.forward) moveZ -= 1
    if (keys.current.back) moveZ += 1
    if (keys.current.left) moveX -= 1
    if (keys.current.right) moveX += 1
    if (stick && (stick.x !== 0 || stick.y !== 0)) {
      moveX = stick.x
      moveZ = stick.y
    }

    const moving = moveX !== 0 || moveZ !== 0
    moveState.current.moving = moving

    if (moving) {
      const targetHeading = Math.atan2(moveX, moveZ)
      // interpola o ângulo pelo caminho mais curto
      let diff = targetHeading - heading.current
      diff = Math.atan2(Math.sin(diff), Math.cos(diff))
      heading.current += diff * Math.min(1, TURN_SPEED * dt)

      const len = Math.min(1, Math.hypot(moveX, moveZ))
      pos.current.x += Math.sin(heading.current) * SPEED * dt * len
      pos.current.z += Math.cos(heading.current) * SPEED * dt * len

      // limites simples do santuário — cobre toda a extensão narrativa (TOTAL_DEPTH),
      // não só o trecho inicial: antes ia só até z=-60, mas as zonas "sobre"/"contato"
      // e o portal final ficam bem além disso (até z=-186 / -194)
      pos.current.x = THREE.MathUtils.clamp(pos.current.x, -13, 13)
      pos.current.z = THREE.MathUtils.clamp(pos.current.z, PORTAL_Z - 2, 10)
    }

    if (avatarGroup.current) {
      avatarGroup.current.position.copy(pos.current)
      avatarGroup.current.rotation.y = heading.current
    }

    // câmera em 3ª pessoa: atrás e acima, seguindo com suavização
    const camTargetX = pos.current.x - Math.sin(heading.current) * 5.2
    const camTargetZ = pos.current.z - Math.cos(heading.current) * 5.2
    const camTargetY = pos.current.y + 3.4
    camCurrent.current.x += (camTargetX - camCurrent.current.x) * 0.08
    camCurrent.current.y += (camTargetY - camCurrent.current.y) * 0.08
    camCurrent.current.z += (camTargetZ - camCurrent.current.z) * 0.08
    camera.position.copy(camCurrent.current)
    camera.lookAt(pos.current.x, pos.current.y + 1.2, pos.current.z)

    // expõe a posição atual pro HUD (Overlay) decidir qual painel de texto mostrar,
    // sem precisar de re-render do React a cada frame
    if (posRef) {
      posRef.current.x = pos.current.x
      posRef.current.z = pos.current.z
    }

    // atravessar o portal no fim do percurso navega pra trabalhos.html
    if (!portalTriggered.current && pos.current.z <= PORTAL_Z) {
      portalTriggered.current = true
      onEnterPortal?.()
    }
  })

  return (
    <group ref={avatarGroup}>
      <Avatar moveState={moveState} />
    </group>
  )
}

export { PORTAL_Z }
