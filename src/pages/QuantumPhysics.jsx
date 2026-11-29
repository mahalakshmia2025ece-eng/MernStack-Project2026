
import React, { useState } from 'react'
import './QuantumPhysics.css'

const topics = [
  {
    id: 1,
    title: 'Wave-Particle Duality',
    category: 'Fundamentals',
    symbol: '〰️',
    formula: 'λ = h / p',
    description:
      'Wave-particle duality explains that tiny objects such as electrons and photons can show both wave-like and particle-like behaviour.',
    explanation:
      'In classical physics, waves and particles are considered different things. Quantum physics shows that microscopic objects can behave like waves in some experiments and like particles in others.',
    example:
      'In the double-slit experiment, individual electrons create an interference pattern when many electrons are detected.',
    applications: ['Electron microscopes', 'Photon detection', 'Quantum experiments']
  },
  {
    id: 2,
    title: 'Quantum Superposition',
    category: 'Fundamentals',
    symbol: '⚛️',
    formula: '|ψ⟩ = α|0⟩ + β|1⟩',
    description:
      'Superposition means a quantum system can exist in a combination of possible states until it is measured.',
    explanation:
      'A quantum particle can be described by a combination of different possible states. Measurement produces a definite result, with probabilities determined by its quantum state.',
    example:
      'A qubit can be prepared in a superposition of the states 0 and 1.',
    applications: ['Quantum computing', 'Quantum sensors', 'Quantum simulations']
  },
  {
    id: 3,
    title: 'Quantum Entanglement',
    category: 'Fundamentals',
    symbol: '🔗',
    formula: '|ψ⟩ = (|00⟩ + |11⟩) / √2',
    description:
      'Entanglement is a quantum connection between particles whose measurement results are correlated.',
    explanation:
      'Two entangled particles share a joint quantum state. Measuring one gives information about the other, even when they are far apart. This does not allow faster-than-light communication.',
    example:
      'Two entangled photons can show strongly correlated measurement results.',
    applications: ['Quantum communication', 'Quantum cryptography', 'Quantum networks']
  },
  {
    id: 4,
    title: 'Uncertainty Principle',
    category: 'Fundamentals',
    symbol: '📐',
    formula: 'Δx Δp ≥ ℏ / 2',
    description:
      'The Heisenberg Uncertainty Principle places a fundamental limit on how precisely certain pairs of quantum properties can be known together.',
    explanation:
      'Position and momentum are one such pair. The more precisely a particle has a defined position, the less precisely its momentum can be defined, and vice versa.',
    example:
      'An electron cannot have both an exactly defined position and an exactly defined momentum at the same time.',
    applications: ['Atomic physics', 'Quantum mechanics', 'Electron behaviour']
  },
  {
    id: 5,
    title: 'Quantum Tunnelling',
    category: 'Advanced Concepts',
    symbol: '🌀',
    formula: 'T ≠ 0',
    description:
      'Quantum tunnelling allows a particle to pass through an energy barrier that it could not cross according to classical physics.',
    explanation:
      'Particles are described by wavefunctions. When a particle encounters a barrier, its wavefunction can extend through it, giving a non-zero probability of finding the particle on the other side.',
    example:
      'Some electrons can tunnel through very thin insulating barriers.',
    applications: ['Tunnel diodes', 'Scanning tunnelling microscopes', 'Nuclear fusion']
  },
  {
    id: 6,
    title: "Schrödinger's Cat",
    category: 'Thought Experiments',
    symbol: '🐈',
    formula: '|ψ⟩ = α|alive⟩ + β|dead⟩',
    description:
      "Schrödinger's Cat is a thought experiment used to discuss superposition and the measurement problem.",
    explanation:
      'A hypothetical cat is placed in a sealed box with a quantum-triggered mechanism. The experiment asks how quantum superposition relates to the everyday world. It is not a real experiment involving an actual cat.',
    example:
      'The thought experiment illustrates the difficulty of applying quantum descriptions to large everyday objects.',
    applications: ['Quantum interpretation', 'Measurement theory', 'Quantum education']
  },
  {
    id: 7,
    title: 'Quantum Computing',
    category: 'Technology',
    symbol: '💻',
    formula: 'Qubit = α|0⟩ + β|1⟩',
    description:
      'Quantum computing uses quantum states, superposition and entanglement to process information in new ways.',
    explanation:
      'Classical computers use bits represented as 0 or 1. Quantum computers use qubits, which can be prepared in superpositions of 0 and 1. Quantum algorithms can provide advantages for certain specific problems.',
    example:
      'Quantum algorithms are being researched for factoring, quantum simulations and optimization-related problems.',
    applications: ['Scientific simulation', 'Cryptography research', 'Materials science']
  },
  {
    id: 8,
    title: 'Quantum Interference',
    category: 'Advanced Concepts',
    symbol: '🌊',
    formula: 'P = |ψ|²',
    description:
      'Quantum interference happens when probability amplitudes combine, creating patterns of increased or decreased probability.',
    explanation:
      'Quantum states can combine constructively or destructively. This is one reason quantum experiments can produce patterns that classical particle models cannot explain.',
    example:
      'The interference pattern in the double-slit experiment is a famous example.',
    applications: ['Quantum optics', 'Interferometers', 'Quantum sensors']
  }
]

const categories = [
  'All',
  'Fundamentals',
  'Advanced Concepts',
  'Thought Experiments',
  'Technology'
]

