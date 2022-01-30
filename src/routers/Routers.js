import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ContactScreen, CoursesScreen, HomeScreen, LoginScreen, RegisterScreen } from '../screens'

const Routers = () => {
    return (
        <Routes>
            <Route path='/contact' element={<ContactScreen />} />
            <Route path='/register' element={<RegisterScreen />} />
            <Route path='/login' element={<LoginScreen />} />
            <Route path='/courses' element={<CoursesScreen />} />
            <Route exact path='/' element={<HomeScreen />} />
        </Routes>
    )
};

export default Routers;
