
import React, { useMemo, useState } from "react";
import "./PhysicsLibrary.css";

const topics = [
  
  {
    id: 1,
    category: "Fundamental Physics",
    name: "Mechanics",
    icon: "⚙️",
    level: "Beginner",
    formula: "F = ma",
    formulaMeaning: "Force = mass × acceleration",
    why: "Mechanics helps us understand how objects move, why they move and how forces affect their motion.",
    working: "When a force acts on an object, it can change the object's speed, direction or shape. Newton's laws describe the relationship between force and motion.",
    physics: ["Newton's laws of motion", "Force and momentum", "Work, energy and power", "Circular motion and gravitation"],
    design: ["Study the forces acting on an object.", "Calculate motion, acceleration and energy.", "Choose suitable materials and structures.", "Test stability and performance."],
    examples: ["Car braking systems", "Satellite orbital motion", "Robotic arms", "Rocket movement"],
    applications: ["Automobiles", "Robotics", "Aerospace engineering", "Machine design"]
  },
  {
    id: 2,
    category: "Fundamental Physics",
    name: "Thermodynamics",
    icon: "🔥",
    level: "Intermediate",
    formula: "Q = mcΔT",
    formulaMeaning: "Heat energy = mass × specific heat capacity × temperature change (for no phase change)",
    why: "Thermodynamics explains how heat, temperature and energy behave in physical systems.",
    working: "Energy can move from one object to another as heat or work. Thermodynamic laws help engineers understand energy conversion and efficiency.",
    physics: ["Temperature and heat", "First law of thermodynamics", "Second law of thermodynamics", "Heat transfer"],
    design: ["Identify heat sources and heat losses.", "Choose suitable thermal materials.", "Estimate operating temperatures.", "Provide safe cooling and insulation."],
    examples: ["Rocket engine thermal protection", "Refrigerators", "Car engines", "Power stations"],
    applications: ["Energy systems", "Engine cooling", "Industrial processes", "Climate science"]
  },
  {
    id: 3,
    category: "Fundamental Physics",
    name: "Electromagnetism",
    icon: "⚡",
    level: "Intermediate",
    formula: "F = qE",
    formulaMeaning: "Electric force = charge × electric field",
    why: "Electromagnetism explains the relationship between electric charges, electric fields and magnetic fields.",
    working: "Electric charges create electric fields. Moving charges create magnetic effects. Changing magnetic fields can induce electric currents.",
    physics: ["Electric charge and fields", "Magnetic fields", "Electromagnetic induction", "Maxwell's equations"],
    design: ["Understand the electrical requirements.", "Choose conductors and insulating materials.", "Study magnetic field behaviour.", "Test electrical safety and efficiency."],
    examples: ["Electric motors", "Generators", "Satellite communication", "Magnetic sensors"],
    applications: ["Electronics", "Power generation", "Communication", "Medical imaging"]
  },
  {
    id: 4,
    category: "Fundamental Physics",
    name: "Waves & Optics",
    icon: "🌊",
    level: "Beginner",
    formula: "v = fλ",
    formulaMeaning: "Wave speed = frequency × wavelength",
    why: "Waves and optics help us understand how sound, light and electromagnetic signals travel.",
    working: "Waves transfer energy from one place to another. Light can reflect, refract, diffract and interfere.",
    physics: ["Wave motion", "Reflection and refraction", "Interference and diffraction", "Electromagnetic spectrum"],
    design: ["Choose a suitable wavelength or frequency.", "Understand how waves interact with materials.", "Control reflection and signal loss.", "Measure the resulting wave patterns."],
    examples: ["Space telescope mirrors", "Radio antennas", "Laser instruments", "Medical ultrasound"],
    applications: ["Astronomy", "Optical communication", "Imaging", "Radar and remote sensing"]
  },
  {
    id: 5,
    category: "Fundamental Physics",
    name: "Relativity",
    icon: "🌌",
    level: "Advanced",
    formula: "E = mc²",
    formulaMeaning: "Energy = mass × speed of light squared",
    why: "Relativity explains space, time, gravity and motion at very high speeds or in strong gravitational fields.",
    working: "Einstein's special relativity describes how space and time are related. General relativity describes gravity as the curvature of spacetime.",
    physics: ["Special relativity", "Time dilation", "Mass-energy equivalence", "General relativity"],
    design: ["Understand the reference frame.", "Consider the object's speed and gravity.", "Apply relativistic corrections when necessary.", "Compare theoretical predictions with observations."],
    examples: ["GPS satellite timing corrections", "Black holes", "Gravitational waves", "Particle accelerators"],
    applications: ["Astrophysics", "Satellite navigation", "Cosmology", "Particle physics"]
  },
  {
    id: 6,
    category: "Fundamental Physics",
    name: "Quantum Physics",
    icon: "⚛️",
    level: "Advanced",
    formula: "E = hf",
    formulaMeaning: "Photon energy = Planck's constant × frequency",
    why: "Quantum physics explains how matter and energy behave at atomic and subatomic scales.",
    working: "At very small scales, particles show quantum behaviour such as superposition, quantization and wave-particle duality.",
    physics: ["Wave-particle duality", "Quantum states", "Superposition", "Uncertainty principle"],
    design: ["Identify the quantum system being studied.", "Understand its allowed energy states.", "Use mathematical models to predict behaviour.", "Compare results with experiments."],
    examples: ["Semiconductors", "Lasers", "Quantum computers", "Atomic clocks"],
    applications: ["Computer chips", "Medical imaging", "Quantum technology", "Photonics"]
  },
  {
    id: 7,
    category: "Fundamental Physics",
    name: "Astrophysics",
    icon: "🪐",
    level: "Intermediate",
    formula: "F = G(m₁m₂)/r²",
    formulaMeaning: "Gravitational force between two masses",
    why: "Astrophysics applies physics to understand stars, planets, galaxies, black holes and the universe.",
    working: "Scientists study light, gravity, radiation and matter from space to understand how celestial objects form and evolve.",
    physics: ["Gravitation", "Stellar evolution", "Electromagnetic radiation", "Cosmology"],
    design: ["Choose an astronomical object or phenomenon.", "Collect observations using telescopes.", "Analyse light and other measurements.", "Compare observations with physical models."],
    examples: ["Black hole observations", "Star formation", "Exoplanet detection", "Galaxy evolution"],
    applications: ["Space research", "Astronomical imaging", "Cosmology", "Planetary science"]
  },
  {
    id: 8,
    category: "Fundamental Physics",
    name: "Nuclear Physics",
    icon: "☢️",
    level: "Advanced",
    formula: "E = Δmc²",
    formulaMeaning: "Energy released or absorbed from a mass difference",
    why: "Nuclear physics studies atomic nuclei, nuclear reactions and the energy associated with changes inside nuclei.",
    working: "Nuclei contain protons and neutrons. Nuclear reactions can change nuclear structure and release or absorb energy.",
    physics: ["Atomic nucleus", "Radioactive decay", "Nuclear fission", "Nuclear fusion"],
    design: ["Study nuclear properties and energy changes.", "Understand radiation and shielding concepts.", "Use appropriate measurement systems.", "Follow strict radiation safety standards."],
    examples: ["Nuclear power plants", "Fusion research", "Medical radiotherapy", "Radioisotope applications"],
    applications: ["Energy production", "Medical science", "Scientific research", "Nuclear astrophysics"]
  },

  {
    id: 9,
    category: "Applied Physics & Space Technology",
    name: "Rocket & Spaceflight Physics",
    icon: "🚀",
    level: "Intermediate",
    formula: "F = ṁvₑ",
    formulaMeaning: "Simplified thrust relation: mass flow rate × exhaust velocity (pressure effects are omitted)",
    why: "Rockets are needed to carry satellites, probes and astronauts beyond Earth's atmosphere.",
    working: "A rocket expels exhaust gases in one direction. Conservation of momentum produces thrust in the opposite direction. A rocket can accelerate even in the vacuum of space.",
    physics: ["Newton's third law", "Conservation of momentum", "Gravity and orbital mechanics", "Aerodynamics and drag"],
    design: ["Engineers consider payload, mass, structural loads and flight environment.", "Launch vehicles use stages to discard empty structures and reduce mass.", "Guidance and control systems keep the vehicle on its planned trajectory.", "Engineers test the vehicle and its subsystems before flight."],
    examples: ["ISRO PSLV", "ISRO LVM3", "SpaceX Falcon 9", "NASA Space Launch System"],
    applications: ["Satellite launches", "Planetary exploration", "Human spaceflight", "Space telescopes"]
  },
  {
    id: 10,
    category: "Applied Physics & Space Technology",
    name: "Rocket Engines",
    icon: "🔥",
    level: "Intermediate",
    formula: "F ≈ ṁvₑ",
    formulaMeaning: "Simplified thrust from expelled exhaust; actual thrust also includes nozzle pressure effects.",
    why: "A rocket engine generates the thrust required to accelerate a launch vehicle or spacecraft.",
    working: "A chemical rocket engine releases energy from propellants. Hot gas expands through a nozzle and leaves at high speed, producing thrust.",
    physics: ["Newton's laws", "Conservation of momentum", "Thermodynamics", "Fluid mechanics"],
    design: ["Study the engine's operating environment.", "Understand the functions of the injector, combustion chamber and nozzle.", "Consider cooling, materials, reliability and thermal stresses.", "Validate performance through controlled engineering tests."],
    examples: ["Liquid rocket engines", "Solid rocket motors", "Cryogenic upper-stage engines", "Electric spacecraft thrusters"],
    applications: ["Launch vehicles", "Spacecraft manoeuvres", "Deep-space probes", "Satellite station keeping"]
  },
  {
    id: 11,
    category: "Applied Physics & Space Technology",
    name: "Rocket Fuels & Propellants",
    icon: "⛽",
    level: "Intermediate",
    formula: "Chemical energy → thermal energy → kinetic energy",
    formulaMeaning: "Chemical energy is converted into hot exhaust motion in a chemical rocket.",
    why: "Propellants provide the energy and expelled mass needed for rocket propulsion.",
    working: "Chemical rockets carry both fuel and an oxidizer, allowing them to operate without taking oxygen from the atmosphere. Different propulsion systems use different propellant combinations.",
    physics: ["Chemical energy", "Combustion principles", "Thermodynamics", "Mass and energy conservation"],
    design: ["Compare propellant properties at a conceptual level.", "Consider storage, temperature and handling requirements.", "Account for environmental and safety constraints.", "Select a propulsion class suited to the mission."],
    examples: ["Liquid oxygen and liquid hydrogen", "Liquid oxygen and kerosene", "Solid propellants", "Electric propulsion using onboard propellant"],
    applications: ["Space launch", "Orbital manoeuvres", "Scientific spacecraft", "Satellite propulsion"]
  },
  {
    id: 12,
    category: "Applied Physics & Space Technology",
    name: "Rocket Design & Engineering",
    icon: "🛠️",
    level: "Advanced",
    formula: "F = ma",
    formulaMeaning: "Net force determines the acceleration of the vehicle.",
    why: "A launch vehicle must survive intense vibration, pressure, heating and acceleration while carrying its payload safely.",
    working: "Engineers combine structures, propulsion, avionics, guidance, control and thermal systems into one integrated vehicle.",
    physics: ["Structural mechanics", "Aerodynamics", "Thermodynamics", "Vibration and control"],
    design: ["Study the purpose and payload requirements.", "Understand the roles of tanks, structures, stages and payload fairings.", "Evaluate material strength and thermal behaviour.", "Use simulation, testing and quality assurance to validate the design."],
    examples: ["PSLV vehicle architecture", "LVM3 heavy-lift design", "Falcon 9 reusable first stage", "SLS launch system"],
    applications: ["Launch vehicle development", "Aerospace engineering", "Structural analysis", "Flight systems engineering"]
  },
  {
    id: 13,
    category: "Applied Physics & Space Technology",
    name: "Satellite Deployment & Orbits",
    icon: "🛰️",
    level: "Intermediate",
    formula: "v = √(GM/r)",
    formulaMeaning: "Ideal circular orbital speed around a central body.",
    why: "Satellites need the correct orbit to provide communication, navigation, weather observations and scientific measurements.",
    working: "A launch vehicle carries a satellite to a target orbit. Once deployed, the satellite follows an orbital path determined by its speed and Earth's gravity.",
    physics: ["Gravitation", "Circular motion", "Orbital energy", "Electromagnetic communication"],
    design: ["Define the satellite's mission and required orbit.", "Understand payload and spacecraft interfaces.", "Study deployment and communication concepts.", "Monitor orbit and spacecraft health after separation."],
    examples: ["INSAT satellites", "NavIC satellites", "Earth observation satellites", "Space telescopes"],
    applications: ["GPS and navigation", "Weather forecasting", "Communication", "Earth observation"]
  },
  {
    id: 14,
    category: "Applied Physics & Space Technology",
    name: "Spacecraft Re-entry & Heat Shields",
    icon: "🌡️",
    level: "Advanced",
    formula: "Q = mcΔT",
    formulaMeaning: "A simplified sensible-heat relation; actual re-entry heating needs more advanced models.",
    why: "A returning spacecraft experiences intense heating as it moves through Earth's atmosphere at high speed.",
    working: "Atmospheric compression, shock waves, drag and heat transfer create a severe thermal environment. A heat shield protects the spacecraft and crew.",
    physics: ["Aerodynamics", "Heat transfer", "Fluid dynamics", "Material science"],
    design: ["Understand the re-entry environment.", "Study the role of thermal protection systems.", "Compare ablative and reusable thermal protection concepts.", "Evaluate materials through controlled testing."],
    examples: ["Apollo heat shield", "Space Shuttle thermal tiles", "Crew Dragon heat shield", "Sample-return capsules"],
    applications: ["Human spaceflight", "Sample return", "Reusable spacecraft", "Planetary entry probes"]
  },
  {
    id: 15,
    category: "Applied Physics & Space Technology",
    name: "Missile Flight Physics – Overview",
    icon: "🎯",
    level: "Conceptual",
    formula: "F = ma",
    formulaMeaning: "Newton's second law: acceleration depends on net force and mass.",
    why: "This topic introduces the broad physics principles involved in the flight of guided and unguided missile systems, and how they differ from space launch vehicles.",
    working: "At a high level, flight depends on propulsion, aerodynamic forces, gravity, stability and control. Different systems have different purposes and operating environments.",
    physics: ["Newton's laws of motion", "Aerodynamics and drag", "Energy and momentum", "Control-system concepts"],
    design: ["Compare the broad roles of propulsion, structure, sensing and control.", "Understand how aerodynamic forces affect flight.", "Study the difference between a space launch vehicle and a military missile.", "Explore safety, legal and ethical considerations."],
    examples: ["Historical overview of rocket technology", "High-level comparison of guided and unguided flight", "Civilian sounding rockets", "Space launch vehicles"],
    applications: ["Aerospace education", "Flight physics", "Defence technology history", "Control-system fundamentals"],
    note: "This topic is an educational overview only. It does not provide weapon construction, targeting, guidance implementation or performance-optimization instructions."
  },
  {
    id: 16,
    category: "Applied Physics & Space Technology",
    name: "Satellite Communication",
    icon: "📡",
    level: "Intermediate",
    formula: "c = fλ",
    formulaMeaning: "Wave speed = frequency × wavelength",
    why: "Satellites help transmit information over large distances where ground-based networks may be unavailable.",
    working: "A ground station sends radio signals to a satellite. The satellite receives, processes or relays the signal to another location.",
    physics: ["Electromagnetic waves", "Radio frequency", "Antenna theory", "Signal propagation"],
    design: ["Understand communication coverage and frequency bands.", "Study antennas and transponders.", "Consider signal loss and interference.", "Evaluate reliability and communication constraints."],
    examples: ["INSAT", "GSAT", "Starlink", "Weather satellite communication"],
    applications: ["Television", "Internet connectivity", "Navigation", "Disaster communication"]
  }
];

