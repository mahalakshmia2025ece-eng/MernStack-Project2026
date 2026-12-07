
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import AuthenticationPage from "./Auth/AuthenticationPage";
import Dashboard from './components/Dashboard'

import Home from './pages/Home'
import Search from './pages/Search'
import About from './pages/About'
import Contact from './pages/Contact'
import Profile from './pages/Profile'

import SolarSystem from './pages/SolarSystem'
import Planets from './pages/Planets'
import Galaxies from './pages/Galaxies'
import BlackHoles from './pages/BlackHoles'
import SpaceMissions from './pages/SpaceMissions'
import PhysicsLibrary from './pages/PhysicsLibrary'
import LatestDiscoveries from './pages/LatestDiscoveries'
import QuantumPhysics from './pages/QuantumPhysics'
import PersonalSpaceJournal from './pages/PersonalSpaceJournal'
import ResearchProject from './pages/ResearchProject'
import PlanetAI from './components/PlanetAI';
import './App.css'

const App = () => {
  return (
    <Routes>

        <Route path="/" element={<AuthenticationPage />} />

        <Route path="/dashboard" element={<Dashboard />}>

        <Route index element={<Home />} />

        <Route path="search" element={<Search />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="profile" element={<Profile />} />

        <Route path="solar-system" element={<SolarSystem />} />
        <Route path="planets" element={<Planets />} />
        <Route path="galaxies" element={<Galaxies />} />
        <Route path="black-holes" element={<BlackHoles />} />
        <Route path="space-missions" element={<SpaceMissions />} />
        <Route path="physics-library" element={<PhysicsLibrary />} />
        <Route path="latest-discoveries" element={<LatestDiscoveries />} />
        <Route path="personal-journal" element={<PersonalSpaceJournal />} />
        <Route path="research-projects" element={<ResearchProject />} />
        <Route path="planetai" element={<PlanetAI />} />
        <Route path="quantum-physics" element={<QuantumPhysics />} />

      </Route>

      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  )
}

export default App
