import React from 'react';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import {
    useMsal,
} from "@azure/msal-react";
import Typography from '@mui/material/Typography';
import MicrosoftLogo from '../../assets/icons/microsoftLogo.svg';
import { loginRequest } from '../../authConfig';
import { useNavigate } from 'react-router';
import Icon from "../../components/iconButton";
import AppLogo from '../../assets/icons/brandLogoWhite.svg'
import { login } from '../../services/apis';

function Login() {
    const { instance } = useMsal();
    const navigate = useNavigate();
    let activeAccount;

    if (instance) {
        activeAccount = instance.getActiveAccount();
    }

    const addUser = (username, email) => {
        const bodyParameters = {
            username: username,
            email: email
        };
        login(bodyParameters).then((res) => {
            if (res) {
                localStorage.setItem('TOKEN', res?.data);
            }
        });
    };

    const handleSignIn = () => {
        instance
            .loginPopup({
                ...loginRequest,
                redirectUri: "/Home",
            })
            .then((res) => {
                if (res) {
                    addUser(res?.account?.name, res?.account?.username);
                    navigate("/Home");
                }
            })
            .catch((error) => console.log(error));
    };

    return (
        <React.Fragment>
            <Grid container>
                <Grid item xs={12} sx={{
                    background: '#8c1cea',
                    flexDirection: 'column', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                    <Box
                        sx={{
                            fontSize: "30px",
                            display: "flex",
                            justifyContent: "center",
                            cursor: "pointer",
                        }}
                    >
                        <Icon
                            padding="1px 0px 0px 0px"
                            className="iconProp"
                            src={AppLogo}
                            display='flex'
                            status="active"
                            alt="App Logo"
                            type="pointer"
                        />
                    </Box>
                    <Typography fontSize={18} color='#FFF' textAlign='center'>
                        Streamline Talent Discovery, Elevate Your Recruitment!
                    </Typography>
                    <Button
                        variant="outlined"
                        onClick={handleSignIn}
                        sx={{
                            justifyContent: 'flex-start',
                            padding: '15px 20px',
                            width: '270px',
                            height: '37px',
                            textTransform: 'none',
                            position: 'relative',
                            top: '40px',
                            fontSize: '15px',
                            // border: '1.3px solid #777',
                            borderRadius: '3px',
                            // color: '#000',
                            background: '#edf7fc',
                            fontFamily: 'DM Sans',
                            ":hover": {
                                // border: '1.3px solid #84cdee',
                                background: '#D0DFFF'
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
