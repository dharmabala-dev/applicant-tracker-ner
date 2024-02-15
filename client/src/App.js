import * as React from 'react'
import { Routes, Route } from 'react-router-dom'
import Search from './components/Search'
import Profile from './components/Profile'
import Backenddata from './components/Backenddata'
import Upload from './components/Upload'
import CandidatesTable from './components/CandidatesTable'

function App() {
	// return <Search />;

	return (
		<Routes>
			<Route path="/" element={<Search />} />
			<Route path="/profile" element={<Profile />} />
			<Route path="/backend" element={<Backenddata />} />
			<Route path="/upload" element={<Upload />} />
			<Route path="/table" element={<CandidatesTable />} />
		</Routes>
	)
}

export default App