const QuantumPhysics = () => {
  const [selectedTopic, setSelectedTopic] = useState(topics[0])
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filteredTopics = topics.filter(topic => {
    const matchesCategory =
      activeCategory === 'All' ||
      topic.category === activeCategory

    const matchesSearch =
      `${topic.title} ${topic.description} ${topic.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim())

    return matchesCategory && matchesSearch
  })

  const selectTopic = (topic) => {
    setSelectedTopic(topic)
  }

  return (
    <div className="quantum-page">

      
      <section className="quantum-hero">
        <p className="quantum-eyebrow">COSMOVERSE PHYSICS LAB</p>

        <h1>
          Explore the World of <span>Quantum Physics</span>
        </h1>

        <p>
          Discover the strange and fascinating rules that govern
          atoms, electrons, photons and the microscopic universe.
        </p>

        <div className="quantum-hero-tags">
          <span>⚛️ Quantum Mechanics</span>
          <span>🌊 Wave Functions</span>
          <span>🔬 Scientific Discoveries</span>
        </div>
      </section>

      
      <section className="quantum-intro">
        <div>
          <p className="quantum-label">01 / INTRODUCTION</p>
          <h2>What is Quantum Physics?</h2>
          <p>
            Quantum physics is the branch of physics that studies
            how matter and energy behave at extremely small scales,
            such as atoms, electrons and photons.
          </p>
          <p>
            It helps scientists understand atomic structure,
            chemical bonding, light, semiconductors and many
            technologies used in everyday life.
          </p>
        </div>

        <div className="quantum-intro-card">
          <span>⚛️</span>
          <h3>The Quantum World</h3>
          <p>
            At microscopic scales, nature follows rules that are
            very different from our everyday experiences.
          </p>
        </div>
      </section>

      
      <section className="quantum-topics-section">

        <div className="quantum-heading">
          <div>
            <p className="quantum-label">02 / LEARNING CENTER</p>
            <h2>Quantum Concepts</h2>
            <p>Select a concept to explore its explanation and applications.</p>
          </div>
        </div>

        <div className="quantum-search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search quantum concepts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="quantum-categories">
          {categories.map(category => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? 'quantum-filter active'
                  : 'quantum-filter'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="quantum-topic-grid">
          {filteredTopics.map(topic => (
            <button
              key={topic.id}
              className={
                selectedTopic.id === topic.id
                  ? 'quantum-topic-card selected'
                  : 'quantum-topic-card'
              }
              onClick={() => selectTopic(topic)}
            >
              <span className="quantum-topic-symbol">
                {topic.symbol}
              </span>

              <span className="quantum-topic-category">
                {topic.category}
              </span>

              <h3>{topic.title}</h3>

              <p>{topic.description}</p>

              <span className="quantum-learn">
                Learn More →
              </span>
            </button>
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="quantum-empty">
            <span>🔭</span>
            <h3>No Concepts Found</h3>
            <p>Try another search keyword or category.</p>
          </div>
        )}

      </section>

      
      <section className="quantum-detail-section">

        <p className="quantum-label">03 / CONCEPT EXPLORER</p>
        <h2>{selectedTopic.title}</h2>

        <div className="quantum-detail-card">

          <div className="quantum-detail-top">
            <span>{selectedTopic.symbol}</span>
            <div>
              <p>{selectedTopic.category}</p>
              <h3>{selectedTopic.title}</h3>
            </div>
          </div>

          <div className="quantum-detail-content">
            <h4>Overview</h4>
            <p>{selectedTopic.description}</p>

            <h4>How does it work?</h4>
            <p>{selectedTopic.explanation}</p>

            <h4>Mathematical Expression</h4>
            <div className="quantum-formula">
              {selectedTopic.formula}
            </div>

            <h4>Real-world Example</h4>
            <p>{selectedTopic.example}</p>

            <h4>Applications</h4>
            <div className="quantum-applications">
              {selectedTopic.applications.map((application, index) => (
                <span key={index}>✦ {application}</span>
              ))}
            </div>
          </div>

        </div>
      </section>

      
      <section className="quantum-experiment">
        <p className="quantum-label">04 / FAMOUS EXPERIMENT</p>
        <h2>The Double-Slit Experiment</h2>

        <p>
          The double-slit experiment demonstrates wave-like
          interference in quantum systems. When particles such as
          electrons are sent through two slits, an interference
          pattern can build up over time when no which-path
          information is obtained.
        </p>

        <div className="quantum-experiment-points">
          <div>
            <span>01</span>
            <h3>Particle Source</h3>
            <p>Electrons or photons are sent towards a barrier.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Two Slits</h3>
            <p>The particles pass through the experimental openings.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Detection Screen</h3>
            <p>Individual detections gradually form a pattern.</p>
          </div>
        </div>
      </section>

      
      <section className="quantum-space">
        <div>
          <p className="quantum-label">05 / QUANTUM PHYSICS IN SPACE</p>
          <h2>How Does Quantum Physics Help Space Science?</h2>

          <p>
            Quantum physics is important for understanding stars,
            light, atoms and the behaviour of matter throughout
            the universe.
          </p>
        </div>

        <div className="quantum-space-grid">
          <div>
            <span>☀️</span>
            <h3>Stars</h3>
            <p>Quantum tunnelling helps explain nuclear fusion inside stars.</p>
          </div>

          <div>
            <span>🔭</span>
            <h3>Telescopes</h3>
            <p>Quantum principles help scientists detect individual photons.</p>
          </div>

          <div>
            <span>🛰️</span>
            <h3>Navigation</h3>
            <p>Quantum sensors are being researched for precision measurements.</p>
          </div>

          <div>
            <span>💻</span>
            <h3>Computing</h3>
            <p>Quantum computing may support future scientific simulations.</p>
          </div>
        </div>
      </section>

      <footer className="quantum-footer">
        The Universe is Quantum. Keep Exploring! ⚛️
      </footer>

    </div>
  )
}

export default QuantumPhysics
