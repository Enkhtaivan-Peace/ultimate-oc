import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { ResponsiveMenu } from '..';

const MainLayout = ({ children, title, description }) => {
    return <>
        <CssBaseline />
        <Box sx={{ flexGrow: 1 }}>
            <ResponsiveMenu />
            <Grid container spacing={2} rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 1 }}>
                {children}
            </Grid>
        </Box>

    </>;
};

export default MainLayout;
