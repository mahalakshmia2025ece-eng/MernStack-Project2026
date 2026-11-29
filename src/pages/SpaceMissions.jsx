
import React, { useMemo, useState } from "react";
import "./SpaceMissions.css";

const missions = [
  {
    id: 1,
    name: "Chandrayaan-3",
    agency: "ISRO",
    destination: "Moon",
    launchDate: "14 July 2023",
    vehicle: "LVM3-M4",
    category: "Past",
    emoji: "🌕",
    result: "Successful",
    resultType: "success",
    currentStatus: "Primary lander and rover operations completed",
    purpose:
      "To demonstrate India's ability to perform a safe and soft landing on the Moon, operate a rover and conduct scientific experiments on the lunar surface.",
    objectives: [
      "Demonstrate a safe and soft lunar landing.",
      "Demonstrate rover movement on the Moon.",
      "Conduct scientific experiments near the landing site.",
      "Study the Moon's soil, temperature and local environment."
    ],
    journey: [
      {
        date: "14 July 2023",
        title: "Launch from Earth",
        description:
          "LVM3-M4 launched Chandrayaan-3 from Sriharikota and placed the integrated spacecraft into an Earth parking orbit."
      },
      {
        date: "5 August 2023",
        title: "Entered lunar orbit",
        description:
          "The spacecraft reached the Moon's orbit after its journey from Earth."
      },
      {
        date: "17 August 2023",
        title: "Lander separation",
        description:
          "The Vikram lander separated from the propulsion module before beginning its landing preparations."
      },
      {
        date: "23 August 2023",
        title: "Historic lunar landing",
        description:
          "Vikram successfully performed a soft landing in the Moon's southern high-latitude region."
      },
      {
        date: "After landing",
        title: "Pragyan rover operations",
        description:
          "The rover rolled onto the lunar surface and travelled approximately 101 metres while conducting experiments."
      }
    ],
    destinationActivity:
      "Vikram lander performed experiments at the landing site. Pragyan rover moved across the lunar surface and analysed nearby soil and rocks.",
    instruments: [
      "ChaSTE – measured lunar surface temperature and thermal properties.",
      "ILSA – measured seismic activity around the landing site.",
      "RAMBHA-LP – measured near-surface plasma.",
      "LIBS – analysed elements in lunar soil.",
      "APXS – studied the elemental composition of lunar material.",
      "SHAPE – observed Earth from lunar orbit."
    ],
    data: [
      "Temperature measurements from the lunar surface.",
      "Near-surface plasma density measurements.",
      "Measurements related to lunar seismic activity.",
      "Elemental composition of lunar soil and rocks.",
      "Images and engineering data from the lander and rover."
    ],
    discoveries: [
      "Measured the temperature profile of the lunar surface near the landing site.",
      "Detected and measured elements in lunar soil, including sulphur.",
      "Collected information about the local plasma environment.",
      "Demonstrated technologies needed for future lunar landing missions."
    ],
    outcome:
      "The primary mission objectives were achieved: soft landing, rover mobility and in-situ scientific experiments. The lander and rover were designed for approximately one lunar daylight period.",
    image:
      "https://www.isro.gov.in/media_isro/image/index/Chandrayaan3/Ch3_Lander_Rover.jpg",
    official: "https://www.isro.gov.in/Chandrayaan3_Details.html"
  },
  {
    id: 2,
    name: "Apollo 11",
    agency: "NASA",
    destination: "Moon",
    launchDate: "16 July 1969",
    vehicle: "Saturn V",
    category: "Past",
    emoji: "👨‍🚀",
    result: "Successful",
    resultType: "success",
    currentStatus: "Completed in July 1969",
    purpose:
      "To achieve the first crewed landing on the Moon and safely return astronauts to Earth.",
    objectives: [
      "Land astronauts on the Moon.",
      "Explore the lunar surface.",
      "Collect lunar rock and soil samples.",
      "Perform scientific experiments.",
      "Return the astronauts safely to Earth."
    ],
    journey: [
      {
        date: "16 July 1969",
        title: "Launch",
        description:
          "The Saturn V rocket launched astronauts Neil Armstrong, Buzz Aldrin and Michael Collins."
      },
      {
        date: "19 July 1969",
        title: "Lunar orbit",
        description:
          "The spacecraft entered orbit around the Moon."
      },
      {
        date: "20 July 1969",
        title: "Lunar landing",
        description:
          "The Eagle lunar module landed in the Sea of Tranquility."
      },
      {
        date: "20–21 July 1969",
        title: "Moon exploration",
        description:
          "Armstrong and Aldrin explored the lunar surface and collected samples."
      },
      {
        date: "24 July 1969",
        title: "Return to Earth",
        description:
          "The astronauts returned safely and the command module splashed down in the Pacific Ocean."
      }
    ],
    destinationActivity:
      "Two astronauts walked on the Moon, photographed the surface, deployed scientific equipment and collected lunar samples.",
    instruments: [
      "Seismometer – detected moonquakes and impacts.",
      "Laser ranging retroreflector – helped measure the Earth-Moon distance.",
      "Solar wind composition experiment – studied particles from the Sun.",
      "Sample collection tools – gathered lunar rocks and soil."
    ],
    data: [
      "Photographs and videos of the lunar surface.",
      "Approximately 21.5 kg of lunar samples.",
      "Scientific measurements from experiments left on the Moon.",
      "Observations of lunar geology and surface conditions."
    ],
    discoveries: [
      "Provided direct samples for studying the Moon's composition and history.",
      "Improved understanding of lunar geology.",
      "Demonstrated that humans could travel to and work on the Moon."
    ],
    outcome:
      "The mission achieved its major objectives. All three astronauts returned safely to Earth.",
    image: "",
    official: "https://www.nasa.gov/mission/apollo-11/"
  },
  {
    id: 3,
    name: "Mars Perseverance",
    agency: "NASA",
    destination: "Mars – Jezero Crater",
    launchDate: "30 July 2020",
    vehicle: "Atlas V 541",
    category: "Ongoing",
    emoji: "🔴",
    result: "Major objectives achieved; exploration ongoing",
    resultType: "success",
    currentStatus: "Rover mission – check NASA for latest operational updates",
    purpose:
      "To search for signs of ancient microbial life, study the geology and climate of Mars, and collect rock samples for possible future return to Earth.",
    objectives: [
      "Search for signs of ancient microbial life.",
      "Study rocks and minerals in Jezero Crater.",
      "Collect and store selected rock samples.",
      "Study the ancient environment of Mars.",
      "Test technologies useful for future human exploration."
    ],
    journey: [
      {
        date: "30 July 2020",
        title: "Launch from Earth",
        description:
          "An Atlas V rocket launched Perseverance towards Mars."
      },
      {
        date: "18 February 2021",
        title: "Mars landing",
        description:
          "The rover landed inside Jezero Crater using a parachute and a rocket-powered sky crane."
      },
      {
        date: "After landing",
        title: "Surface exploration",
        description:
          "The rover began examining rocks, soil and geological features around its landing area."
      },
      {
        date: "During the mission",
        title: "Sample collection",
        description:
          "The rover drilled selected rocks and stored samples in sealed tubes for possible future retrieval."
      }
    ],
    destinationActivity:
      "Perseverance drives across Jezero Crater, takes images, studies rocks, analyses the atmosphere and collects samples.",
    instruments: [
      "SHERLOC – studies minerals and organic compounds.",
      "PIXL – analyses chemical elements in rocks.",
      "SuperCam – studies rock composition from a distance.",
      "Mastcam-Z – captures detailed panoramic images.",
      "MOXIE – demonstrated oxygen production from the Martian atmosphere."
    ],
    data: [
      "High-resolution images of Mars.",
      "Chemical and mineral information about rocks.",
      "Weather and atmospheric measurements.",
      "Radar observations of underground structures.",
      "Rock-core samples stored for possible future return."
    ],
    discoveries: [
      "Found evidence that Jezero Crater once contained a lake and river delta.",
      "Studied diverse rocks and minerals that record Mars' geological history.",
      "Demonstrated technology for producing oxygen from the Martian atmosphere."
    ],
    outcome:
      "The rover successfully landed and has carried out its science and sample-collection activities. Finding evidence of ancient life remains an open scientific question; it has not confirmed life on Mars.",
    image: "",
    official: "https://science.nasa.gov/mission/mars-2020-perseverance/"
  },
  {
    id: 4,
    name: "James Webb Space Telescope",
    agency: "NASA / ESA / CSA",
    destination: "Sun-Earth L2 region",
    launchDate: "25 December 2021",
    vehicle: "Ariane 5",
    category: "Ongoing",
    emoji: "🔭",
    result: "Successful; scientific observations ongoing",
    resultType: "success",
    currentStatus: "Operating space telescope – check official updates",
    purpose:
      "To observe the universe in infrared light and investigate the early universe, galaxies, stars, planets and the atmospheres of exoplanets.",
    objectives: [
      "Study the earliest galaxies.",
      "Understand how stars and planetary systems form.",
      "Examine the atmospheres of planets outside our Solar System.",
      "Observe objects hidden by cosmic dust.",
      "Study the evolution of galaxies."
    ],
    journey: [
      {
        date: "25 December 2021",
        title: "Launch",
        description:
          "Ariane 5 launched the James Webb Space Telescope into space."
      },
      {
        date: "January 2022",
        title: "Arrival near L2",
        description:
          "Webb reached its observing region around the Sun-Earth L2 point."
      },
      {
        date: "Early 2022",
        title: "Deployment and alignment",
        description:
          "The telescope unfolded its sunshield and mirror segments and completed commissioning."
      },
      {
        date: "July 2022",
        title: "First science images",
        description:
          "NASA released Webb's first full-colour scientific images and spectra."
      },
      {
        date: "Since then",
        title: "Deep-space observations",
        description:
          "Webb has continued observing galaxies, stars, nebulae and exoplanets."
      }
    ],
    destinationActivity:
      "Webb does not land on a planet. It observes the universe from its position near the Sun-Earth L2 region.",
    instruments: [
      "NIRCam – near-infrared camera.",
      "NIRSpec – near-infrared spectrograph.",
      "MIRI – mid-infrared instrument.",
      "NIRISS – near-infrared imager and slitless spectrograph.",
      "Fine Guidance Sensor – helps point the telescope accurately."
    ],
    data: [
      "Infrared images of galaxies and nebulae.",
      "Spectra that reveal chemical elements and molecules.",
      "Measurements of exoplanet atmospheres.",
      "Observations of star and planet formation."
    ],
    discoveries: [
      "Observed very distant galaxies from the early universe.",
      "Provided detailed observations of star-forming regions.",
      "Detected and measured molecules in the atmospheres of some exoplanets."
    ],
    outcome:
      "The telescope successfully deployed, completed commissioning and began science operations. Its observations are helping scientists investigate the universe in unprecedented infrared detail.",
    image: "",
    official: "https://science.nasa.gov/mission/webb/"
  },
  {
    id: 5,
    name: "Voyager 1",
    agency: "NASA",
    destination: "Interstellar space",
    launchDate: "5 September 1977",
    vehicle: "Titan IIIE-Centaur",
    category: "Ongoing",
    emoji: "🛰️",
    result: "Major objectives achieved",
    resultType: "success",
    currentStatus: "Interstellar mission – spacecraft health and communication can change",
    purpose:
      "To explore the outer Solar System and study the giant planets before continuing into interstellar space.",
    objectives: [
      "Explore Jupiter and Saturn.",
      "Study planetary atmospheres, moons and magnetic fields.",
      "Investigate the outer heliosphere.",
      "Measure the environment beyond the influence of the solar wind."
    ],
    journey: [
      {
        date: "5 September 1977",
        title: "Launch",
        description:
          "Voyager 1 launched from Earth on a mission to explore the outer planets."
      },
      {
        date: "1979",
        title: "Jupiter encounter",
        description:
          "It returned close-up observations of Jupiter, its atmosphere and its moons."
      },
      {
        date: "1980",
        title: "Saturn encounter",
        description:
          "It studied Saturn, its rings and its moon Titan."
      },
      {
        date: "2012",
        title: "Interstellar space",
        description:
          "Voyager 1 entered interstellar space after crossing the heliosphere boundary."
      },
      {
        date: "Present mission phase",
        title: "Deep-space measurements",
        description:
          "The spacecraft continues its journey away from the Solar System while engineers monitor its ageing systems."
      }
    ],
    destinationActivity:
      "Voyager 1 is not orbiting or landing on a planet. It travels through interstellar space and measures its surrounding environment.",
    instruments: [
      "Magnetometer – measures magnetic fields.",
      "Plasma Wave Subsystem – detects plasma wave activity.",
      "Cosmic Ray Subsystem – studies energetic particles.",
      "Low-Energy Charged Particles instrument – measures charged particles."
    ],
    data: [
      "Measurements of magnetic fields.",
      "Charged-particle observations.",
      "Plasma wave measurements.",
      "Information about the boundary between the heliosphere and interstellar space."
    ],
    discoveries: [
      "Returned historic close-up observations of Jupiter and Saturn.",
      "Revealed important details about planetary moons and rings.",
      "Provided the first direct in-situ measurements from interstellar space."
    ],
    outcome:
      "Voyager 1 achieved its original planetary exploration objectives and reached interstellar space. Its extended mission depends on the health of its ageing instruments and communication systems.",
    image: "",
    official: "https://science.nasa.gov/mission/voyager/"
  },
  {
    id: 6,
    name: "Parker Solar Probe",
    agency: "NASA",
    destination: "The Sun's corona",
    launchDate: "12 August 2018",
    vehicle: "Delta IV Heavy",
    category: "Ongoing",
    emoji: "☀️",
    result: "Major objectives achieved; mission ongoing",
    resultType: "success",
    currentStatus: "Solar exploration mission – check NASA for latest updates",
    purpose:
      "To study the Sun's outer atmosphere, understand the solar wind and investigate why the corona is much hotter than the Sun's visible surface.",
    objectives: [
      "Study the structure and dynamics of the solar corona.",
      "Understand how the solar wind is accelerated.",
      "Investigate energetic particles near the Sun.",
      "Understand mechanisms that heat the corona."
    ],
    journey: [
      {
        date: "12 August 2018",
        title: "Launch",
        description:
          "Parker Solar Probe launched from Cape Canaveral."
      },
      {
        date: "During its journey",
        title: "Venus gravity assists",
        description:
          "The spacecraft used Venus flybys to change its orbit and move closer to the Sun."
      },
      {
        date: "2021",
        title: "First corona crossing",
        description:
          "Parker became the first spacecraft to fly through the Sun's corona."
      },
      {
        date: "Repeated close approaches",
        title: "Solar measurements",
        description:
          "The spacecraft collects measurements of particles, magnetic fields and solar wind close to the Sun."
      }
    ],
    destinationActivity:
      "Parker does not land on the Sun. It repeatedly flies close to the Sun and passes through its outer atmosphere while protected by a heat shield.",
    instruments: [
      "FIELDS – measures electric and magnetic fields.",
      "SWEAP – measures solar wind electrons, protons and alpha particles.",
      "WISPR – captures images of the solar corona and inner heliosphere.",
      "ISʘIS – studies energetic particles."
    ],
    data: [
      "Solar wind speed and particle measurements.",
      "Magnetic and electric field readings.",
      "Images of structures in the corona.",
      "Measurements of energetic particles near the Sun."
    ],
    discoveries: [
      "Directly sampled the Sun's corona.",
      "Observed structures and changes in the solar wind.",
      "Provided new information about the processes that heat and shape the corona."
    ],
    outcome:
      "The spacecraft achieved its historic corona-crossing milestone and continues its planned solar science mission. Check NASA's mission page for the latest operational status.",
    image: "",
    official: "https://science.nasa.gov/mission/parker-solar-probe/"
  },
  {
    id: 7,
    name: "Europa Clipper",
    agency: "NASA",
    destination: "Jupiter's moon Europa",
    launchDate: "14 October 2024",
    vehicle: "Falcon Heavy",
    category: "Ongoing",
    emoji: "🪐",
    result: "En route to Jupiter",
    resultType: "info",
    currentStatus: "Cruise phase – planned arrival in the Jupiter system in 2030",
    purpose:
      "To investigate whether Jupiter's icy moon Europa has conditions that could support life beneath its frozen surface.",
    objectives: [
      "Study Europa's ice shell.",
      "Investigate the subsurface ocean.",
      "Analyse surface composition.",
      "Study Europa's geology and atmosphere.",
      "Assess whether Europa has conditions suitable for life."
    ],
    journey: [
      {
        date: "14 October 2024",
        title: "Launch",
        description:
          "Falcon Heavy launched Europa Clipper from Kennedy Space Center."
      },
      {
        date: "During cruise",
        title: "Interplanetary journey",
        description:
          "The spacecraft travels through the Solar System and uses planned gravity-assist manoeuvres."
      },
      {
        date: "2030 – planned",
        title: "Jupiter arrival",
        description:
          "The spacecraft is planned to enter orbit around Jupiter."
      },
      {
        date: "After arrival",
        title: "Europa flybys",
        description:
          "It will make repeated close flybys of Europa to collect scientific measurements."
      }
    ],
    destinationActivity:
      "Europa Clipper will not land on Europa. It will fly past the moon repeatedly and use its instruments to study its surface, ice shell and possible ocean.",
    instruments: [
      "EIS – captures images of Europa's surface.",
      "E-THEMIS – measures surface temperature.",
      "Europa-UVS – studies ultraviolet light and gases.",
      "Radar for Europa Assessment and Sounding – investigates the ice shell.",
      "MASPEX – analyses gases around Europa."
    ],
    data: [
      "Detailed images of Europa's surface.",
      "Measurements of surface temperature and composition.",
      "Information about the ice shell and possible ocean.",
      "Observations of gases and particles around Europa."
    ],
    discoveries: [
      "Its major scientific discoveries are still ahead because the spacecraft has not yet reached Europa.",
      "Its observations will help scientists assess Europa's habitability."
    ],
    outcome:
      "The spacecraft successfully launched. The Europa science investigation has not yet begun at its destination. No discovery of life has been made by this mission.",
    image: "",
    official: "https://science.nasa.gov/mission/europa-clipper/"
  }
];

