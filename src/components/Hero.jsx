import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const ParticleBackground = () => {
  const mountRef = useRef(null)
  const frameRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    mountRef.current.appendChild(renderer.domElement)

    // Create floating particles
    const particleCount = 150
    const particles = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      
      // Green theme colors - various shades of green and white
      const colorChoice = Math.random()
      if (colorChoice < 0.4) {
        colors[i * 3] = 0.0     // R - bright green
        colors[i * 3 + 1] = 1.0 // G
        colors[i * 3 + 2] = 0.3 // B
      } else if (colorChoice < 0.7) {
        colors[i * 3] = 0.2     // R - emerald green
        colors[i * 3 + 1] = 0.8 // G
        colors[i * 3 + 2] = 0.4 // B
      } else {
        colors[i * 3] = 1.0     // R - white
        colors[i * 3 + 1] = 1.0 // G
        colors[i * 3 + 2] = 1.0 // B
      }
      
      sizes[i] = Math.random() * 3 + 1
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    particles.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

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
          gl_PointSize = size * (300.0 / -mvPosition.z) * (0.5 + 0.5 * sin(time + position.x));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
          gl_FragColor = vec4(vColor, alpha * 0.8);
        }
      `,
      transparent: true,
      vertexColors: true,
      blending: THREE.AdditiveBlending
    })

    const particleSystem = new THREE.Points(particles, material)
    scene.add(particleSystem)

    camera.position.z = 15

    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      
      const time = Date.now() * 0.001
      material.uniforms.time.value = time
      
      // Particle movement
      const positions = particleSystem.geometry.attributes.position.array
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3
        positions[i3 + 1] += Math.sin(time + positions[i3]) * 0.01
        positions[i3] += Math.cos(time + positions[i3 + 1]) * 0.005
      }
      particleSystem.geometry.attributes.position.needsUpdate = true
      
      // Mouse interaction
      particleSystem.rotation.x += (mouseRef.current.y * 0.1 - particleSystem.rotation.x) * 0.05
      particleSystem.rotation.y += (mouseRef.current.x * 0.1 - particleSystem.rotation.y) * 0.05
      
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 opacity-40" />
}

const FloatingElement = ({ children, delay = 0, className = "" }) => {
  return (
    <div 
      className={`animate-bounce ${className}`}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: '3s',
        animationIterationCount: 'infinite'
      }}
    >
      {children}
    </div>
  )
}

const TypewriterText = ({ text, speed = 100 }) => {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, text, speed])

  return (
    <span className="inline-block">
      {displayText}
      <span className="animate-pulse text-green-400">|</span>
    </span>
  )
}

const AnimatedText = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div 
      className={`transform transition-all duration-1000 ${
        isVisible 
          ? 'translate-y-0 opacity-100 scale-100' 
          : 'translate-y-8 opacity-0 scale-95'
      }`}
    >
      {children}
    </div>
  )
}

const CounterAnimation = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [end, duration])

  return <span className="animate-pulse">{count}{suffix}</span>
}

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const heroRef = useRef(null)

  const testimonials = [
    { text: "Revolutionary approach to industry-academia collaboration!", author: "Dr. Sarah Johnson", role: "Dean, MIT" },
    { text: "Our students are 3x more job-ready after these sessions.", author: "Prof. Raj Kumar", role: "IIT Delhi" },
    { text: "The practical skills gap is finally being addressed!", author: "Dr. Emily Chen", role: "Stanford University" }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section 
      ref={heroRef}
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-green-900 relative overflow-hidden"
    >
      <ParticleBackground />
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-green-500/5 animate-pulse"></div>
      
      {/* Geometric shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 border-4 border-green-400/40 rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 border-4 border-emerald-400/40 rotate-12 animate-bounce"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-green-400 rounded-full animate-ping opacity-20"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen">
          
          {/* Left Column - Main Content */}
          <div className={`space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'}`}>
            
            {/* Badge with pulse animation */}
            <AnimatedText delay={200}>
              <div className="inline-flex items-center bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg animate-pulse border-2 border-green-400">
                <span className="animate-bounce mr-2">🚀</span>
                Next-Gen Learning Platform
              </div>
            </AnimatedText>
            
            {/* Main heading with solid colors and animations */}
            <div className="space-y-4">
              <AnimatedText delay={400}>
                <h1 className="text-5xl lg:text-7xl font-black leading-none">
                  <span className="block text-white mb-2 drop-shadow-lg animate-fadeInUp">
                    Transform Your
                  </span>
                </h1>
              </AnimatedText>
              
              <AnimatedText delay={600}>
                <h1 className="text-5xl lg:text-7xl font-black leading-none">
                  <span className="block text-green-400 animate-pulse drop-shadow-lg">
                    <TypewriterText text="Students Into" speed={150} />
                  </span>
                </h1>
              </AnimatedText>
              
              <AnimatedText delay={800}>
                <h1 className="text-5xl lg:text-7xl font-black leading-none">
                  <span className="block text-white drop-shadow-lg transform hover:scale-105 transition-transform duration-300">
                    Industry Experts
                  </span>
                </h1>
              </AnimatedText>
            </div>
            
            {/* Animated description */}
            <AnimatedText delay={1000}>
              <p className="text-xl text-gray-100 leading-relaxed max-w-lg drop-shadow-md">
                Bridge the gap between theoretical knowledge and practical skills with 
                <span className="font-bold text-green-400 animate-pulse"> real industry professionals</span> who bring 
                <span className="font-bold text-white animate-pulse"> hands-on experience</span> directly to your classroom.
              </p>
            </AnimatedText>
            
            {/* CTA Buttons with hover animations */}
            <AnimatedText delay={1200}>
              <div className="flex flex-col sm:flex-row gap-6">
                <button className="group bg-gradient-to-r from-green-600 to-emerald-600 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-green-500/50 border-2 border-green-400">
                  <span className="flex items-center">
                    <span className="animate-pulse">Start Your Journey</span>
                    <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                  </span>
                </button>
                <button className="group border-2 border-white text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
                  <span className="flex items-center">
                    <span className="animate-pulse">Watch Demo</span>
                    <span className="ml-2 group-hover:animate-spin">▶</span>
                  </span>
                </button>
              </div>
            </AnimatedText>

            {/* Live stats ticker */}
            <AnimatedText delay={1400}>
              <div className="flex items-center space-x-8 pt-8">
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-black text-green-400 drop-shadow-lg">
                    <CounterAnimation end={500} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-200 font-medium">Expert Trainers</div>
                </div>
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-black text-white drop-shadow-lg">
                    <CounterAnimation end={1000} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-200 font-medium">Colleges</div>
                </div>
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="text-3xl font-black text-green-400 drop-shadow-lg">
                    <CounterAnimation end={50000} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-200 font-medium">Students</div>
                </div>
              </div>
            </AnimatedText>
          </div>

          {/* Right Column - Interactive Visual */}
          <div className={`relative space-y-8 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'}`}>
            
            {/* Main hero card with glassmorphism */}
            <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-green-400/30 shadow-2xl hover:shadow-green-400/20 transition-all duration-500">
              
              {/* Floating testimonial */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-4 text-white text-sm max-w-xs shadow-lg transform transition-all duration-500 hover:scale-105 border-2 border-green-400">
                <div className="mb-2 font-medium animate-fadeInUp">"{testimonials[currentTestimonial].text}"</div>
                <div className="text-xs opacity-90">
                  - {testimonials[currentTestimonial].author}, {testimonials[currentTestimonial].role}
                </div>
                <div className="absolute -bottom-2 left-6 w-0 h-0 border-l-4 border-r-4 border-t-8 border-transparent border-t-emerald-600"></div>
              </div>

              {/* Hero image with overlay effects */}
              <div className="relative rounded-2xl overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Interactive learning session"
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-green-500/20"></div>
                
                {/* Floating live indicator */}
                <div className="absolute top-4 left-4 flex items-center bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-ping"></div>
                  LIVE SESSION
                </div>
                
                {/* Interactive elements */}
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-green-400/30 transition-colors animate-pulse">
                    <span className="text-xs">❤️</span>
                  </div>
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-green-400/30 transition-colors animate-pulse">
                    <span className="text-xs">💬</span>
                  </div>
                </div>
              </div>

              {/* Interactive progress bar */}
              <div className="mt-6">
                <div className="flex justify-between text-sm text-gray-200 mb-2 font-medium">
                  <span className="animate-pulse">Session Progress</span>
                  <span className="text-green-400 font-bold">78%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full animate-pulse shadow-lg" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>

            {/* Floating elements with physics */}
            <FloatingElement delay={0} className="absolute -top-8 -right-8 w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-2xl shadow-lg">
              🔬
            </FloatingElement>
            
            <FloatingElement delay={1} className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full flex items-center justify-center text-xl shadow-lg">
              💡
            </FloatingElement>
            
            <FloatingElement delay={0.5} className="absolute top-1/2 -right-10 w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center text-lg shadow-lg">
              ⚡
            </FloatingElement>
          </div>
        </div>

        {/* Trust indicators with animation */}
        <div className={`mt-20 text-center transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <p className="text-gray-200 text-sm mb-8 font-medium animate-pulse">Trusted by 1000+ Educational Institutions Worldwide</p>
          <div className="flex justify-center items-center space-x-12 opacity-80">
            {['IIT Delhi', 'Stanford', 'MIT', 'Oxford', 'Harvard'].map((name, index) => (
              <div 
                key={name}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-lg text-white font-bold text-sm hover:bg-green-400/20 transition-all duration-300 transform hover:scale-105 border border-green-400/20 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-green-400/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </section>
  )
}

export default Hero