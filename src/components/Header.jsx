import { useState, useEffect, useRef } from 'react'
import * as THREE from 'three'

const ThreeJsBackground = () => {
  const mountRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const particlesRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    mountRef.current.appendChild(renderer.domElement)

    sceneRef.current = scene
    rendererRef.current = renderer

    // Create floating geometric particles
    const particleCount = 50
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    // Green theme colors
    const color1 = new THREE.Color(0x22c55e) // green-500
    const color2 = new THREE.Color(0x10b981) // emerald-500
    const color3 = new THREE.Color(0x06b6d4) // cyan-500

    for (let i = 0; i < particleCount; i++) {
      // Random positions
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10

      // Random colors from our green theme
      const colorChoice = Math.floor(Math.random() * 3)
      const selectedColor = colorChoice === 0 ? color1 : colorChoice === 1 ? color2 : color3
      
      colors[i * 3] = selectedColor.r
      colors[i * 3 + 1] = selectedColor.g
      colors[i * 3 + 2] = selectedColor.b

      // Random sizes
      sizes[i] = Math.random() * 0.1 + 0.05
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    // Particle material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        uniform float time;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          
          // Add floating animation
          mvPosition.y += sin(time + position.x * 0.5) * 0.3;
          mvPosition.x += cos(time + position.y * 0.5) * 0.2;
          
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          float dist = distance(gl_PointCoord, vec2(0.5));
          if (dist > 0.5) discard;
          
          float alpha = 1.0 - (dist * 2.0);
          alpha = smoothstep(0.0, 1.0, alpha);
          
          gl_FragColor = vec4(vColor, alpha * 0.8);
        }
      `,
      transparent: true,
      vertexColors: true
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)
    particlesRef.current = particles

    camera.position.z = 5

    // Animation loop
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      
      if (material.uniforms.time) {
        material.uniforms.time.value += 0.01
      }
      
      if (particles) {
        particles.rotation.y += 0.001
        particles.rotation.x += 0.0005
      }
      
      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
      window.removeEventListener('resize', handleResize)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 overflow-hidden"  />
}

const AnimatedLogo = ({ className }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center transition-all duration-300 transform ${
        isHovered ? 'scale-110 rotate-3 shadow-lg shadow-green-500/30' : ''
      }`}>
        <span className="text-green-600 font-bold text-lg transition-transform duration-300">T</span>
      </div>
      {/* Animated ring effect */}
      <div className={`absolute inset-0 rounded-lg border-2 border-green-400 transition-all duration-300 ${
        isHovered ? 'scale-125 opacity-100' : 'scale-100 opacity-0'
      }`} style={{ animation: isHovered ? 'pulse 2s infinite' : 'none' }} />
    </div>
  )
}

const AnimatedButton = ({ children, className, variant = 'primary', ...props }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  const baseClasses = "px-6 py-2 rounded-full transition-all duration-300 transform font-medium relative overflow-hidden"
  const variants = {
    primary: `bg-green-600 text-green-500 hover:bg-green-700 hover:shadow-lg hover:shadow-green-500/25 ${isHovered ? 'scale-105' : ''}`,
    ghost: `text-gray-700 hover:text-green-600 hover:bg-green-50 ${isHovered ? 'scale-105' : ''}`
  }
  
  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {/* Ripple effect background */}
      <div className={`absolute inset-0 bg-white/20 rounded-full transition-transform duration-300 ${
        isHovered ? 'scale-100' : 'scale-0'
      }`} />
      <span className="relative z-10">{children}</span>
    </button>
  )
}

const NavLink = ({ href, children, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <a 
      href={href} 
      className={`relative text-gray-700 hover:text-green-600 transition-colors font-medium ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {/* Animated underline */}
      <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-300 ${
        isHovered ? 'w-full' : 'w-0'
      }`} />
    </a>
  )
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
        
        .glass-morphism {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
      
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'glass-morphism shadow-xl shadow-green-500/10' 
          : 'bg-white/90 backdrop-blur-sm shadow-lg'
      }`}>
        {/* Three.js Background */}
        <ThreeJsBackground />
        
        <div className="container   mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Animated Logo */}
            <div className="flex items-center space-x-3 float-animation">
              <AnimatedLogo />
              <span className="text-2xl font-bold bg-gradient-to-r text-green-800 from-green-500 to-emerald-600 bg-clip-text ">
                TeachToTech
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#about">About</NavLink>
              <NavLink href="#services">Services</NavLink>
              <NavLink href="#trainers">Trainers</NavLink>
              <NavLink href="#contact">Contact</NavLink>
              <AnimatedButton>
                Get Started
              </AnimatedButton>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700 hover:text-green-600 transition-colors p-2 rounded-lg hover:bg-green-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="relative w-6 h-6">
                <div className={`absolute h-0.5 w-6 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 top-3' : 'top-1'
                }`} />
                <div className={`absolute h-0.5 w-6 bg-current transition-all duration-300 top-3 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`} />
                <div className={`absolute h-0.5 w-6 bg-current transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 top-3' : 'top-5'
                }`} />
              </div>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <nav className="mt-4 pb-4">
              <div className="flex flex-col space-y-4">
                <NavLink href="#home" className="py-2">Home</NavLink>
                <NavLink href="#about" className="py-2">About</NavLink>
                <NavLink href="#services" className="py-2">Services</NavLink>
                <NavLink href="#trainers" className="py-2">Trainers</NavLink>
                <NavLink href="#contact" className="py-2">Contact</NavLink>
                <AnimatedButton className="w-fit">
                  Get Started
                </AnimatedButton>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header