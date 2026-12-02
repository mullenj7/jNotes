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



function AppComponent({ children, signOut, user, }) {
    const theme = useTheme()


    return (
        // <BrowserRouter>
        //     <Box sx={{ minHeight: '100vh' }}>
        //         <AppLayout
        //             children={children}
        //             signOut={signOut}
        //             user={user}
        //         >
        //         </AppLayout>
        //         {/* <Box sx={{ minHeight: 150, display: 'flex', justifyContent: 'space-evenly', alignItems: 'flex-end', pb: 4 }}>
        //             <Typography variant='subtitle2'>
        //                 Test
        //             </Typography>
        //             <Box sx={{}}>
        //                 <Typography variant='subtitle2' sx={{ color: 'white' }}>
        //                     {`Contact: `}
        //                 </Typography>
        //                 <Typography variant='subtitle2' >
        //                     {` jasonmullen189@gmail.com`}
        //                 </Typography>
        //             </Box>

        //         </Box> */}

        //     </Box>
        // </BrowserRouter>

        <BrowserRouter>
            <AppLayoutComponent children={children} />
            <Box sx={{ bgcolor: theme.palette.background.paper, display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-end', mt:2 }}>
                {/* <Typography variant='subtitle2' sx={{ color: theme.palette.text.gray }}>
                 
                </Typography> */}
                <Box sx={{p:10}}>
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
    const navigate = useNavigate();
    const theme = useTheme()


    const handleSignOut = () => {
        localStorage.clear()
        setUserSignedIn(false)
        navigate('/home', { replace: true });
    }

    return <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', }}>
        <AppAppBar userDetails={userDetails} handleUserSignOut={handleSignOut} />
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

    </Box>
}


export default AppComponent;