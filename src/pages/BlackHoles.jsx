
import React, { useState } from 'react'
import './BlackHoles.css'

const famousBlackHoles = [
  {
    name: 'Sagittarius A*',
    type: 'Supermassive Black Hole',
    image: 'https://images-assets.nasa.gov/image/PIA23124/PIA23124~orig.jpg',
    location: 'Center of the Milky Way',
    distance: 'About 26,000 light-years',
    mass: 'About 4 million solar masses',
    description:
      'Sagittarius A* is the supermassive black hole located at the center of our Milky Way galaxy.',
    facts: [
      'It is located at the center of our galaxy.',
      'Scientists studied stars orbiting around it to measure its mass.',
      'The Event Horizon Telescope released its image in 2022.'
    ]
  },
  {
    name: 'M87*',
    type: 'Supermassive Black Hole',
    image: 'https://images-assets.nasa.gov/image/PIA22688/PIA22688~orig.jpg',
    location: 'Messier 87 galaxy',
    distance: 'About 55 million light-years',
    mass: 'About 6.5 billion solar masses',
    description:
      'M87* is a giant black hole in the galaxy Messier 87. It is famous for the first-ever image of a black hole.',
    facts: [
      'Its image was released in 2019.',
      'It produces a powerful jet of energetic particles.',
      'It is billions of times more massive than the Sun.'
    ]
  },
  {
    name: 'Cygnus X-1',
    type: 'Stellar-Mass Black Hole',
    image: 'https://images-assets.nasa.gov/image/PIA16695/PIA16695~orig.jpg',
    location: 'Constellation Cygnus',
    distance: 'About 7,200 light-years',
    mass: 'About 21 solar masses',
    description:
      'Cygnus X-1 is a well-studied stellar-mass black hole in a binary system with a massive companion star.',
    facts: [
      'It was one of the first widely accepted black hole candidates.',
      'It pulls gas from a nearby companion star.',
      'The hot gas produces powerful X-rays.'
    ]
  },
  {
    name: 'TON 618',
    type: 'Ultramassive Black Hole',
    image: 'https://images-assets.nasa.gov/image/PIA22688/PIA22688~orig.jpg',
    location: 'Distant quasar',
    distance: 'More than 10 billion light-years in lookback distance',
    mass: 'Tens of billions of solar masses',
    description:
      'TON 618 is an extremely luminous quasar powered by an exceptionally massive black hole.',
    facts: [
      'It is among the most massive known black hole candidates.',
      'It is surrounded by extremely hot material.',
      'Its light has travelled for billions of years to reach us.'
    ]
  },
  {
    name: 'Gaia BH1',
    type: 'Stellar-Mass Black Hole',
    image: 'https://images-assets.nasa.gov/image/PIA16695/PIA16695~orig.jpg',
    location: 'Constellation Ophiuchus',
    distance: 'About 1,560 light-years',
    mass: 'About 10 solar masses',
    description:
      'Gaia BH1 is a dormant black hole discovered through the motion of its Sun-like companion star.',
    facts: [
      'It is relatively close to Earth.',
      'It was identified by studying its companion star.',
      'It does not produce strong X-rays like many active black holes.'
    ]
  }
]

const blackHoleTypes = [
  {
    name: 'Stellar-Mass Black Holes',
    image: 'https://images-assets.nasa.gov/image/PIA16695/PIA16695~orig.jpg',
    description:
      'These black holes can form when the core of a sufficiently massive star collapses at the end of its life.',
    mass: 'Several to tens of solar masses',
    fact: 'They are formed through the evolution and collapse of massive stars.'
  },
  {
    name: 'Supermassive Black Holes',
    image: 'https://images-assets.nasa.gov/image/PIA22688/PIA22688~orig.jpg',
    description:
      'These enormous black holes are found at the centers of many large galaxies.',
    mass: 'Millions to billions of solar masses',
    fact: 'The Milky Way contains one called Sagittarius A*.'
  },
  {
    name: 'Intermediate-Mass Black Holes',
    image: 'https://images-assets.nasa.gov/image/PIA16695/PIA16695~orig.jpg',
    description:
      'These black holes have masses between stellar-mass and supermassive black holes.',
    mass: 'Hundreds to hundreds of thousands of solar masses',
    fact: 'Scientists are still investigating how these black holes form.'
  },
  {
    name: 'Primordial Black Holes',
    image: 'https://images-assets.nasa.gov/image/PIA22688/PIA22688~orig.jpg',
    description:
      'These are hypothetical black holes that may have formed during the extremely early universe.',
    mass: 'Unknown',
    fact: 'They have not yet been confirmed by observations.'
  }
]

