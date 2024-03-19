import React from 'react';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import {
    useMsal,
} from "@azure/msal-react";
import Typography from '@mui/material/Typography';
import MicrosoftLogo from '../../assets/icons/microsoftLogo.svg';
import { loginRequest } from '../../authConfig';
import { useNavigate } from 'react-router';

function Login() {
    const { instance } = useMsal();
    const navigate = useNavigate();
    let activeAccount;

    if (instance) {
        activeAccount = instance.getActiveAccount();
    }
    const handleSignIn = () => {
        instance
            .loginPopup({
                ...loginRequest,
                redirectUri: "/Home",
            })
            .then(() => {
                navigate("/Home");
            })
            .catch((error) => console.log(error));
    };

    return (
        <React.Fragment>
            <Grid container>
                <Grid item xs={6} sx={{ background: '#8c1cea', height: '100vh' }}>

                </Grid>
                <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Button
                        variant="outlined"
                        onClick={handleSignIn}
                        sx={{
                            justifyContent: 'flex-start',
                            padding: '15px 20px',
                            width: '270px',
                            height: '40px',
                            textTransform: 'none',
                            borderRadius: '5px'
                        }}>
                        <img
                            src={MicrosoftLogo}
                            style={{ margin: '0px 30px 0px 0px ' }}
                        />
                        Sign in with Microsoft
                    </Button>
                </Grid>
            </Grid>
        </React.Fragment>
    )
}

export default Login;
