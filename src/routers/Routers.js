import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CoursesScreen, HomeScreen } from '../screens'
const Routers = () => {
    return (
        <Routes>
            <Route path='/courses' element={<CoursesScreen />} />
            <Route exact path='/' element={<HomeScreen />} />
        </Routes>
    )
};

export default Routers;
