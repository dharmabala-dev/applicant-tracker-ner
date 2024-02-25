import React from 'react';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import MicrosoftLogo from '../../assets/icons/microsoftLogo.svg';

function Login() {
    return (
        <React.Fragment>
            <Grid container>
                <Grid item xs={6} sx={{ background: '#8c1cea', height: '100vh' }}>

                </Grid>
                <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Button
                        variant="outlined"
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

export default Login