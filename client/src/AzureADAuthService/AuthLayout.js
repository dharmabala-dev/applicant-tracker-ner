import React from 'react'
import {
    useMsal,
} from "@azure/msal-react";

import { loginRequest } from "../authConfig";
import { Button } from '@mui/material';

//
import Routes from '../Routes';

export default function AuthLayout() {

    const { instance } = useMsal();
    let activeAccount;

    if (instance) {
        activeAccount = instance.getActiveAccount();
    }

    const handleLoginPopup = () => {

        instance
            .loginPopup({
                ...loginRequest,
                redirectUri: "",
            })
            .catch((error) => console.log(error));
    };

    const handleLogoutPopup = () => {
        instance
            .logoutPopup({
                mainWindowRedirectUri: "/Home", // redirects the top level app after logout
                account: instance.getActiveAccount(),
            })
            .catch((error) => console.log(error));
    };

    const handleclick = () => {
        if (activeAccount) {
            handleLogoutPopup();
        }
        else {
            handleLoginPopup();
        }
    }

    return (
        <>
            <div style={{
                float: 'right'
            }}>
                <Button
                    variant="contained"
                    disableElevation
                    onClick={handleclick}
                    sx={{
                        marginTop: 1,
                        marginRight: 1,
                        bgcolor: "violet"
                    }}
                >
                    {activeAccount ? activeAccount.name : "Sign in"}
                </Button>
            </div>
            <Routes />
        </>
    )
}




