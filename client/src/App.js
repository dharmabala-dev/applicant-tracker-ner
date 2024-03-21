import * as React from 'react'
import { ThemeProvider } from '@mui/material/styles';
import Routes from './Routes';
import theme from './constants/theme';

//Auth Import
import {
    MsalProvider
} from "@azure/msal-react";


const App = ({ instance }) => {
    return (
        <ThemeProvider theme={theme}>
            <MsalProvider instance={instance}>
                <Routes />
            </MsalProvider>
        </ThemeProvider>
    );
};

export default App









