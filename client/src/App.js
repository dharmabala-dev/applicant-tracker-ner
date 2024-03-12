import * as React from 'react'
import Routes from './Routes';

//Auth Import
import {
    MsalProvider
} from "@azure/msal-react";


const App = ({ instance }) => {
    return (
        <MsalProvider instance={instance}>
            <Routes />
        </MsalProvider>
    );
};

export default App









