import React, { useEffect } from 'react';
import { Layout } from '../../components/layouts';
import { login, logout, } from '../../db/auth';
const HomeScreen = () => {
    useEffect(() => {

    }, [])
    return <Layout>
        <button onClick={login}>Login</button>
        <button onClick={logout}>LogOut</button>
    </Layout>;
};

export default HomeScreen;
