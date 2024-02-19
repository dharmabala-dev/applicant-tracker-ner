import * as React from 'react'
import { Route } from 'react-router-dom'
import Search from './components/Search'
import Profile from './components/Profile'
import Backenddata from './components/Backenddata'
import Upload from './components/Upload'
import CandidatesTable from './components/CandidatesTable'
import DetachedSidebar from './components/sideBar';
import Routes from './Routes';

function App() {
	// return <Search />;

	return (
		<React.Fragment>
			<Routes />
		</React.Fragment>
	)
}

export default App
