import React, { useEffect } from 'react';
import { Container, Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import FlipMove from 'react-flip-move';
import { Layout } from '../../components/layouts';
import Post from '../../components/units/post';

const HomeScreen = () => {
    let dispatch = useDispatch()
    let productState = useSelector(state => state.productState)
    const { products, isLoading } = productState
    console.log(`products:`, products)
    return (
        <Layout>
            <Container sx={{ width: 1, marginTop: '30px' }}>
                <Grid container spacing={2} >
                    {
                        products && products.length > 0 && products.map((product, index) => (
                            <Post key={index} data={product} />
                        ))
                    }
                </Grid>
            </Container>
        </Layout>
    );
};

export default HomeScreen;
