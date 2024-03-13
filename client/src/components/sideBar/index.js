import React, { useState } from 'react';
import { Paper, Grid, Typography } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import './style.css';
import HomeIcon from '../../assets/icons/home.svg';
import UploadIcon from '../../assets/icons/upload.svg';
import Icon from '../iconButton';
import routes from '../../constants/routes.json';

const DetachedSidebar = () => {
    // Below styled route is hard coded and must be changed to a location value coming from local storage or url
    const styledRoute = 'Home';
    const [selected, setSelected] = useState(styledRoute);

    const navigate = useNavigate();

    const checkSelected = page => {
        const pageText = page?.slice(1);
        const isSelected = selected === pageText || selected?.startsWith(pageText);
        return isSelected;
    };
    const onClickHandler = (value, path) => {
        console.log("value", value);
        setSelected(value);
        navigate(path);
    };

    return (
        <Paper square className="sidebar" data-testid="navbar"
            sx={{
                background: '#8c1cea',
                boxShadow: '1px 1px 5px 1px rgba(0,0,0,0.2)',
                margin: '5vh 10px 5vh 20px',
                borderRadius: '8px',
                zIndex: 111
            }}>
            <Grid container mt={2} justifyContent='center' flexDirection='column' alignItems='center'>
                <Grid
                    id="homepage"
                    elevation={0}
                    className={!checkSelected(routes?.HOME) ? 'iconActive' : 'iconSelected'}
                    marginTop={2}
                    pt={0.3}
                    onClick={() => onClickHandler('Home', routes?.HOME)}
                    sx={{ cursor: 'pointer' }}
                >
                    <Icon
                        padding="1px 0px 0px 0px"
                        className="iconProp"
                        src={HomeIcon}
                        status={selected === 'Home' ? 'active' : ''}
                        alt="homeIcon"
                        type="pointer"
                        clickHandler={() => {
                            console.log("Hello");
                        }}
                    />
                </Grid>
                <Grid
                    id="uploadpage"
                    elevation={0}
                    className={!checkSelected(routes?.UPLOAD) ? 'iconActive' : 'iconSelected'}
                    marginTop={2}
                    pt={0.3}
                    onClick={() => onClickHandler('Upload', routes?.UPLOAD)}
                    sx={{ cursor: 'pointer' }}
                >
                    <Icon
                        padding="1px 0px 0px 0px"
                        className="iconProp"
                        src={UploadIcon}
                        status={selected === 'Upload' ? 'active' : ''}
                        alt="uploadIcon"
                        type="pointer"
                        clickHandler={() => {
                            console.log("Hello");
                        }}
                    />
                </Grid>
            </Grid>
        </Paper>
    );
};

export default DetachedSidebar;
