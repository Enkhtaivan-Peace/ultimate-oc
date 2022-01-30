import React from 'react';
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { Container } from '@mui/material';
import { Layout } from '../../components/layouts';
import GoogleIcon from '@mui/icons-material/Google';
import FacebookIcon from '@mui/icons-material/Facebook';
import { Box } from '@mui/material';
import { IconButton } from '../../components/parts';
import { loginUser } from '../../store/user/user-thunk';
const RegisterScreen = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    let userState = useSelector(state => state.userState)
    const { user } = userState

    const signUpUser = (type) => {
        loginUser()
        navigate('/')
    }
    return <Layout>
        <Container maxWidth="lg" sx={{ marginTop: '100px' }}>
            <Box sx={{ display: 'flex', justifyItems: 'center', justifyContent: 'center' }}>
                <IconButton Icon={GoogleIcon} text={'Google хаягаар бүртгүүлэх'} onClick={() => signUpUser()} />
                <span style={{ margin: '5px 10px' }}>эсвэл</span>
                <IconButton Icon={FacebookIcon} text={'Facebook хаягаар нэвтрэх'} onClick={() => signUpUser('facebook')} />
            </Box>
        </Container>
    </Layout>;
};

export default RegisterScreen;
