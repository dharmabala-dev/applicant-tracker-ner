import React from 'react';
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid';
import { Link } from 'react-router-dom';
import { stringReducer } from '../../utils';

function OverflowTooltip({
    title,
    length,
    fontSize,
    color,
    width,
    position,
    clickHandle,
    marginBottom,
    fontFamily,
    height
}) {
    return (
        <Tooltip
            sx={{ color: theme => theme.palette.text.primary }}
            interactive="true"
            placement={position || 'top'}
            title={title?.length > length ? title : ''}
        >
            <Grid
                sx={{
                    height: height || null,
                    width: width || null,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    fontSize: fontSize || '14px',
                    color: color || (theme => theme.palette.text.primary),
                    fontFamily: fontFamily || 'DM Sans',
                    userSelect: color === 'transparent' ? 'none' : 'auto',
                    marginBottom: marginBottom || null
                }}
                onClick={clickHandle}
            >
                {stringReducer(title, length)}
            </Grid>
        </Tooltip>
    );
}

export default OverflowTooltip;
