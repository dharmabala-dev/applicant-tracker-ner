import React from 'react';
import PropTypes from 'prop-types';
import { Grid } from '@mui/material';

function SearchResult(props) {
    return (
        <React.Fragment>
            <Grid container>
                <Grid item xs={12}>
                    Results page Hello
                </Grid>
            </Grid>
        </React.Fragment>
    )
}

SearchResult.propTypes = {}

export default SearchResult
