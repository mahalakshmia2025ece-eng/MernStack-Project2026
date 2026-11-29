
import React, { useState } from 'react'
import './Planets.css'

const planets = [
  {
    name: 'Mercury',
    image: 'https://images-assets.nasa.gov/image/PIA16853/PIA16853~orig.jpg',
    type: 'Terrestrial Planet',
    distance: '57.9 million km',
    diameter: '4,879 km',
    day: '58.6 Earth days',
    year: '88 Earth days',
    moons: 0,
    temperature: '167°C average',
    gravity: '3.7 m/s²',
    description: 'Mercury is the smallest planet and the closest planet to the Sun. It has a heavily cratered surface.',
    facts: ['Smallest planet in our Solar System', 'Has no natural moons', 'Experiences extreme temperature changes']
  },
  {
    name: 'Venus',
    image: 'https://images-assets.nasa.gov/image/PIA00271/PIA00271~orig.jpg',
    type: 'Terrestrial Planet',
    distance: '108.2 million km',
    diameter: '12,104 km',
    day: '243 Earth days',
    year: '225 Earth days',
    moons: 0,
    temperature: '465°C average',
    gravity: '8.87 m/s²',
    description: 'Venus is the hottest planet. Its thick atmosphere traps heat through an intense greenhouse effect.',
    facts: ['Hottest planet', 'Rotates in the opposite direction to most planets', 'Has no natural moons']
  },
  {
    name: 'Earth',
    image: 'https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg',
    type: 'Terrestrial Planet',
    distance: '149.6 million km',
    diameter: '12,742 km',
    day: '24 hours',
    year: '365.25 days',
    moons: 1,
    temperature: '15°C average',
    gravity: '9.81 m/s²',
    description: 'Earth is our home planet and the only world currently known to support life.',
    facts: ['About 71% of its surface is covered by water', 'Has one natural moon', 'Supports a wide variety of life']
  },
  {
    name: 'Mars',
    image: 'https://images-assets.nasa.gov/image/PIA04591/PIA04591~orig.jpg',
    type: 'Terrestrial Planet',
    distance: '227.9 million km',
    diameter: '6,779 km',
    day: '24 hours 37 minutes',
    year: '687 Earth days',
    moons: 2,
    temperature: '-65°C average',
    gravity: '3.71 m/s²',
    description: 'Mars is known as the Red Planet because iron minerals in its soil create a reddish appearance.',
    facts: ['Has two moons: Phobos and Deimos', 'Contains Olympus Mons, a giant volcano', 'Shows evidence of ancient flowing water']
  },
  {
    name: 'Jupiter',
    image: 'https://images-assets.nasa.gov/image/PIA02873/PIA02873~orig.jpg',
    type: 'Gas Giant',
    distance: '778.6 million km',
    diameter: '139,820 km',
    day: '9 hours 56 minutes',
    year: '11.86 Earth years',
    moons: 115,
    temperature: '-110°C average',
    gravity: '24.79 m/s²',
    description: 'Jupiter is the largest planet in our Solar System. It is famous for its enormous Great Red Spot.',
    facts: ['Largest planet', 'Has the Great Red Spot storm', 'Has many natural satellites']
  },
  {
    name: 'Saturn',
    image: 'https://images-assets.nasa.gov/image/PIA01482/PIA01482~orig.jpg',
    type: 'Gas Giant',
    distance: '1.43 billion km',
    diameter: '116,460 km',
    day: '10 hours 33 minutes',
    year: '29.4 Earth years',
    moons: 293,
    temperature: '-140°C average',
    gravity: '10.44 m/s²',
    description: 'Saturn is famous for its spectacular ring system made mainly of ice and rocky particles.',
    facts: ['Has the most prominent ring system', 'Less dense than water on average', 'Has a large moon called Titan']
  },
  {
    name: 'Uranus',
    image: 'https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg',
    type: 'Ice Giant',
    distance: '2.87 billion km',
    diameter: '50,724 km',
    day: '17 hours 14 minutes',
    year: '84 Earth years',
    moons: 29,
    temperature: '-195°C average',
    gravity: '8.87 m/s²',
    description: 'Uranus is an ice giant that rotates on its side, giving it extreme seasonal changes.',
    facts: ['Rotates almost on its side', 'Has faint rings', 'Has a blue-green appearance due to methane']
  },
  {
    name: 'Neptune',
    image: 'https://images-assets.nasa.gov/image/PIA01492/PIA01492~orig.jpg',
    type: 'Ice Giant',
    distance: '4.5 billion km',
    diameter: '49,244 km',
    day: '16 hours 6 minutes',
    year: '165 Earth years',
    moons: 16,
    temperature: '-200°C average',
    gravity: '11.15 m/s²',
    description: 'Neptune is the farthest recognized planet from the Sun. It is known for its powerful winds.',
    facts: ['Farthest planet from the Sun', 'Has extremely fast winds', 'Its largest moon is Triton']
  }
]

const Planets = () => {
  const [selectedPlanet, setSelectedPlanet] = useState(planets[2])

  return (
    <div className="planets-page">
      <div className="planets-hero">
        <p className="planet-eyebrow">COSMOVERSE EXPLORATION</p>
        <h1>Discover the Planets</h1>
        <p>
          Explore the eight planets of our Solar System.
          Select a planet to discover its secrets.
        </p>
      </div>

      <div className="planet-selector">
        {planets.map((planet) => (
          <button
            key={planet.name}
            className={
              selectedPlanet.name === planet.name
                ? 'planet-tab active'
                : 'planet-tab'
            }
            onClick={() => setSelectedPlanet(planet)}
          >
            {planet.name}
          </button>
        ))}
      </div>

      <div className="planet-details" key={selectedPlanet.name}>
        <div className="planet-visual">
          <img
            src={selectedPlanet.image}
            alt={selectedPlanet.name}
            onError={(e) => {
              e.currentTarget.alt = 'Planet image unavailable'
            }}
          />
        </div>

        <div className="planet-info">
          <p className="planet-type">{selectedPlanet.type}</p>
          <h2>{selectedPlanet.name}</h2>
          <p className="planet-description">{selectedPlanet.description}</p>

          <div className="planet-stats">
            <div><span>Distance from Sun</span><strong>{selectedPlanet.distance}</strong></div>
            <div><span>Diameter</span><strong>{selectedPlanet.diameter}</strong></div>
            <div><span>Rotation Period</span><strong>{selectedPlanet.day}</strong></div>
            <div><span>Orbital Period</span><strong>{selectedPlanet.year}</strong></div>
            <div><span>Known Moons</span><strong>{selectedPlanet.moons}</strong></div>
            <div><span>Temperature</span><strong>{selectedPlanet.temperature}</strong></div>
            <div><span>Gravity</span><strong>{selectedPlanet.gravity}</strong></div>
          </div>

          <div className="planet-facts">
            <h3>Interesting Facts</h3>
            <ul>
              {selectedPlanet.facts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="planet-note">
        Planetary moon counts can change as new moons are discovered.
      </p>
    </div>
  )
}

export default Planets
