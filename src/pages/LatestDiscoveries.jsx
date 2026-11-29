
import React, { useMemo, useState } from "react";
import "./LatestDiscoveries.css";

const discoveries = [
  {
    id: 1,
    title: "Euclid discovers an extremely distant quasar",
    category: "Black Holes",
    date: "24 November 2026",
    mission: "Euclid Space Telescope",
    icon: "🌌",
    tag: "Record discovery",
    summary:
      "Euclid identified a quasar whose light comes from a time when the universe was only about 630 million years old.",
    details:
      "A quasar is an extremely bright galactic core powered by material falling towards a supermassive black hole. The newly reported object contains a black hole estimated at around 360 million times the mass of our Sun. Its early appearance raises questions about how supermassive black holes grew so quickly in the young universe.",
    importance:
      "Studying such distant quasars helps scientists understand how the first massive black holes formed and evolved.",
    science: [
      "Quasars are powered by matter accreting onto black holes.",
      "Light takes time to travel, so distant observations show the universe as it was in the past.",
      "Astronomers use telescope observations and follow-up measurements to estimate distance and black-hole properties."
    ],
    source: "https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-breaks-own-quasar-record-by-40-million-years",
    sourceName: "European Space Agency (ESA)"
  },
  {
    id: 2,
    title: "Hera reveals a huge crater on asteroid Dimorphos",
    category: "Asteroids",
    date: "25 November 2026",
    mission: "Hera Mission",
    icon: "☄️",
    tag: "Planetary defence",
    summary:
      "ESA's Hera spacecraft revealed that the asteroid Dimorphos has a flattened region and a stadium-sized crater following NASA's DART impact.",
    details:
      "NASA's DART spacecraft deliberately struck Dimorphos in September 2022 to test whether a spacecraft could change an asteroid's motion. Hera is examining the aftermath in detail. Its observations show a large impact feature, a changed shape and many boulders around the asteroid pair.",
    importance:
      "The observations help researchers understand how an asteroid responds to an impact. This knowledge is important when studying possible ways to protect Earth from hazardous asteroids.",
    science: [
      "Momentum transfer during an impact can change an asteroid's motion.",
      "The crater and surface structure reveal information about the asteroid's material.",
      "Spacecraft cameras and other instruments help measure the impact aftermath."
    ],
    source: "https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact",
    sourceName: "European Space Agency (ESA)"
  },
  {
    id: 3,
    title: "Webb studies dust in the Cassiopeia A supernova remnant",
    category: "Stars",
    date: "23 November 2026",
    mission: "James Webb Space Telescope",
    icon: "✨",
    tag: "New observations",
    summary:
      "Webb's infrared observations reveal details about dust left behind by the explosion of a massive star.",
    details:
      "Cassiopeia A is a supernova remnant: the expanding material left after a massive star exploded. Webb studied its dust in infrared light. The observations provide clues about changes inside the original star shortly before the explosion and how elements are distributed into space.",
    importance:
      "Dust from stellar explosions contributes material that can later become part of new stars and planetary systems. Understanding it helps scientists study the life cycle of matter in the universe.",
    science: [
      "Infrared light can reveal details hidden by dust in visible-light images.",
      "Supernova explosions distribute elements into surrounding space.",
      "The structure and composition of dust provide clues about a star's evolution."
    ],
    source: "https://www.stsci.edu/contents/news-releases/2026/news-2026-135",
    sourceName: "Space Telescope Science Institute"
  },
  {
    id: 4,
    title: "Euclid releases a major batch of cosmic survey data",
    category: "Galaxies",
    date: "12 November 2026",
    mission: "Euclid Space Telescope",
    icon: "🔭",
    tag: "Data release",
    summary:
      "Euclid released its first major batch of survey data, capturing light from more than a billion objects.",
    details:
      "The release covers a large region of the sky and provides observations that will help build a detailed three-dimensional map of the universe. Euclid is designed to investigate dark matter and dark energy by studying galaxies, their distribution and the effects of gravitational lensing.",
    importance:
      "A large and carefully measured galaxy survey helps scientists investigate how the universe has expanded and how cosmic structures have formed.",
    science: [
      "Galaxies can be mapped by measuring their positions and distances.",
      "Gravitational lensing can reveal the distribution of unseen mass.",
      "Large surveys help researchers study the universe on enormous scales."
    ],
    source: "https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-lays-the-foundation-for-its-best-ever-3d-map-of-the-universe",
    sourceName: "European Space Agency (ESA)"
  },
  {
    id: 5,
    title: "BepiColombo reaches Mercury orbit",
    category: "Space Missions",
    date: "23 November 2026",
    mission: "BepiColombo",
    icon: "🪐",
    tag: "Mission milestone",
    summary:
      "BepiColombo achieved Mercury orbit insertion on 21 November 2026, despite a thruster manoeuvre issue.",
    details:
      "The spacecraft entered a stable orbit around Mercury after its long journey. ESA reported that a software issue caused the thruster burn to end earlier than expected and that the spacecraft entered safe mode. The mission team is investigating the issue while preparing for the next mission phase.",
    importance:
      "The mission will help scientists study Mercury's surface, interior, magnetic field and environment close to the Sun.",
    science: [
      "Orbital insertion changes a spacecraft's trajectory so it can remain around a planet.",
      "Gravity and carefully planned spacecraft manoeuvres are essential for planetary missions.",
      "Mission teams monitor spacecraft health and respond to unexpected events."
    ],
    source: "https://www.esa.int/news-media/news",
    sourceName: "European Space Agency (ESA) – News"
  }
];

