
import React, { useState } from 'react'
import './SolarSystem.css'

const categories = [
  'All',
  'The Sun',
  'Planets',
  'Dwarf Planets',
  'Ancient & Hypothetical'
]

const solarObjects = [
  {
    name: 'The Sun',
    category: 'The Sun',
    type: 'G-type Main Sequence Star',
    image: "https://assets.science.nasa.gov/content/dam/science/psd/photojournal/pia/pia26/pia26681/PIA26681.jpg",    diameter: '1.39 million km',
    orbitalPeriod: 'About 225–250 million years around the Milky Way',
    rotationPeriod: 'About 25–35 days (varies by latitude)',
    moons: '0',
    temperature: 'About 5,500°C at the surface',
    gravity: '274 m/s²',
    status: 'Confirmed',
    description: 'The Sun is the star at the centre of our Solar System. Its gravity holds the planets, dwarf planets, asteroids and comets in orbit. It produces energy through nuclear fusion.',
    facts: [
      'It contains more than 99% of the mass of the Solar System.',
      'Its core reaches about 15 million°C.',
      'It produces energy by fusing hydrogen into helium.',
      'Light from the Sun takes about 8 minutes 20 seconds to reach Earth.'
    ]
  },
  {
    name: 'Mercury',
    category: 'Planets',
    type: 'Terrestrial Planet',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mercury_in_color_-_Prockter07.jpg',
    distance: '57.9 million km',
    diameter: '4,879 km',
    orbitalPeriod: '88 Earth days',
    rotationPeriod: '58.6 Earth days',
    moons: '0',
    temperature: 'About 167°C (average)',
    gravity: '3.7 m/s²',
    status: 'Confirmed',
    description: 'Mercury is the smallest planet and the closest planet to the Sun. Its rocky surface is covered with impact craters.',
    facts: [
      'It is the closest planet to the Sun.',
      'It has no natural moons.',
      'A year on Mercury lasts 88 Earth days.',
      'It experiences extreme temperature changes.'
    ]
  },
  {
    name: 'Venus',
    category: 'Planets',
    type: 'Terrestrial Planet',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Venus-real_color.jpg',
    distance: '108.2 million km',
    diameter: '12,104 km',
    orbitalPeriod: '224.7 Earth days',
    rotationPeriod: '243 Earth days',
    moons: '0',
    temperature: 'About 464°C (average)',
    gravity: '8.87 m/s²',
    status: 'Confirmed',
    description: 'Venus is the second planet from the Sun. Its thick carbon dioxide atmosphere traps heat, making it the hottest planet.',
    facts: [
      'It is the hottest planet in our Solar System.',
      'It has no natural moons.',
      'It rotates in the opposite direction to most planets.',
      'Its atmosphere is extremely dense.'
    ]
  },
  {
    name: 'Earth',
    category: 'Planets',
    type: 'Terrestrial Planet',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Earth_seen_from_Apollo_17.jpg',
    distance: '149.6 million km',
    diameter: '12,742 km',
    orbitalPeriod: '365.25 days',
    rotationPeriod: '23 hours 56 minutes',
    moons: '1 – The Moon',
    temperature: 'About 15°C (average)',
    gravity: '9.81 m/s²',
    status: 'Confirmed',
    description: 'Earth is our home planet and the only world currently known to support life. It has liquid water on its surface and a protective atmosphere.',
    facts: [
      'Earth is the only known planet with life.',
      'It has one natural satellite called the Moon.',
      'About 71% of its surface is covered by water.',
      'Its magnetic field helps protect it from solar particles.'
    ]
  },
  {
    name: 'Mars',
    category: 'Planets',
    type: 'Terrestrial Planet',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mars_Hubble.jpg',
    distance: '227.9 million km',
    diameter: '6,792 km',
    orbitalPeriod: '687 Earth days',
    rotationPeriod: '24 hours 37 minutes',
    moons: '2 – Phobos and Deimos',
    temperature: 'About -65°C (average)',
    gravity: '3.71 m/s²',
    status: 'Confirmed',
    description: 'Mars is known as the Red Planet because iron minerals in its soil give its surface a reddish appearance.',
    facts: [
      'It has two small moons: Phobos and Deimos.',
      'It contains Olympus Mons, a giant volcano.',
      'Scientists search for signs of ancient microbial life.',
      'Robotic rovers explore its surface.'
    ]
  },
  {
    name: 'Jupiter',
    category: 'Planets',
    type: 'Gas Giant',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jupiter.jpg',
    distance: '778.5 million km',
    diameter: '142,984 km',
    orbitalPeriod: '11.86 Earth years',
    rotationPeriod: 'About 9 hours 56 minutes',
    moons: '115 known moons',
    temperature: 'About -110°C (cloud-top average)',
    gravity: '24.79 m/s²',
    status: 'Confirmed',
    description: 'Jupiter is the largest planet in our Solar System. It is a gas giant famous for its enormous storms and Great Red Spot.',
    facts: [
      'It is the largest planet in the Solar System.',
      'It has a giant storm called the Great Red Spot.',
      'Its famous moons include Io, Europa, Ganymede and Callisto.',
      'Ganymede is the largest moon in the Solar System.'
    ]
  },
  {
    name: 'Saturn',
    category: 'Planets',
    type: 'Gas Giant',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saturn_during_Equinox.jpg',
    distance: '1.43 billion km',
    diameter: '120,536 km',
    orbitalPeriod: '29.45 Earth years',
    rotationPeriod: 'About 10 hours 33 minutes',
    moons: '293 known moons',
    temperature: 'About -140°C (cloud-top average)',
    gravity: '10.44 m/s²',
    status: 'Confirmed',
    description: 'Saturn is a gas giant famous for its beautiful ring system, which is made of ice, rock and dust particles.',
    facts: [
      'It has a spectacular ring system.',
      'Titan, its largest moon, has a thick atmosphere.',
      'Its rings are made mostly of water ice.',
      'It is the least dense planet on average.'
    ]
  },
  {
    name: 'Uranus',
    category: 'Planets',
    type: 'Ice Giant',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Uranus2.jpg',
    distance: '2.87 billion km',
    diameter: '51,118 km',
    orbitalPeriod: '84 Earth years',
    rotationPeriod: 'About 17 hours 14 minutes',
    moons: '29 known moons',
    temperature: 'About -195°C (average)',
    gravity: '8.69 m/s²',
    status: 'Confirmed',
    description: 'Uranus is an ice giant with a blue-green appearance caused by methane in its atmosphere. It rotates almost on its side.',
    facts: [
      'Its axial tilt is about 98 degrees.',
      'It has faint rings.',
      'Methane gives it a blue-green colour.',
      'It takes about 84 Earth years to orbit the Sun.'
    ]
  },
  {
    name: 'Neptune',
    category: 'Planets',
    type: 'Ice Giant',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neptune.jpg',
    distance: '4.5 billion km',
    diameter: '49,528 km',
    orbitalPeriod: '165 Earth years',
    rotationPeriod: 'About 16 hours 6 minutes',
    moons: '16 known moons',
    temperature: 'About -200°C (average)',
    gravity: '11.15 m/s²',
    status: 'Confirmed',
    description: 'Neptune is the eighth and most distant planet from the Sun. It is an ice giant known for its powerful winds.',
    facts: [
      'It is the most distant recognised planet from the Sun.',
      'Its largest moon is Triton.',
      'It experiences extremely powerful winds.',
      'One orbit around the Sun takes about 165 Earth years.'
    ]
  },
  {
    name: 'Ceres',
    category: 'Dwarf Planets',
    type: 'Dwarf Planet',
    image: "https://images-assets.nasa.gov/image/PIA21407/PIA21407~orig.jpg",    distance: '413.7 million km',
    diameter: 'About 940 km',
    orbitalPeriod: '4.6 Earth years',
    rotationPeriod: 'About 9 hours',
    moons: '0',
    temperature: 'About -105°C (average)',
    gravity: '0.27 m/s²',
    status: 'Confirmed dwarf planet',
    description: 'Ceres is the largest object in the asteroid belt between Mars and Jupiter. It is the only officially recognised dwarf planet in the inner Solar System.',
    facts: [
      'It is located in the asteroid belt.',
      'It has bright salt deposits in some craters.',
      'NASA’s Dawn spacecraft explored it.',
      'It has no known natural moons.'
    ]
  },
  {
    name: 'Pluto',
    category: 'Dwarf Planets',
    type: 'Dwarf Planet',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pluto_in_True_Color_-_High-Res.jpg',
    distance: '5.9 billion km (average)',
    diameter: '2,377 km',
    orbitalPeriod: '248 Earth years',
    rotationPeriod: '6.4 Earth days',
    moons: '5 – Charon, Nix, Hydra, Kerberos and Styx',
    temperature: 'About -225°C (average)',
    gravity: '0.62 m/s²',
    status: 'Confirmed dwarf planet',
    description: 'Pluto was once considered the ninth planet. In 2006, it was reclassified as a dwarf planet because it has not cleared its orbital neighbourhood.',
    facts: [
      'It has five known moons.',
      'Its largest moon is Charon.',
      'It has a heart-shaped region called Tombaugh Regio.',
      'NASA’s New Horizons spacecraft flew past it in 2015.'
    ]
  },
  {
    name: 'Haumea',
    category: 'Dwarf Planets',
    type: 'Dwarf Planet',
    image: "https://science.nasa.gov/wp-content/uploads/2023/09/haumea.jpg",    distance: '6.45 billion km (average)',
    diameter: 'About 1,600 km (approximate equivalent diameter)',
    orbitalPeriod: 'About 284 Earth years',
    rotationPeriod: 'About 3.9 hours',
    moons: '2 – Hiʻiaka and Namaka',
    temperature: 'Extremely cold',
    gravity: 'About 0.4 m/s² (approximate)',
    status: 'Confirmed dwarf planet',
    description: 'Haumea is a rapidly rotating dwarf planet beyond Neptune. Its fast rotation gives it an elongated shape and it also has a ring.',
    facts: [
      'It rotates in less than four hours.',
      'It has two known moons.',
      'It has a ring around it.',
      'Its surface contains water ice.'
    ]
  },
  {
    name: 'Makemake',
    category: 'Dwarf Planets',
    type: 'Dwarf Planet',
    image: "https://images-assets.nasa.gov/image/PIA21407/PIA21407~orig.jpg",    distance: '6.85 billion km (average)',
    diameter: 'About 1,430 km',
    orbitalPeriod: 'About 306 Earth years',
    rotationPeriod: 'About 22.5 hours',
    moons: '1 known moon – MK 2',
    temperature: 'Extremely cold',
    gravity: 'About 0.5 m/s² (approximate)',
    status: 'Confirmed dwarf planet',
    description: 'Makemake is a dwarf planet in the Kuiper Belt. Its surface is extremely cold and contains frozen methane and other ices.',
    facts: [
      'It is one of the brightest objects in the Kuiper Belt.',
      'It has one known moon, nicknamed MK 2.',
      'It is named after a creation deity of Rapa Nui mythology.',
      'It takes more than 300 Earth years to orbit the Sun.'
    ]
  },
  {
    name: 'Eris',
    category: 'Dwarf Planets',
    type: 'Dwarf Planet',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eris_and_dysnomia.jpg',
    distance: '10.1 billion km (average)',
    diameter: 'About 2,326 km',
    orbitalPeriod: 'About 557 Earth years',
    rotationPeriod: 'About 25.9 hours',
    moons: '1 – Dysnomia',
    temperature: 'Extremely cold',
    gravity: 'About 0.8 m/s² (approximate)',
    status: 'Confirmed dwarf planet',
    description: 'Eris is a distant dwarf planet beyond Neptune. Its discovery helped lead astronomers to reconsider the definition of a planet.',
    facts: [
      'It is one of the most massive known dwarf planets.',
      'It has one known moon called Dysnomia.',
      'It travels on a highly elliptical orbit.',
      'Its discovery contributed to Pluto’s reclassification.'
    ]
  },
  {
    name: 'Theia',
    category: 'Ancient & Hypothetical',
    type: 'Hypothesized Protoplanet',
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Giant_impact_hypothesis.jpg",
    distance: 'Unknown – early Solar System',
    diameter: 'Possibly comparable to Mars',
    orbitalPeriod: 'Unknown',
    rotationPeriod: 'Unknown',
    moons: 'Unknown',
    temperature: 'Unknown',
    gravity: 'Unknown',
    status: 'Hypothesized ancient body',
    description: 'Theia is the name given to a hypothesized ancient protoplanet that collided with early Earth. Material thrown into orbit by the impact may have come together to form our Moon.',
    facts: [
      'It may have been roughly Mars-sized.',
      'The collision happened around 4.5 billion years ago.',
      'Debris from the impact may have formed the Moon.',
      'No intact Theia planet has been observed.'
    ]
  },
  {
    name: 'Phaeton',
    category: 'Ancient & Hypothetical',
    type: 'Historical Destroyed-Planet Hypothesis',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Asteroid_Belt.jpg',
    distance: 'Proposed between Mars and Jupiter',
    diameter: 'Unknown',
    orbitalPeriod: 'Unknown',
    rotationPeriod: 'Unknown',
    moons: 'Unknown',
    temperature: 'Unknown',
    gravity: 'Unknown',
    status: 'Unsupported historical hypothesis',
    description: 'Phaeton was a proposed destroyed planet that some early thinkers imagined once existed between Mars and Jupiter. Modern planetary science does not support this idea. The asteroid belt is made of leftover material from Solar System formation.',
    facts: [
      'It is a historical hypothesis, not a confirmed planet.',
      'No direct evidence of a destroyed Phaeton has been found.',
      'The asteroid belt lies between Mars and Jupiter.',
      'Jupiter’s gravity helped prevent this material from forming a planet.'
    ]
  },
  {
    name: 'Planet Nine',
    category: 'Ancient & Hypothetical',
    type: 'Hypothetical Planet',
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Planet_Nine_artist_impression.jpg",
    distance: 'Predicted far beyond Neptune',
    diameter: 'Unknown',
    orbitalPeriod: 'Possibly 10,000–20,000 Earth years',
    rotationPeriod: 'Unknown',
    moons: 'Unknown',
    temperature: 'Unknown',
    gravity: 'Unknown',
    status: 'Not discovered – theoretical',
    description: 'Planet Nine is a proposed distant planet that some astronomers think could explain unusual orbital patterns among certain objects beyond Neptune. It has not been directly observed.',
    facts: [
      'It has not been discovered.',
      'Its existence remains debated.',
      'It may orbit far beyond Neptune.',
      'Astronomers continue searching for evidence.'
    ]
  },
  {
    name: 'Asteroid Belt',
    category: 'Ancient & Hypothetical',
    type: 'Region of Rocky Small Bodies',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Asteroid_Belt.jpg',
    distance: 'About 2.1–3.3 AU from the Sun',
    diameter: 'Not a single object',
    orbitalPeriod: 'Varies by asteroid',
    rotationPeriod: 'Varies by asteroid',
    moons: 'Some asteroids have moons',
    temperature: 'Varies by object',
    gravity: 'Varies by object',
    status: 'Confirmed region',
    description: 'The asteroid belt is a region between Mars and Jupiter containing rocky and metallic bodies. Its material never gathered into a single planet.',
    facts: [
      'It lies between Mars and Jupiter.',
      'Ceres is its largest object.',
      'It contains millions of asteroids.',
      'Jupiter’s gravity influenced its formation.'
    ]
  },
  {
    name: 'Kuiper Belt',
    category: 'Ancient & Hypothetical',
    type: 'Region of Icy Small Bodies',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kuiper_belt_-_Oort_cloud-en.svg',
    distance: 'About 30–50 AU from the Sun',
    diameter: 'Not a single object',
    orbitalPeriod: 'Varies by object',
    rotationPeriod: 'Varies by object',
    moons: 'Some objects have moons',
    temperature: 'Extremely cold',
    gravity: 'Varies by object',
    status: 'Confirmed region',
    description: 'The Kuiper Belt is a distant region beyond Neptune containing icy bodies, dwarf planets and remnants from the formation of the Solar System.',
    facts: [
      'Pluto is located in the Kuiper Belt.',
      'It contains many icy objects.',
      'It begins beyond Neptune’s orbit.',
      'It helps scientists understand the early Solar System.'
    ]
  }
]