const filters = ["All", "Past", "Ongoing"];

function SpaceMissions() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedMission, setSelectedMission] = useState(missions[0]);

  const filteredMissions = useMemo(() => {
    return missions.filter((mission) => {
      const matchesFilter =
        activeFilter === "All" || mission.category === activeFilter;

      const searchText = search.toLowerCase();
      const matchesSearch =
        mission.name.toLowerCase().includes(searchText) ||
        mission.agency.toLowerCase().includes(searchText) ||
        mission.destination.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const selectMission = (mission) => {
    setSelectedMission(mission);
    document
      .getElementById("mission-report")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="missions-page">
      <section className="missions-hero">
        <div className="missions-hero-content">
          <span className="missions-eyebrow">COSMOVERSE • SPACE EXPLORATION</span>
          <h1>Space Missions</h1>
          <p>
            Every launch has a purpose. Explore why spacecraft are launched,
            what happens during their journey, what they discover and whether
            their missions achieve their goals.
          </p>
          <a href="#mission-list" className="missions-explore-btn">
            Explore Missions <span>↓</span>
          </a>
        </div>
        <div className="missions-hero-visual" aria-hidden="true">
          <span>🚀</span>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
        </div>
      </section>

      <section className="mission-intro">
        <div>
          <span className="section-kicker">BEYOND EARTH</span>
          <h2>Discover the story behind every mission</h2>
          <p>
            A space mission is more than a rocket launch. It is a journey of
            planning, engineering, exploration, scientific experiments and
            discoveries.
          </p>
        </div>
        <div className="mission-intro-note">
          <span>💡</span>
          <p>
            Select any mission to explore its complete journey and scientific
            report.
          </p>
        </div>
      </section>

      <section className="mission-browser" id="mission-list">
        <div className="section-heading">
          <div>
            <span className="section-kicker">MISSION DATABASE</span>
            <h2>Explore Missions</h2>
          </div>
          <span className="mission-count">
            {filteredMissions.length} missions
          </span>
        </div>

        <div className="mission-controls">
          <div className="mission-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search mission, agency or destination..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>

          <div className="mission-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mission-card-grid">
          {filteredMissions.map((mission) => (
            <button
              type="button"
              key={mission.id}
              className={`mission-card ${
                selectedMission.id === mission.id ? "selected" : ""
              }`}
              onClick={() => selectMission(mission)}
            >
              <div className="mission-card-top">
                <span className="mission-card-emoji">{mission.emoji}</span>
                <span className={`mission-status ${mission.resultType}`}>
                  {mission.result}
                </span>
              </div>
              <span className="mission-card-agency">{mission.agency}</span>
              <h3>{mission.name}</h3>
              <p>{mission.destination}</p>
              <div className="mission-card-bottom">
                <span>Launch: {mission.launchDate}</span>
                <span className="mission-card-arrow">↗</span>
              </div>
            </button>
          ))}
        </div>

        {filteredMissions.length === 0 && (
          <div className="mission-empty">
            <span>🔭</span>
            <h3>No missions found</h3>
            <p>Try another mission name, agency or destination.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveFilter("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {selectedMission && (
        <section className="mission-report" id="mission-report">
          <div className="report-heading">
            <div>
              <span className="section-kicker">COMPLETE MISSION REPORT</span>
              <h2>
                {selectedMission.emoji} {selectedMission.name}
              </h2>
              <p>
                {selectedMission.agency} · {selectedMission.destination}
              </p>
            </div>
            <span
              className={`mission-status large ${selectedMission.resultType}`}
            >
              {selectedMission.result}
            </span>
          </div>

          <div className="report-overview">
            <div className="overview-item">
              <span>🚀</span>
              <div>
                <small>Launch date</small>
                <strong>{selectedMission.launchDate}</strong>
              </div>
            </div>
            <div className="overview-item">
              <span>🛰️</span>
              <div>
                <small>Launch vehicle</small>
                <strong>{selectedMission.vehicle}</strong>
              </div>
            </div>
            <div className="overview-item">
              <span>📍</span>
              <div>
                <small>Destination</small>
                <strong>{selectedMission.destination}</strong>
              </div>
            </div>
            <div className="overview-item">
              <span>📡</span>
              <div>
                <small>Mission category</small>
                <strong>{selectedMission.category}</strong>
              </div>
            </div>
          </div>

          <article className="report-section purpose-section">
            <span className="report-number">01</span>
            <div>
              <h3>Why was this mission launched?</h3>
              <p>{selectedMission.purpose}</p>
            </div>
          </article>

          <article className="report-section">
            <span className="report-number">02</span>
            <div>
              <h3>Main mission objectives</h3>
              <ul className="report-list">
                {selectedMission.objectives.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <article className="report-section">
            <span className="report-number">03</span>
            <div>
              <h3>What happened after launch?</h3>
              <p className="section-description">
                Follow the spacecraft's journey from launch to its destination.
              </p>
              <div className="mission-timeline">
                {selectedMission.journey.map((event, index) => (
                  <div className="timeline-item" key={index}>
                    <div className="timeline-marker">{index + 1}</div>
                    <div className="timeline-content">
                      <span>{event.date}</span>
                      <h4>{event.title}</h4>
                      <p>{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="report-section">
            <span className="report-number">04</span>
            <div>
              <h3>What happened at the destination?</h3>
              <p>{selectedMission.destinationActivity}</p>
            </div>
          </article>

          <article className="report-section">
            <span className="report-number">05</span>
            <div>
              <h3>Scientific instruments used</h3>
              <p className="section-description">
                These instruments help the spacecraft observe and measure its
                surroundings.
              </p>
              <ul className="report-list">
                {selectedMission.instruments.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <article className="report-section data-section">
            <span className="report-number">06</span>
            <div>
              <h3>What information did it send to Earth?</h3>
              <p className="section-description">
                Spacecraft send measurements, images and engineering
                information to mission teams on Earth.
              </p>
              <div className="report-chip-grid">
                {selectedMission.data.map((item, index) => (
                  <div className="report-chip" key={index}>
                    <span>📡</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="report-section">
            <span className="report-number">07</span>
            <div>
              <h3>Discoveries and scientific results</h3>
              <ul className="report-list discovery-list">
                {selectedMission.discoveries.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          <article className="report-section outcome-section">
            <span className="report-number">08</span>
            <div>
              <h3>Was the mission successful?</h3>
              <p>{selectedMission.outcome}</p>
              <div className="outcome-status">
                <span>Current status</span>
                <strong>{selectedMission.currentStatus}</strong>
              </div>
            </div>
          </article>

          <div className="official-source">
            <span>🔗</span>
            <div>
              <strong>Explore the official mission source</strong>
              <p>Read more information from the responsible space agency.</p>
              <a
                href={selectedMission.official}
                target="_blank"
                rel="noreferrer"
              >
                Visit official mission page ↗
              </a>
            </div>
          </div>
        </section>
      )}

      <section className="mission-ending">
        <span>🌌</span>
        <h2>Every mission expands our understanding of the universe.</h2>
        <p>
          Explore the questions scientists ask, the technology they build and
          the discoveries that bring us closer to the unknown.
        </p>
      </section>
    </div>
  );
}

export default SpaceMissions;
