
import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Search.css'

const searchData = [
  {
    title: 'Solar System',
    category: 'Solar System',
    description: 'Explore the Sun, planets, dwarf planets and other objects in our Solar System.',
    path: '/dashboard/solar-system',
    icon: '☀️',
    keywords: 'sun planets mercury venus earth mars jupiter saturn uranus neptune'
  },
  {
    title: 'Planets',
    category: 'Planets',
    description: 'Discover the eight planets, their atmosphere, moons, temperature and facts.',
    path: '/dashboard/planets',
    icon: '🪐',
    keywords: 'mercury venus earth mars jupiter saturn uranus neptune'
  },
  {
    title: 'Galaxies',
    category: 'Galaxies',
    description: 'Explore galaxies, their formation, structure and different types.',
    path: '/dashboard/galaxies',
    icon: '🌌',
    keywords: 'milky way andromeda spiral elliptical irregular stars'
  },
  {
    title: 'Black Holes',
    category: 'Black Holes',
    description: 'Understand how black holes form, their structure and gravitational effects.',
    path: '/dashboard/black-holes',
    icon: '⚫',
    keywords: 'event horizon singularity gravity accretion disk sagittarius m87'
  },
  {
    title: 'Space Missions',
    category: 'Space Missions',
    description: 'Discover space missions, their objectives, launch history and achievements.',
    path: '/dashboard/space-missions',
    icon: '🚀',
    keywords: 'nasa isro chandrayaan apollo voyager james webb artemis'
  },
  {
    title: 'Physics Library',
    category: 'Physics',
    description: 'Learn mechanics, thermodynamics, electromagnetism, relativity and quantum physics.',
    path: '/dashboard/physics-library',
    icon: '⚛️',
    keywords: 'quantum physics relativity energy force motion gravity'
  },
  {
    title: 'Latest Discoveries',
    category: 'Discoveries',
    description: 'Explore recent space discoveries, research and scientific observations.',
    path: '/dashboard/latest-discoveries',
    icon: '🔭',
    keywords: 'research telescope asteroid stars discoveries science'
  }
]

const categories = [
  'All',
  'Solar System',
  'Planets',
  'Galaxies',
  'Black Holes',
  'Space Missions',
  'Physics',
  'Discoveries'
]

const Search = () => {
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredResults = useMemo(() => {
    const searchText = query.toLowerCase().trim()

    return searchData.filter(item => {
      const matchesCategory =
        activeCategory === 'All' ||
        item.category === activeCategory

      const searchableText =
        `${item.title} ${item.category} ${item.description} ${item.keywords}`.toLowerCase()

      const matchesSearch =
        searchText === '' ||
        searchableText.includes(searchText)

      return matchesCategory && matchesSearch
    })
  }, [query, activeCategory])

  const clearSearch = () => {
    setQuery('')
    setActiveCategory('All')
  }

  return (
    <div className="search-page">

      <section className="search-hero">
        <p className="search-eyebrow">COSMOVERSE DISCOVERY CENTER</p>

        <h1>Explore the Universe</h1>

        <p>
          Search for planets, galaxies, black holes, space missions
          and fascinating physics concepts.
        </p>

        <div className="search-input-box">
          <span className="search-icon">🔍</span>

          <input
            type="text"
            placeholder="Search planets, galaxies, missions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {query && (
            <button
              className="search-clear"
              onClick={() => setQuery('')}
            >
              ✕
            </button>
          )}
        </div>

        <p className="search-hint">
          Try searching: Mars, Black Holes, NASA, Quantum Physics
        </p>
      </section>

      
      <section className="search-content">

        <div className="search-section-heading">
          <div>
            <h2>Discover Topics</h2>
            <p>Explore information by category</p>
          </div>

          <span className="search-count">
            {filteredResults.length} Results
          </span>
        </div>

        <div className="search-categories">
          {categories.map(category => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? 'search-category active'
                  : 'search-category'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="search-results">

          {filteredResults.length > 0 ? (
            filteredResults.map(item => (
              <div
                className="search-result-card"
                key={item.title}
                onClick={() => navigate(item.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(item.path)
                }}
              >
                <div className="result-icon">
                  {item.icon}
                </div>

                <div className="result-information">
                  <span className="result-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <span className="result-explore">
                    Explore more →
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="search-empty">
              <span>🔭</span>
              <h3>No Results Found</h3>
              <p>
                We couldn't find anything matching "{query}".
                Try another keyword or category.
              </p>

              <button onClick={clearSearch}>
                Clear Search
              </button>
            </div>
          )}

        </div>

      </section>

      <footer className="search-footer">
        Explore the Universe, Understand the Unknown. 🌌
      </footer>

    </div>
  )
}

export default Search