const categories = ["All", "Fundamental Physics", "Applied Physics & Space Technology"];

function PhysicsLibrary() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(topics[0]);

  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      const categoryMatch =
        activeCategory === "All" || topic.category === activeCategory;

      const searchMatch =
        topic.name.toLowerCase().includes(search.toLowerCase()) ||
        topic.category.toLowerCase().includes(search.toLowerCase()) ||
        topic.examples.some((example) =>
          example.toLowerCase().includes(search.toLowerCase())
        );

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  const chooseCategory = (category) => {
    setActiveCategory(category);
    setSearch("");

    const firstTopic = topics.find(
      (topic) => category === "All" || topic.category === category
    );

    if (firstTopic) setSelectedTopic(firstTopic);
  };

  return (
    <div className="physics-page">
      <section className="physics-hero">
        <div className="physics-hero-content">
          <span className="physics-eyebrow">COSMOVERSE • KNOWLEDGE HUB</span>
          <h1>Physics Library</h1>
          <p>
            Understand the laws of the universe and discover how scientists
            and engineers apply physics to build real-world technologies.
          </p>
          <a href="#physics-explorer" className="physics-hero-btn">
            Explore Physics <span>↓</span>
          </a>
        </div>
        <div className="physics-hero-art" aria-hidden="true">
          <span>⚛️</span>
          <i className="physics-orbit orbit-a"></i>
          <i className="physics-orbit orbit-b"></i>
          <i className="physics-orbit orbit-c"></i>
        </div>
      </section>

      <section className="physics-intro">
        <span className="section-kicker">LEARN • UNDERSTAND • APPLY</span>
        <h2>From fundamental laws to real-world engineering</h2>
        <p>
          Learn the science behind everyday phenomena, space exploration,
          rocket technology, satellites and advanced engineering systems.
        </p>
      </section>

      <section className="physics-explorer" id="physics-explorer">
        <div className="physics-section-heading">
          <div>
            <span className="section-kicker">EXPLORE KNOWLEDGE</span>
            <h2>Choose Your Physics Topic</h2>
          </div>
          <span className="physics-topic-count">
            {filteredTopics.length} topics
          </span>
        </div>

        <div className="physics-controls">
          <div className="physics-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search physics, rockets, engines, satellites..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>

          <div className="physics-category-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => chooseCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="physics-layout">
          <aside className="physics-topic-list">
            <h3>TOPICS</h3>
            {filteredTopics.map((topic) => (
              <button
                key={topic.id}
                className={`physics-topic-button ${
                  selectedTopic.id === topic.id ? "selected" : ""
                }`}
                onClick={() => setSelectedTopic(topic)}
              >
                <span className="topic-icon">{topic.icon}</span>
                <span className="topic-button-text">
                  <strong>{topic.name}</strong>
                  <small>{topic.level}</small>
                </span>
                <span className="topic-arrow">›</span>
              </button>
            ))}

            {filteredTopics.length === 0 && (
              <p className="physics-no-results">
                No topics found. Try another search.
              </p>
            )}
          </aside>

          <main className="physics-details">
            {selectedTopic && filteredTopics.some(
              (topic) => topic.id === selectedTopic.id
            ) ? (
              <>
                <div className="physics-detail-header">
                  <div className="physics-detail-icon">
                    {selectedTopic.icon}
                  </div>
                  <div>
                    <span className="section-kicker">
                      {selectedTopic.category}
                    </span>
                    <h2>{selectedTopic.name}</h2>
                    <span className="physics-level">{selectedTopic.level}</span>
                  </div>
                </div>

                <div className="physics-detail-section">
                  <h3>💡 Why is this important?</h3>
                  <p>{selectedTopic.why}</p>
                </div>

                <div className="physics-detail-section">
                  <h3>⚙️ How does it work?</h3>
                  <p>{selectedTopic.working}</p>
                </div>

                <div className="physics-formula-box">
                  <span>IMPORTANT FORMULA / PRINCIPLE</span>
                  <strong>{selectedTopic.formula}</strong>
                  <p>{selectedTopic.formulaMeaning}</p>
                </div>

                <div className="physics-detail-section">
                  <h3>🔬 Physics principles involved</h3>
                  <ul>
                    {selectedTopic.physics.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="physics-detail-section">
                  <h3>🛠️ How do engineers approach the design?</h3>
                  <ol>
                    {selectedTopic.design.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ol>
                </div>

                <div className="physics-detail-section">
                  <h3>🌍 Real-world examples</h3>
                  <div className="physics-example-grid">
                    {selectedTopic.examples.map((example, index) => (
                      <div className="physics-example" key={index}>
                        <span>✦</span>
                        {example}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="physics-detail-section">
                  <h3>🚀 Applications</h3>
                  <div className="physics-application-tags">
                    {selectedTopic.applications.map((application, index) => (
                      <span key={index}>{application}</span>
                    ))}
                  </div>
                </div>

                {selectedTopic.note && (
                  <div className="physics-safety-note">
                    <strong>Educational scope</strong>
                    <p>{selectedTopic.note}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="physics-empty-detail">
                <span>🔭</span>
                <h3>Select a topic</h3>
                <p>Choose a topic from the list to view its explanation.</p>
              </div>
            )}
          </main>
        </div>
      </section>

      <section className="physics-highlight">
        <span>🌌</span>
        <div>
          <h2>Physics is not just theory. It builds the future.</h2>
          <p>
            From the motion of planets to the engines that carry spacecraft
            into orbit, physics helps us understand and explore the universe.
          </p>
        </div>
      </section>

      <footer className="physics-footer">
        <p>CosmoVerse Physics Library</p>
        <span>Explore the Universe • Understand the Science</span>
      </footer>
    </div>
  );
}

export default PhysicsLibrary;
