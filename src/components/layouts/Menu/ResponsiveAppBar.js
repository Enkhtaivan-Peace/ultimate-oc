import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import HomeIcon from '@mui/icons-material/Home';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import AddIcCallIcon from '@mui/icons-material/AddIcCall';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';
import MobileMenu from './MobileMenu';
import Item from './Item';
import { useDispatch, useSelector } from 'react-redux';
import { openModalSuccess } from '../../../store/app/app-actions';
const ResponsiveAppBar = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const userState = useSelector(state => state.userState)
    const { isLoggedIn, user } = userState

    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    const handlePopupMenu = (to) => {
        navigate(to)
        handleCloseUserMenu()
    }
    const handleLogout = () => {
        handleCloseUserMenu()
        dispatch(openModalSuccess({ title: 'Анхаар', body: 'Гарахдаа итгэлтэй байна уу' }))
    }
    const pages = [
        { name: 'Нүүр хуудас', Icon: <HomeIcon />, to: '/' },
        { name: 'Курс хичээл', Icon: <OndemandVideoIcon />, to: '/courses' },
        { name: 'Нэвтрэх', Icon: <LockOpenIcon />, to: '/login' },
        { name: 'Бүртгүүлэх', Icon: <HowToRegIcon />, to: '/register' },
        { name: 'Холбоо барих', Icon: <AddIcCallIcon />, to: '/contact' }
    ];
    if (user) {
        pages.splice(2, 2)
    }
    const settings = [{ name: 'Профайл', to: '/profile' }, { name: 'Миний сургалтууд', to: '/userPurchases' }, { name: 'Гарах', to: '/logout' }];
    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography variant="h6" noWrap component="div" sx={{ mr: 2, display: { xs: 'none', md: 'flex' } }}>
                        Level-up.mn
                    </Typography>
                    <MobileMenu handleOpenNavMenu={handleOpenNavMenu} handleCloseNavMenu={handleCloseNavMenu} anchorElNav={anchorElNav} pages={pages} />
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
                        {pages.map((page, index) => (
                            <Item key={`menu-${index}`} item={page} onClick={handleCloseNavMenu} />
                        ))}
                    </Box>

                    {
                        isLoggedIn &&
                        <>
                            <Box sx={{ flexGrow: 0 }}>
                                <Tooltip title="Open settings">
                                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                        <Avatar alt="Remy Sharp" src={user?.photoURL} />
                                    </IconButton>
                                </Tooltip>
                                <Menu
                                    sx={{ mt: '45px' }}
                                    id="menu-appbar"
                                    anchorEl={anchorElUser}
                                    anchorOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    open={Boolean(anchorElUser)}
                                    onClose={handleCloseUserMenu}
                                >
                                    {settings.map(({ name, to }, index) => (
                                        <MenuItem key={index} onClick={() => name === 'Гарах' ? handleLogout() : handlePopupMenu(to)}>
                                            <Typography textAlign="center">{name}</Typography>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </Box>
                        </>
                    }
                </Toolbar>
            </Container>

        </AppBar>
    );
};
export default ResponsiveAppBar;