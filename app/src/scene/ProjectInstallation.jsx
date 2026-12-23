import { useRef, useState } from 'react'
import { Text, Billboard } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

const ACCENTS = {
  entregue: '#5FA86B',
  produto: '#D4291C',
  experimento: '#C9A227',
}

// ProjectInstallation: um projeto como instalação própria — uma plataforma suspensa com
// placa de identidade (número + nome + categoria), não um card. Reage sutilmente ao hover
// (a plataforma se inclina de leve, luz acende) e abre o link real em nova aba ao clicar.
export default function ProjectInstallation({ project, position, rotationY = 0 }) {
  const group = useRef()
  const [hovered, setHovered] = useState(false)
  const accent = ACCENTS[project.category] || '#D4291C'

  useFrame(() => {
    if (!group.current) return
    const targetTilt = hovered ? 0.06 : 0
    group.current.rotation.x += (targetTilt - group.current.rotation.x) * 0.1
    const targetScale = hovered ? 1.04 : 1
    group.current.scale.x += (targetScale - group.current.scale.x) * 0.1
    group.current.scale.y += (targetScale - group.current.scale.y) * 0.1
    group.current.scale.z += (targetScale - group.current.scale.z) * 0.1
  })

  const handleClick = () => {
    if (project.href) window.open(project.href, '_blank', 'noopener')
  }

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <group
        ref={group}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto' }}
        onClick={handleClick}
      >
        {/* plataforma */}
        <mesh position={[0, -0.05, 0]} receiveShadow>
          <boxGeometry args={[5.2, 0.12, 3.2]} />
          <meshStandardMaterial color="#141210" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* borda de acento — a cor que identifica a categoria, não decorativa */}
        <mesh position={[0, -0.05, 1.58]}>
          <boxGeometry args={[5.2, 0.14, 0.04]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={hovered ? 1.4 : 0.6} />
        </mesh>

        <Billboard position={[0, 1.3, 0]}>
          <Text fontSize={0.14} color="#5C564C" anchorX="left" position={[-2.3, 0.72, 0]}>
            {project.num}
          </Text>
          {/* o gancho — o que o sistema resolve — é o elemento dominante, não o nome técnico */}
          <Text
            fontSize={0.34}
            color={hovered ? accent : '#EDEAE3'}
            anchorX="left"
            maxWidth={4.4}
            lineHeight={1.08}
            position={[-2.3, 0.36, 0]}
            fontWeight="bold"
          >
            {project.hook || project.name}
          </Text>
          <Text fontSize={0.14} color="#9C968A" anchorX="left" position={[-2.3, -0.26, 0]} maxWidth={4.4}>
            {project.name}
          </Text>
          <Text fontSize={0.12} color={accent} anchorX="left" position={[-2.3, -0.52, 0]}>
            {(project.status || '').toUpperCase()}{project.href ? '  ↗' : ''}
          </Text>
        </Billboard>

        <pointLight position={[0, 1.5, 1]} color={accent} intensity={hovered ? 3 : 1} distance={6} />
      </group>
    </group>
  )
}
