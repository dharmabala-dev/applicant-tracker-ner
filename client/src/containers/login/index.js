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

    const addUser = () => {

    };

    const handleSignIn = () => {
        instance
            .loginPopup({
                ...loginRequest,
                redirectUri: "/Home",
            })
            .then((res) => {
                console.log("Res:", res);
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
                            height: '37px',
                            textTransform: 'none',
                            fontSize: '15px',
                            // border: '1.3px solid #777',
                            borderRadius: '3px',
                            // color: '#000',
                            fontFamily: 'DM Sans',
                            ":hover": {
                                // border: '1.3px solid #84cdee',
                                background: '#edf7fc'
                            }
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
