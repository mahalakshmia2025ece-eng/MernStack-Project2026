
import React, { useState } from 'react'
import './Galaxies.css'

const galaxies = [
  {
    name: 'Milky Way',
    type: 'Barred Spiral Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA10748/PIA10748~orig.jpg',
    distance: 'Our home galaxy',
    diameter: 'About 100,000 light-years',
    stars: '100–400 billion',
    age: 'About 13.6 billion years',
    description: 'The Milky Way is the galaxy that contains our Solar System. It has a central bar-shaped structure with spiral arms extending outward.',
    facts: [
      'Our Solar System is located in the Orion Arm.',
      'It contains a supermassive black hole called Sagittarius A*.',
      'It is part of the Local Group of galaxies.'
    ]
  },
  {
    name: 'Andromeda',
    type: 'Spiral Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA15416/PIA15416~orig.jpg',
    distance: '2.5 million light-years',
    diameter: 'About 220,000 light-years',
    stars: 'Around 1 trillion',
    age: 'Billions of years',
    description: 'Andromeda is the nearest large spiral galaxy to the Milky Way. It is moving toward our galaxy and is expected to interact with it in the distant future.',
    facts: [
      'It is also known as Messier 31 or M31.',
      'It is visible to the naked eye under dark skies.',
      'It and the Milky Way are part of the Local Group.'
    ]
  },
  {
    name: 'Triangulum',
    type: 'Spiral Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA17563/PIA17563~orig.jpg',
    distance: '2.7 million light-years',
    diameter: 'About 60,000 light-years',
    stars: 'Around 40 billion',
    age: 'Billions of years',
    description: 'The Triangulum Galaxy is a spiral galaxy in the constellation Triangulum. It is one of the major members of the Local Group.',
    facts: [
      'Also called Messier 33.',
      'It contains active star-forming regions.',
      'It is one of the closest spiral galaxies to us.'
    ]
  },
  {
    name: 'Whirlpool Galaxy',
    type: 'Grand Design Spiral Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA04335/PIA04335~orig.jpg',
    distance: 'About 31 million light-years',
    diameter: 'About 60,000 light-years',
    stars: 'Billions of stars',
    age: 'Billions of years',
    description: 'The Whirlpool Galaxy is famous for its beautiful spiral arms and its interaction with a smaller companion galaxy.',
    facts: [
      'Also known as Messier 51.',
      'Its companion galaxy is NGC 5195.',
      'Its spiral arms contain regions of active star formation.'
    ]
  },
  {
    name: 'Sombrero Galaxy',
    type: 'Unbarred Spiral Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA04202/PIA04202~orig.jpg',
    distance: 'About 31 million light-years',
    diameter: 'About 50,000 light-years',
    stars: 'Hundreds of billions',
    age: 'Billions of years',
    description: 'The Sombrero Galaxy has a bright central bulge and a dark dust lane that makes it look like a wide-brimmed hat.',
    facts: [
      'Also known as Messier 104.',
      'It has a prominent central bulge.',
      'It contains a supermassive black hole.'
    ]
  },
  {
    name: 'Large Magellanic Cloud',
    type: 'Irregular Dwarf Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA17562/PIA17562~orig.jpg',
    distance: 'About 160,000 light-years',
    diameter: 'About 14,000 light-years',
    stars: 'Billions of stars',
    age: 'Billions of years',
    description: 'The Large Magellanic Cloud is a nearby satellite galaxy of the Milky Way. It contains many active star-forming regions.',
    facts: [
      'It is visible from the Southern Hemisphere.',
      'It is interacting gravitationally with the Milky Way.',
      'It contains the Tarantula Nebula.'
    ]
  },
  {
    name: 'Messier 87',
    type: 'Giant Elliptical Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA22688/PIA22688~orig.jpg',
    distance: 'About 55 million light-years',
    diameter: 'About 120,000 light-years',
    stars: 'Trillions of stars',
    age: 'Billions of years',
    description: 'Messier 87 is a giant elliptical galaxy famous for its enormous jet and the supermassive black hole photographed by the Event Horizon Telescope.',
    facts: [
      'Also called M87.',
      'Its black hole is known as M87*.',
      'It produces a powerful jet of energetic particles.'
    ]
  },
  {
    name: 'Cartwheel Galaxy',
    type: 'Ring Galaxy',
    image: 'https://images-assets.nasa.gov/image/PIA15398/PIA15398~orig.jpg',
    distance: 'About 500 million light-years',
    diameter: 'About 150,000 light-years',
    stars: 'Billions of stars',
    age: 'Billions of years',
    description: 'The Cartwheel Galaxy has a distinctive ring structure believed to have formed after a smaller galaxy passed through its center.',
    facts: [
      'It resembles a giant cosmic wheel.',
      'Its outer ring contains active star formation.',
      'Its unusual shape is connected to a galaxy collision.'
    ]
  }
]

const Galaxies = () => {
  const [selected, setSelected] = useState(galaxies[0])

  return (
    <div className="galaxies-page">
      <section className="galaxies-hero">
        <p>BEYOND OUR SOLAR SYSTEM</p>
        <h1>Explore the Galaxies</h1>
        <span>
          Discover enormous collections of stars, planets, gas and cosmic dust.
        </span>
      </section>

      <div className="galaxy-selector">
        {galaxies.map((galaxy) => (
          <button
            key={galaxy.name}
            className={selected.name === galaxy.name ? 'active' : ''}
            onClick={() => setSelected(galaxy)}
          >
            {galaxy.name}
          </button>
        ))}
      </div>

      <section className="galaxy-details" key={selected.name}>
        <div className="galaxy-image">
          <img
            src={selected.image}
            alt={selected.name}
            onError={(e) => {
              e.currentTarget.alt = 'Galaxy image unavailable'
            }}
          />
        </div>

        <div className="galaxy-info">
          <p className="galaxy-type">{selected.type}</p>
          <h2>{selected.name}</h2>
          <p>{selected.description}</p>

          <div className="galaxy-stats">
            <div><span>Distance</span><strong>{selected.distance}</strong></div>
            <div><span>Diameter</span><strong>{selected.diameter}</strong></div>
            <div><span>Estimated Stars</span><strong>{selected.stars}</strong></div>
            <div><span>Age</span><strong>{selected.age}</strong></div>
          </div>

          <div className="galaxy-facts">
            <h3>Cosmic Facts</h3>
            <ul>
              {selected.facts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Galaxies