const categories = [
  "All",
  "Black Holes",
  "Asteroids",
  "Stars",
  "Galaxies",
  "Space Missions"
];

function LatestDiscoveries() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedDiscovery, setSelectedDiscovery] = useState(discoveries[0]);

  const filteredDiscoveries = useMemo(() => {
    return discoveries.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.mission.toLowerCase().includes(searchText) ||
        item.summary.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setSearch("");

    const firstItem = discoveries.find(
      (item) => category === "All" || item.category === category
    );

    if (firstItem) setSelectedDiscovery(firstItem);
  };

  return (
    <div className="discoveries-page">
      
      <section className="discoveries-hero">
        <div className="discoveries-hero-content">
          <span className="discoveries-eyebrow">
            COSMOVERSE • SPACE NEWS & SCIENCE
          </span>

          <h1>
            Latest <span>Discoveries</span>
          </h1>

          <p>
            Explore new discoveries, scientific observations, mission
            milestones and breakthroughs that are changing our understanding
            of the universe.
          </p>

          <a href="#discovery-explorer" className="discoveries-hero-btn">
            Explore Discoveries <span>↓</span>
          </a>
        </div>

        <div className="discoveries-hero-visual">
          <div className="discovery-planet">🌍</div>
          <span className="discovery-star star-one">✦</span>
          <span className="discovery-star star-two">✧</span>
          <span className="discovery-star star-three">✦</span>
          <span className="discovery-star star-four">✧</span>
        </div>
      </section>

      
      <section className="discoveries-intro">
        <span className="discovery-section-label">BEYOND WHAT WE KNOW</span>
        <h2>Every discovery opens a new door to the universe.</h2>
        <p>
          Learn what scientists discovered, which mission or telescope
          contributed, how the discovery was made and why it matters.
        </p>
      </section>

      
      <section className="discovery-explorer" id="discovery-explorer">
        <div className="discovery-heading">
          <div>
            <span className="discovery-section-label">EXPLORE THE UNKNOWN</span>
            <h2>Recent Space Discoveries</h2>
          </div>

          <span className="discovery-results-count">
            {filteredDiscoveries.length} results
          </span>
        </div>

        
        <div className="discovery-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search discoveries, missions, galaxies..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>×</button>
          )}
        </div>

        
        <div className="discovery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => handleCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        
        <div className="discovery-content">
          <div className="discovery-card-grid">
            {filteredDiscoveries.map((item) => (
              <button
                className={`discovery-card ${
                  selectedDiscovery.id === item.id ? "chosen" : ""
                }`}
                key={item.id}
                onClick={() => setSelectedDiscovery(item)}
              >
                <div className="discovery-card-art">
                  <span className="discovery-card-icon">{item.icon}</span>
                  <span className="discovery-card-tag">{item.tag}</span>
                </div>

                <div className="discovery-card-body">
                  <div className="discovery-card-meta">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>

                  <div className="discovery-card-bottom">
                    <span>{item.mission}</span>
                    <span className="discovery-read-arrow">↗</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {filteredDiscoveries.length === 0 && (
            <div className="discovery-no-results">
              <span>🔭</span>
              <h3>No discoveries found</h3>
              <p>Try searching with another keyword or category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Show all discoveries
              </button>
            </div>
          )}
        </div>
      </section>

      
      {filteredDiscoveries.some(
        (item) => item.id === selectedDiscovery.id
      ) && (
        <section className="discovery-detail">
          <div className="discovery-detail-top">
            <div className="discovery-detail-icon">
              {selectedDiscovery.icon}
            </div>

            <div>
              <span className="discovery-section-label">
                DISCOVERY REPORT
              </span>
              <h2>{selectedDiscovery.title}</h2>
              <div className="discovery-detail-meta">
                <span>{selectedDiscovery.date}</span>
                <span>{selectedDiscovery.mission}</span>
                <span>{selectedDiscovery.category}</span>
              </div>
            </div>
          </div>

          <div className="discovery-detail-section">
            <h3>🔍 What did scientists discover?</h3>
            <p>{selectedDiscovery.details}</p>
          </div>

          <div className="discovery-detail-section">
            <h3>🌍 Why is this discovery important?</h3>
            <p>{selectedDiscovery.importance}</p>
          </div>

          <div className="discovery-detail-section">
            <h3>🧪 Science behind the discovery</h3>
            <ul>
              {selectedDiscovery.science.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="discovery-source">
            <div>
              <span>OFFICIAL SOURCE</span>
              <strong>{selectedDiscovery.sourceName}</strong>
            </div>

            <a
              href={selectedDiscovery.source}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read Official Report ↗
            </a>
          </div>
        </section>
      )}

      
      <section className="discovery-process">
        <span className="discovery-section-label">HOW SCIENCE HAPPENS</span>
        <h2>How does a space discovery happen?</h2>

        <div className="discovery-process-grid">
          <div className="discovery-process-card">
            <span>🔭</span>
            <h3>01. Observation</h3>
            <p>
              Telescopes, spacecraft and scientific instruments collect
              information from space.
            </p>
          </div>

          <div className="discovery-process-card">
            <span>📊</span>
            <h3>02. Data Analysis</h3>
            <p>
              Scientists process images, signals and measurements to identify
              interesting patterns.
            </p>
          </div>

          <div className="discovery-process-card">
            <span>🧠</span>
            <h3>03. Scientific Study</h3>
            <p>
              Researchers compare the evidence with existing theories and
              investigate possible explanations.
            </p>
          </div>

          <div className="discovery-process-card">
            <span>🌌</span>
            <h3>04. Discovery</h3>
            <p>
              Results are reviewed, published and shared with the scientific
              community.
            </p>
          </div>
        </div>
      </section>

      
      <footer className="discoveries-footer">
        <h2>The universe is still full of mysteries.</h2>
        <p>Stay curious. Keep exploring. Discover beyond limits.</p>
        <span>CosmoVerse • Latest Discoveries</span>
      </footer>
    </div>
  );
}

export default LatestDiscoveries;
