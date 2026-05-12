import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const TrainerThreeJsBackground = () => {
  const mountRef = useRef(null)
  const frameRef = useRef(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    mountRef.current.appendChild(renderer.domElement)

    // Create network-like connections
    const points = []
    for (let i = 0; i < 12; i++) {
      points.push(new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10
      ))
    }

    // Create lines between points
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const distance = points[i].distanceTo(points[j])
        if (distance < 8) {
          const geometry = new THREE.BufferGeometry().setFromPoints([points[i], points[j]])
          const material = new THREE.LineBasicMaterial({ 
            color: 0x22c55e, 
            transparent: true, 
            opacity: 0.2 
          })
          const line = new THREE.Line(geometry, material)
          scene.add(line)
        }
      }
    }

    // Add floating nodes
    points.forEach((point, index) => {
      const geometry = new THREE.SphereGeometry(0.1, 8, 8)
      const material = new THREE.MeshBasicMaterial({ 
        color: index % 2 === 0 ? 0x10b981 : 0x22c55e,
        transparent: true,
        opacity: 0.6
      })
      const sphere = new THREE.Mesh(geometry, material)
      sphere.position.copy(point)
      sphere.userData = { 
        originalY: point.y,
        speed: Math.random() * 0.002 + 0.001 
      }
      scene.add(sphere)
    })

    camera.position.z = 12

    const animate = (time) => {
      frameRef.current = requestAnimationFrame(animate)
      
      scene.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.userData.originalY !== undefined) {
          child.position.y = child.userData.originalY + 
            Math.sin(time * child.userData.speed) * 0.5
        }
      })
      
      renderer.render(scene, camera)
    }
    animate(0)

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', handleResize)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 opacity-10" />
}

const TrainerCard = ({ trainer, index }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150)
        }
      },
      { threshold: 0.2 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [index])

  const getCompanyColor = (company) => {
    const colorMap = {
      'Google': 'bg-blue-500',
      'Microsoft': 'bg-green-600',
      'Apple': 'bg-gray-800',
      'TechVentures': 'bg-emerald-500',
      'Amazon': 'bg-orange-500',
      'Meta': 'bg-blue-600'
    }
    return colorMap[company] || 'bg-green-600'
  }

  return (
    <div 
      ref={cardRef}
      className={`relative bg-white rounded-2xl p-6 shadow-lg border border-green-100 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${isHovered ? 'shadow-xl shadow-green-500/10 -translate-y-2' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Profile Section */}
      <div className="flex items-start space-x-4 mb-6">
        <div className="relative flex-shrink-0">
          <img 
            src={trainer.image}
            alt={trainer.name}
            className={`w-20 h-20 rounded-2xl object-cover transition-transform duration-300 ${
              isHovered ? 'scale-110' : ''
            }`}
          />
          <div className={`absolute -bottom-2 -right-2 ${getCompanyColor(trainer.company)} text-white px-2 py-1 rounded-lg text-xs font-medium`}>
            {trainer.experience}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            {trainer.name}
          </h3>
          <p className="text-green-600 font-semibold text-sm mb-1">
            {trainer.role}
          </p>
          <p className="text-gray-600 text-sm font-medium">
            {trainer.company}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {trainer.description}
      </p>

      {/* Expertise Tags */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Specializes in:</h4>
        <div className="flex flex-wrap gap-2">
          {trainer.expertise.map((skill, skillIndex) => (
            <span 
              key={skillIndex}
              className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium border border-green-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors duration-300">
        Book Session
      </button>
    </div>
  )
}

const Trainers = () => {
  const trainers = [
    {
      name: "Sarah Chen",
      role: "Senior Software Architect",
      company: "Google",
      experience: "15+ yrs",
      expertise: ["Cloud Architecture", "Microservices", "DevOps"],
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
      description: "Former Google engineer specializing in scalable systems and cloud infrastructure. Led teams building services for millions of users."
    },
    {
      name: "Marcus Rodriguez",
      role: "Data Science Director",
      company: "Microsoft",
      experience: "12+ yrs",
      expertise: ["Machine Learning", "AI", "Big Data"],
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg",
      description: "Leading data scientist with expertise in AI/ML and business intelligence. Published researcher with 50+ papers."
    },
    {
      name: "Emily Johnson",
      role: "UX Design Lead",
      company: "Apple",
      experience: "10+ yrs",
      expertise: ["Product Design", "User Research", "Design Systems"],
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg",
      description: "Award-winning designer who has shaped user experiences for millions of users across mobile and web platforms."
    },
    {
      name: "David Kim",
      role: "Startup Founder & CEO",
      company: "TechVentures",
      experience: "18+ yrs",
      expertise: ["Entrepreneurship", "Venture Capital", "Strategy"],
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
      description: "Serial entrepreneur with 3 successful exits valued at $500M+. Active investor and mentor to 100+ startups."
    },
    {
      name: "Rachel Thompson",
      role: "VP of Engineering",
      company: "Amazon",
      experience: "14+ yrs",
      expertise: ["System Design", "Team Leadership", "Agile"],
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg",
      description: "Engineering leader who has built and scaled teams at major tech companies. Expert in distributed systems."
    },
    {
      name: "Alex Patel",
      role: "Digital Marketing Director",
      company: "Meta",
      experience: "11+ yrs",
      expertise: ["Growth Marketing", "Analytics", "Brand Strategy"],
      image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg",
      description: "Marketing expert who has driven growth for billion-user platforms. Specialist in data-driven marketing strategies."
    }
  ]

  return (
    <section id="trainers" className="py-20 bg-gradient-to-b from-green-50/30 to-white relative overflow-hidden">
      <TrainerThreeJsBackground />
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            👥 Our Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Learn from Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our trainers aren't just teachers—they're active professionals working at the companies 
            your students dream of joining.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {trainers.map((trainer, index) => (
            <TrainerCard 
              key={index} 
              trainer={trainer} 
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Want to become a trainer?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We're always looking for exceptional professionals who want to share their expertise 
              and shape the next generation of talent.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                Apply to Teach
              </button>
              <button className="border border-green-600 text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
                Learn More
              </button>
            </div>
            
            <div className="mt-6 text-sm text-gray-500">
              <span className="inline-flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Competitive compensation</span>
              </span>
              <span className="mx-4">•</span>
              <span className="inline-flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Flexible schedule</span>
              </span>
              <span className="mx-4">•</span>
              <span className="inline-flex items-center space-x-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Impact thousands of students</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Trainers