const SolarSystem = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedObject, setSelectedObject] = useState(solarObjects[0])

  const filteredObjects =
    activeCategory === 'All'
      ? solarObjects
      : solarObjects.filter(item => item.category === activeCategory)

  const selectCategory = (category) => {
    setActiveCategory(category)

    const firstObject = category === 'All'
      ? solarObjects[0]
      : solarObjects.find(item => item.category === category)

    if (firstObject) setSelectedObject(firstObject)
  }

  return (
    <div className="solar-page">

      <section className="solar-hero">
        <span>WELCOME TO COSMOVERSE</span>
        <h1>Explore Our Solar System 🌌</h1>
        <p>
          From the blazing Sun to distant icy worlds,
          discover the fascinating objects in our cosmic neighbourhood.
        </p>
        <div className="solar-summary">
          <span>☀️ 1 Star</span>
          <span>🪐 8 Planets</span>
          <span>🌑 5 Dwarf Planets</span>
        </div>
      </section>

      <section className="solar-explorer">

        <div className="solar-heading">
          <h2>Solar System Explorer</h2>
          <p>Select a category and choose an object to explore.</p>
        </div>

        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={activeCategory === category ? 'category-btn active' : 'category-btn'}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="solar-content">

          <aside className="object-list">
            <h3>Explore Objects</h3>

            {filteredObjects.map(item => (
              <button
                key={item.name}
                className={
                  selectedObject.name === item.name
                    ? 'object-btn selected'
                    : 'object-btn'
                }
                onClick={() => setSelectedObject(item)}
              >
                <span>{item.name}</span>
                <span>›</span>
              </button>
            ))}
          </aside>

          <div className="object-details" key={selectedObject.name}>

            <div className="object-image">
              <img
  src={selectedObject.image}
  alt={selectedObject.name}
  className="object-image"
  onError={(e) => {
    e.currentTarget.style.display = 'none'
    console.log("Image failed:", selectedObject.name, selectedObject.image)
  }}
/>
            </div>

            <div className="object-information">

              <span className="object-category">
                {selectedObject.type}
              </span>

              <h2>{selectedObject.name}</h2>

              <span className="object-status">
                {selectedObject.status}
              </span>

              <p className="object-description">
                {selectedObject.description}
              </p>

              <h3>Scientific Information</h3>

              <div className="object-stats">

                <div className="object-stat">
                  <span>☀️ Distance from Sun</span>
                  <strong>{selectedObject.distance}</strong>
                </div>

                <div className="object-stat">
                  <span>📏 Diameter</span>
                  <strong>{selectedObject.diameter}</strong>
                </div>

                <div className="object-stat">
                  <span>🔄 Orbital Period</span>
                  <strong>{selectedObject.orbitalPeriod}</strong>
                </div>

                <div className="object-stat">
                  <span>⏱️ Rotation Period</span>
                  <strong>{selectedObject.rotationPeriod}</strong>
                </div>

                <div className="object-stat">
                  <span>🌙 Natural Moons</span>
                  <strong>{selectedObject.moons}</strong>
                </div>

                <div className="object-stat">
                  <span>🌡️ Temperature</span>
                  <strong>{selectedObject.temperature}</strong>
                </div>

                <div className="object-stat">
                  <span>🧲 Gravity</span>
                  <strong>{selectedObject.gravity}</strong>
                </div>

              </div>

              <div className="object-facts">
                <h3>Interesting Facts</h3>

                {selectedObject.facts.map((fact, index) => (
                  <div className="object-fact" key={index}>
                    <span>✦</span>
                    <p>{fact}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      <footer className="solar-footer">
        <h2>Explore Beyond the Ordinary 🚀</h2>
        <p>CosmoVerse – Discover More. Learn More. Explore Beyond.</p>
      </footer>

    </div>
  )
}

export default SolarSystem
