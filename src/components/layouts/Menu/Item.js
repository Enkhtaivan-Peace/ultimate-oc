import React from 'react';
import { Button, Box } from '@mui/material';
import { NavLink } from 'react-router-dom';
import './Item.css'
const Item = ({ item, onClick }) => {
    const onClickMenuItem = (to) => {
        onClick()
    }
    return (
        <NavLink to={item.to} style={{ paddingLeft: '10px', paddingRight: '10px' }} className={({ isActive }) => isActive ? 'activeThisLink' : ''}>
            <Button
                onClick={() => onClickMenuItem(item.to)}
                sx={{ my: 2, color: 'white', display: 'block', }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {item.Icon} <span style={{ marginLeft: '10px' }}>{item.name}</span>
                </Box>
            </Button>
        </NavLink>
    )
};

export default Item;
