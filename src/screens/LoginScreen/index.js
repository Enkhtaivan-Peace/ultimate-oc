import { Box, Container } from '@mui/material';
import React from 'react';
import { Layout } from '../../components/layouts';
import { IconButton } from '../../components/parts';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import { loginUser } from '../../store/user/user-thunk';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom'
const LoginScreen = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const loginGoogle = () => {
        dispatch(loginUser())
        navigate('/')
    }
    return <Layout>
        <Container maxWidth="lg" sx={{ marginTop: '100px' }}>
            <Box sx={{ display: 'flex', justifyItems: 'center', justifyContent: 'center' }}>
                <IconButton Icon={GoogleIcon} text={'Google - ээр нэвтрэх'} onClick={loginGoogle} />
                <span style={{ margin: '5px 10px' }}>эсвэл</span>
                <IconButton Icon={FacebookIcon} text={'Facebook - ээр нэвтрэх'} />
            </Box>
        </Container>
    </Layout>;
};

export default LoginScreen;
