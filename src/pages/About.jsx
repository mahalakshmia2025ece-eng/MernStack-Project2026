
import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-page">

      <section className="about-hero">
        <p className="about-tag">WELCOME TO THE UNIVERSE</p>

        <h1>About <span>CosmoVerse</span></h1>

        <h2>Explore the Universe, Understand the Unknown.</h2>

        <p>
          Your gateway to discovering planets, galaxies, black holes,
          physics, space missions and the latest discoveries in science.
        </p>
      </section>

      <section className="about-section">
        <h2>🌌 What is CosmoVerse?</h2>

        <p>
          CosmoVerse is an interactive Space Science and Exploration
          Learning Platform designed for students, researchers,
          space enthusiasts and curious learners.
        </p>

        <p>
          Our platform brings scientific knowledge and space exploration
          updates together in one place, helping everyone understand
          the mysteries of the universe.
        </p>
      </section>

      <section className="about-section">
        <h2>🚀 What We Offer</h2>

        <div className="about-grid">

          <div className="about-card">
            <h3>☀️ Solar System</h3>
            <p>
              Explore the Sun, planets, moons, orbits and their movements.
            </p>
          </div>

          <div className="about-card">
            <h3>🪐 Planets</h3>
            <p>
              Discover planetary characteristics, atmospheres,
              surfaces and fascinating facts.
            </p>
          </div>

          <div className="about-card">
            <h3>🌌 Galaxies</h3>
            <p>
              Learn about galaxy types, their formation, structure
              and the Milky Way.
            </p>
          </div>

          <div className="about-card">
            <h3>⚫ Black Holes</h3>
            <p>
              Understand black hole formation, event horizons
              and gravitational effects.
            </p>
          </div>

          <div className="about-card">
            <h3>⚛️ Physics Library</h3>
            <p>
              Explore classical physics, quantum physics,
              relativity, mechanics and astrophysics.
            </p>
          </div>

          <div className="about-card">
            <h3>🚀 Space Missions</h3>
            <p>
              Discover past, ongoing and upcoming space missions,
              rocket launches and their objectives.
            </p>
          </div>

          <div className="about-card">
            <h3>🔭 Latest Discoveries</h3>
            <p>
              Stay updated with new planets, astronomical discoveries,
              scientific research and space technology.
            </p>
          </div>

          <div className="about-card">
            <h3>🔎 Smart Search</h3>
            <p>
              Find information about planets and other space-related
              topics in one convenient place.
            </p>
          </div>

        </div>
      </section>

      <section className="about-section why-section">
        <h2>💡 Why CosmoVerse?</h2>

        <p>
          Scientific information is available across many different
          platforms. Finding reliable, understandable and organized
          information can be challenging.
        </p>

        <ul>
          <li>Learn complex scientific concepts in a simple way.</li>
          <li>Explore different space topics in one platform.</li>
          <li>Discover real-world scientific facts and information.</li>
          <li>Follow space missions and launch updates.</li>
          <li>Stay informed about the latest scientific discoveries.</li>
          <li>Develop curiosity and scientific thinking.</li>
        </ul>
      </section>

      <section className="about-grid vision-grid">

        <div className="about-card vision-card">
          <h2>🌠 Our Vision</h2>
          <p>
            To make space science accessible, interesting and
            understandable for everyone by encouraging curiosity,
            scientific thinking and continuous learning.
          </p>
        </div>

        <div className="about-card vision-card">
          <h2>🛰️ Our Mission</h2>
          <p>
            To inspire the next generation of explorers, scientists
            and innovators by connecting knowledge with discovery.
          </p>
        </div>

      </section>

      <section className="about-footer">
        <h2>One Platform. Infinite Discoveries.</h2>

        <p>
          Everything about space, science and exploration —
          all in one universe.
        </p>

        <h3>CosmoVerse 🚀</h3>
        <span>Discover More. Learn More. Explore Beyond.</span>
      </section>

    </div>
  )
}

export default About
