import React, { useState, useContext } from 'react';
import { BrowserRouter } from "react-router-dom";
import {
    AppBar, Box, Toolbar, IconButton, ButtonBase, Container,
    Typography, MenuItem, Menu, Divider, Link, Button

} from '@mui/material';
import { useTheme } from '@mui/material/styles'
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import BoltIcon from '@mui/icons-material/Bolt';

import AppAppBar from '../AppBar';
import { UserContext } from '../../context/UserContext';
import ConfirmationDialog from '../Dialogs/ConfirmationDialog'


function AppComponent({ children, signOut, user, }) {
    const theme = useTheme()

    return (

        <BrowserRouter>
            <AppLayoutComponent children={children} />
            <Box sx={{ bgcolor: theme.palette.background.paper, display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end', mt: 2 }}>
                {/* <Typography variant='subtitle2' sx={{ color: theme.palette.text.gray }}>
                 
                </Typography> */}
                <Box sx={{ p: 10 }}>
                    <Typography variant='subtitle2' sx={{ color: theme.palette.text.secondary }}>
                        {`Contact: `}
                    </Typography>
                    <Typography variant='subtitle2' sx={{ color: theme.palette.text.gray }}>
                        {` jasonmullen189@gmail.com`}
                    </Typography>
                </Box>
            </Box>
        </BrowserRouter>
    );
}

function AppLayoutComponent({ children }) {

    const { userSignedIn, userDetails, setUserSignedIn, loading } = useContext(UserContext)
    const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)
    const navigate = useNavigate();
    const theme = useTheme()


    const handleSignOut = () => {
        localStorage.clear()
        setUserSignedIn(false)
        setLogoutDialogOpen(false)
        navigate('/home', { replace: true });
    }

    return <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', }}>
        <AppAppBar userDetails={userDetails} setLogoutDialogOpen={setLogoutDialogOpen} />
        <Container
            maxWidth="xl"
            component="main"
            sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, }}
        >
            {loading ?
                <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', alignItems: 'center' }}>
                    <CircularProgress aria-label="Loading…" />
                </Box> :
                <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', }}>
                    {children}
                </Box>
            }
        </Container>
        <ConfirmationDialog title={'Log Out'} body={'Are you sure you want to log out?'} submitText={'Yes'}
            onSubmit={() => { handleSignOut() }} closeText={'Cancel'} dialogOpen={logoutDialogOpen} onClose={() => { setLogoutDialogOpen(false) }} />
    </Box>
}


export default AppComponent;