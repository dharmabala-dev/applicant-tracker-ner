import * as React from 'react'
import { Route } from 'react-router-dom'
import Search from './components/Search'
import Profile from './components/Profile'
import Backenddata from './components/Backenddata'
import Upload from './components/Upload'
import CandidatesTable from './components/CandidatesTable'
import DetachedSidebar from './components/sideBar';
import Routes from './Routes';

//Auth Import
import {
    MsalProvider,
    AuthenticatedTemplate,
    useMsal,
    UnauthenticatedTemplate,
} from "@azure/msal-react";
import AuthLayout from './AzureADAuthService/AuthLayout'

const MainContent = () => {

    const { instance } = useMsal();
    const activeAccount = instance.getActiveAccount();
    return (
        <div className="App">
            <AuthenticatedTemplate>
                {console.log(activeAccount)}
                {activeAccount ? (
                    <div>
                        {/* {activeAccount.idTokenClaims} */}
                        <h1>Logged in</h1>
                    </div>
                ) : null}
            </AuthenticatedTemplate>
            <UnauthenticatedTemplate>
                <h5 className="card-title">
                    Please sign-in to see your profile information.
                </h5>
            </UnauthenticatedTemplate>
        </div>
    );
};

const App = ({ instance }) => {
    return (
        <MsalProvider instance={instance}>
            <AuthLayout>
                <MainContent />
            </AuthLayout>
        </MsalProvider>
    );
};

export default App









