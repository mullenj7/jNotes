import React, { useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { Box, AppBar, Toolbar, Button, IconButton, Typography, Menu, Divider, ButtonBase,MenuItem } from '@mui/material';


import Container from '@mui/material/Container';
import PersonIcon from '@mui/icons-material/Person';


const StyledToolbar = styled(Toolbar)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexShrink: 0,
    borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
    backdropFilter: 'blur(24px)',
    border: '1px solid',
    borderColor: (theme.vars || theme).palette.divider,
    backgroundColor: theme.vars
        ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
        : alpha(theme.palette.background.default, 0.4),
    boxShadow: (theme.vars || theme).shadows[1],
    padding: '8px 12px',
}));

export default function AppAppBar({ userDetails, setLogoutDialogOpen }) {

    const theme = useTheme();
    const { pathname } = useLocation();

    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);

    const dropdownOpen = Boolean(anchorEl);

    const handleSignOut = () => {
        setAnchorEl(false)
        setLogoutDialogOpen(true);
    }


    return (
        <AppBar
            position="static"
            //enableColorOnDark
            sx={{
                boxShadow: 0,
                backgroundColor: 'transparent',
                backgroundImage: 'none',
                mt: 'calc(var(--template-frame-height, 0px) + 8px)',
            }}
        >
            <Container maxWidth="xl" sx={{}}>
                <StyledToolbar variant="dense" sx={{ backgroundColor: theme.palette.background.paper }} >
                    <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
                        <ButtonBase onClick={() => { pathname === '/home' ? navigate(0) : navigate('/home', { replace: true }) }} >
                            <Typography variant='h3' sx={{ color: theme.palette.text.primary }}>J</Typography>
                            <Typography variant='h3' sx={{ color: theme.palette.primary.main }}>N</Typography>
                            <Typography variant='h3' sx={{ color: theme.palette.text.primary }}>otes</Typography>
                            {/* <ButtonBase onClick={() => { pathname === '/home' ? navigate(0) : navigate('/home', { replace: true }) }} sx={{ border: 2, p: 0.5, borderRadius: '50%' }} > // app icon 
                                <Typography variant='h3' sx={{ color: 'white' }}>J</Typography>
                                <Typography variant='h3' sx={{ color: theme.palette.primary.main }}>N</Typography>
                            </ButtonBase> */}
                        </ButtonBase>
                    </Box>
                    <Box
                        sx={{
                            display: { xs: 'none', md: 'flex' },
                            gap: 1,
                            alignItems: 'center',
                        }}
                    >
                        {userDetails && userDetails.email ?
                            <>
                                <IconButton
                                    onClick={(event) => setAnchorEl(event.currentTarget)}
                                >
                                    <PersonIcon sx={{}} />
                                </IconButton>
                                <Menu
                                    id="client-settings"
                                    anchorEl={anchorEl}
                                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                    keepMounted
                                    sx={{ p: 0, m: 0 }}
                                    open={dropdownOpen}
                                    onClose={() => setAnchorEl(false)}
                                >
                                    <Typography align="left" sx={{ p: 1 }}>{userDetails.email}</Typography>
                                    <Divider variant="middle" />
                                    <MenuItem sx={{ m: 1 }}
                                        onClick={handleSignOut}>
                                        <Typography align="left" >
                                            {'Log Out'}
                                        </Typography>
                                    </MenuItem>
                                </Menu>
                            </> :
                            <Button color="primary" variant="outlined" size="small" onClick={() => { navigate('/login') }}>
                                Sign in
                            </Button>
                        }
                        {/* <Button color="primary" variant="contained" size="small">
                            Sign up
                        </Button> */}
                        {/* <ColorModeIconDropdown/> */}
                    </Box>

                </StyledToolbar>
            </Container>
        </AppBar>

    );
}