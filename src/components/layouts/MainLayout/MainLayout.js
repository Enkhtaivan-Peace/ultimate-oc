import React, { useEffect } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { ResponsiveMenu } from '..';
import CustomModal from '../../parts/modal'
import { useDispatch, useSelector } from 'react-redux';

const MainLayout = ({ children, title, description }) => {
    const dispatch = useDispatch()
    const appState = useSelector(state => state.appState)

    return <>
        <CssBaseline />
        <Box sx={{ flexGrow: 1 }}>
            <ResponsiveMenu />
            <Grid container spacing={2} rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 1 }}>
                {children}
                <CustomModal />
            </Grid>
        </Box>

    </>;
};

export default MainLayout;