const myths = [
  {
    myth: 'Black holes suck everything into them.',
    truth: 'They do not act like cosmic vacuum cleaners. Objects can orbit a black hole safely at suitable distances.'
  },
  {
    myth: 'The Sun will become a black hole.',
    truth: 'The Sun does not have enough mass. It will eventually become a white dwarf.'
  },
  {
    myth: 'Black holes are completely invisible.',
    truth: 'The black hole itself does not emit light, but its surrounding hot material can be extremely bright.'
  },
  {
    myth: 'All black holes are the same size.',
    truth: 'Black holes have different masses, from stellar-mass objects to supermassive objects.'
  },
  {
    myth: 'Nothing can escape from anywhere near a black hole.',
    truth: 'Light cannot escape from inside the event horizon, but matter and radiation outside it can escape.'
  }
]

const BlackHoles = () => {
  const [selectedHole, setSelectedHole] = useState(famousBlackHoles[0])
  const [activeType, setActiveType] = useState(0)

  return (
    <div className="blackholes-page">

      
      <section className="bh-hero">
        <div className="bh-hero-content">
          <p className="bh-eyebrow">COSMOVERSE • DEEP SPACE EXPLORATION</p>
          <h1>BLACK HOLES</h1>
          <h2>The Darkest Mystery of the Universe</h2>
          <p>
            Explore how black holes are born, how they work,
            and how they influence the universe around them.
          </p>
          <a href="#bh-introduction" className="bh-explore-btn">
            Begin Exploration ↓
          </a>
        </div>
      </section>

      
      <section className="bh-section" id="bh-introduction">
        <p className="bh-section-label">01 • INTRODUCTION</p>
        <h2>What is a Black Hole?</h2>

        <div className="bh-intro-grid">
          <div>
            <p>
              A black hole is a region in space where gravity is so strong
              that nothing, not even light, can escape after crossing its
              boundary, called the event horizon.
            </p>
            <p>
              Black holes are not empty holes in space. They are extremely
              compact objects containing enormous amounts of mass in a
              very small region.
            </p>
            <p>
              Their gravity can affect nearby stars, gas, dust and even
              the path of light.
            </p>
          </div>

          <img
            src="https://images-assets.nasa.gov/image/PIA22688/PIA22688~orig.jpg"
            alt="Black hole illustration"
            className="bh-main-image"
          />
        </div>
      </section>

      
      <section className="bh-section bh-highlight-section">
        <p className="bh-section-label">02 • BIRTH OF A BLACK HOLE</p>
        <h2>How is a Black Hole Created?</h2>
        <p className="bh-section-intro">
          One important way a black hole forms is through the death
          of a sufficiently massive star.
        </p>

        <div className="bh-formation">
          <div className="bh-stage">
            <span>01</span>
            <div className="bh-stage-icon">☀️</div>
            <h3>Massive Star</h3>
            <p>A massive star produces energy through nuclear fusion in its core.</p>
          </div>

          <div className="bh-stage">
            <span>02</span>
            <div className="bh-stage-icon">🔥</div>
            <h3>Fuel Runs Out</h3>
            <p>The star eventually uses up the nuclear fuel that supports its core.</p>
          </div>

          <div className="bh-stage">
            <span>03</span>
            <div className="bh-stage-icon">💥</div>
            <h3>Core Collapse</h3>
            <p>The core collapses under gravity. The outer layers may explode as a supernova.</p>
          </div>

          <div className="bh-stage">
            <span>04</span>
            <div className="bh-stage-icon">🕳️</div>
            <h3>Black Hole</h3>
            <p>If the remaining core is sufficiently massive, it can form a black hole.</p>
          </div>
        </div>

        <div className="bh-note">
          <strong>Remember:</strong> Not every dying star becomes a black hole.
          Depending on its mass and evolution, a star may become a white dwarf
          or a neutron star instead.
        </div>
      </section>

      
      <section className="bh-section">
        <p className="bh-section-label">03 • ANATOMY</p>
        <h2>Structure of a Black Hole</h2>

        <div className="bh-structure-grid">
          <img
            src="https://images-assets.nasa.gov/image/PIA16695/PIA16695~orig.jpg"
            alt="Black hole and surrounding material illustration"
            className="bh-main-image"
          />

          <div className="bh-structure-list">
            <article>
              <h3>Event Horizon</h3>
              <p>
                The boundary beyond which nothing can escape the black hole.
              </p>
            </article>

            <article>
              <h3>Singularity</h3>
              <p>
                A central region where classical general relativity predicts
                extreme density and curvature. Its true physical nature is unknown.
              </p>
            </article>

            <article>
              <h3>Accretion Disk</h3>
              <p>
                A rotating disk of gas and dust that can become extremely hot
                and emit radiation.
              </p>
            </article>

            <article>
              <h3>Relativistic Jets</h3>
              <p>
                Powerful streams of particles launched from the region
                around some black holes.
              </p>
            </article>
          </div>
        </div>
      </section>

      
      <section className="bh-section bh-highlight-section">
        <p className="bh-section-label">04 • COSMIC POWER</p>
        <h2>What Can Black Holes Do?</h2>

        <div className="bh-capability-grid">
          <article>
            <div>🌟</div>
            <h3>Destroy Stars</h3>
            <p>
              A black hole can tear apart a nearby star through extreme
              tidal forces. This event is called a tidal disruption event.
            </p>
          </article>

          <article>
            <div>🌀</div>
            <h3>Bend Light</h3>
            <p>
              Their strong gravity curves the path of light. This effect
              is known as gravitational lensing.
            </p>
          </article>

          <article>
            <div>⚡</div>
            <h3>Produce Jets</h3>
            <p>
              Some black holes are associated with powerful jets of
              high-energy particles moving at nearly the speed of light.
            </p>
          </article>

          <article>
            <div>🌌</div>
            <h3>Influence Galaxies</h3>
            <p>
              Energy released by active black holes can heat surrounding gas
              and influence star formation in galaxies.
            </p>
          </article>

          <article>
            <div>🔭</div>
            <h3>Change Time and Space</h3>
            <p>
              Strong gravity affects the passage of time and the geometry
              of spacetime around a black hole.
            </p>
          </article>

          <article>
            <div>💫</div>
            <h3>Merge Together</h3>
            <p>
              Two black holes can orbit and merge, releasing gravitational
              waves that travel across the universe.
            </p>
          </article>
        </div>
      </section>

      
      <section className="bh-section bh-sun-section">
        <p className="bh-section-label">05 • OUR STAR AND BLACK HOLES</p>
        <h2>What is the Connection Between the Sun and Black Holes?</h2>

        <div className="bh-sun-grid">
          <img
            src="https://images-assets.nasa.gov/image/PIA03149/PIA03149~orig.jpg"
            alt="The Sun"
            className="bh-sun-image"
          />

          <div>
            <h3>Our Sun is a Star, But Not a Future Black Hole</h3>
            <p>
              The Sun is a star just like the massive stars that can
              eventually form black holes. However, the Sun does not
              have enough mass to become one.
            </p>

            <p>
              In approximately 5 billion years, it is expected to expand
              into a red giant. Later, it will shed its outer layers,
              leaving behind a white dwarf.
            </p>

            <p>
              So the Sun's final fate is a white dwarf, not a black hole.
            </p>
          </div>
        </div>

        <div className="bh-sun-fact">
          <h3>Imagine Compressing the Sun!</h3>
          <p>
            If the Sun could somehow be compressed into a black hole
            without changing its mass, its Schwarzschild radius would
            be approximately 3 kilometres.
          </p>
          <p>
            The planets would continue to orbit at approximately the same
            distances if the Sun's mass remained unchanged and the
            transformation did not disturb their motion.
          </p>
          <strong>The Sun cannot naturally become a black hole.</strong>
        </div>
      </section>

      
      <section className="bh-section bh-highlight-section">
        <p className="bh-section-label">06 • CLASSIFICATION</p>
        <h2>Types of Black Holes</h2>

        <div className="bh-type-tabs">
          {blackHoleTypes.map((type, index) => (
            <button
              key={type.name}
              className={activeType === index ? 'active' : ''}
              onClick={() => setActiveType(index)}
            >
              {type.name}
            </button>
          ))}
        </div>

        <div className="bh-type-details" key={activeType}>
          <img
            src={blackHoleTypes[activeType].image}
            alt={blackHoleTypes[activeType].name}
          />
          <div>
            <h3>{blackHoleTypes[activeType].name}</h3>
            <p>{blackHoleTypes[activeType].description}</p>
            <p><strong>Mass range:</strong> {blackHoleTypes[activeType].mass}</p>
            <p><strong>Interesting fact:</strong> {blackHoleTypes[activeType].fact}</p>
          </div>
        </div>
      </section>

      
      <section className="bh-section">
        <p className="bh-section-label">07 • KNOWN BLACK HOLES</p>
        <h2>Famous Black Holes in Our Universe</h2>
        <p className="bh-section-intro">
          Select a black hole to learn more about its location,
          mass and scientific importance.
        </p>

        <div className="bh-famous-tabs">
          {famousBlackHoles.map((hole) => (
            <button
              key={hole.name}
              className={selectedHole.name === hole.name ? 'active' : ''}
              onClick={() => setSelectedHole(hole)}
            >
              {hole.name}
            </button>
          ))}
        </div>

        <div className="bh-famous-details" key={selectedHole.name}>
          <img
            src={selectedHole.image}
            alt={selectedHole.name}
          />

          <div>
            <p className="bh-section-label">{selectedHole.type}</p>
            <h3>{selectedHole.name}</h3>
            <p>{selectedHole.description}</p>

            <div className="bh-famous-stats">
              <p><strong>Location:</strong> {selectedHole.location}</p>
              <p><strong>Distance:</strong> {selectedHole.distance}</p>
              <p><strong>Mass:</strong> {selectedHole.mass}</p>
            </div>

            <h4>Interesting Facts</h4>
            <ul>
              {selectedHole.facts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      
      <section className="bh-section bh-highlight-section">
        <p className="bh-section-label">08 • WHAT IF?</p>
        <h2>What Happens if Earth Gets Close to a Black Hole?</h2>

        <div className="bh-earth-grid">
          <img
            src="https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg"
            alt="Earth"
          />

          <div>
            <p>
              If Earth approached a black hole closely enough, its gravity
              could create enormous tidal forces.
            </p>
            <p>
              These forces could stretch and eventually destroy Earth.
              As it approaches the event horizon, light from Earth would
              become increasingly difficult to escape.
            </p>
            <p>
              Once Earth crosses the event horizon, it cannot return
              to the outside universe.
            </p>
            <strong>
              But black holes do not automatically swallow every planet
              around them!
            </strong>
          </div>
        </div>
      </section>

      
      <section className="bh-section">
        <p className="bh-section-label">09 • KNOWLEDGE CHECK</p>
        <h2>Black Hole Myths vs Scientific Facts</h2>

        <div className="bh-myth-grid">
          {myths.map((item, index) => (
            <article key={index}>
              <h3>❌ {item.myth}</h3>
              <p>✔ {item.truth}</p>
            </article>
          ))}
        </div>
      </section>

      
      <footer className="bh-footer">
        <h2>The Universe is Full of Mysteries.</h2>
        <p>Keep Exploring. Keep Discovering. Keep Questioning.</p>
        <span>© CosmoVerse | Explore Beyond the Unknown</span>
      </footer>

    </div>
  )
}

export default BlackHoles
