import React, { useEffect, useState, } from 'react'
import { Box, Card, TextField, Grid, Divider, IconButton, Tooltip, InputAdornment, ButtonBase } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import GradeIcon from '@mui/icons-material/Grade';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import NoteList from '../../Lists/NoteList'
import MiniNote from '../../Notes/MiniNote'
import { gray, brand } from '../../../utils/theme/themePrimitives';


const FullscreenNotePage = ({ notes, noteIndex, initialNoteValue, searchText, enableSave, setNoteIndex, setFullScreenNotesDialogOpen, setSearchText, }) => {

    const [favouriteEnabled, setFavouriteEnabled] = useState(false)
    const [sortBy, setSortBy] = useState(false)

    const handleListItemClick = (index) => {
        setNoteIndex(index)
        setFullScreenNotesDialogOpen(false)
        setSearchText('')
    };


    return (
        <Card sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', height: '95vh',}}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', pt: 4, pb: 6, flexGrow: 1, width: '45%' }}>
                    <TextField placeholder='Search...' size='small' fullWidth sx={{}} value={searchText} onChange={(event) => { setSearchText(event.target.value); }} slotProps={{
                        htmlInput: { maxLength: 30 }, input: searchText ? {
                            endAdornment: (
                                <ButtonBase position="end" sx={{
                                    p: '3px', m: 0, outline: 'none', border: 0, borderRadius: '50%',
                                    '&:hover': {
                                        backgroundColor: gray[100],
                                    },
                                    '&:active': {
                                        backgroundColor: gray[200],
                                    },
                                }} onClick={() => { setSearchText('') }}>
                                    <CloseIcon fontSize='small' sx={{ m: 0 }} />
                                </ButtonBase>
                            ),
                        } : {},
                    }} />
                    <Tooltip title={`Sort By: Date ${!sortBy ? 'Ascending' : 'Descending'}`}>
                        <IconButton onClick={() => setSortBy(!sortBy)} sx={{ ml: 2 }}>
                            {!sortBy ? <ArrowDownwardIcon /> : <ArrowUpwardIcon />}
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={'Show Favourites'}>
                        <IconButton sx={{ color: 'gold', ml: 1 }} onClick={() => { setFavouriteEnabled(!favouriteEnabled) }}>
                            {!favouriteEnabled ? <StarBorderIcon /> : <GradeIcon />}
                        </IconButton>
                    </Tooltip>
                </Box>
                <Divider orientation='horizontal' sx={{ width: '80%', }} />
            </Box>
            <Grid container rowSpacing={2} columnSpacing={4} sx={{ my: 3, mx: 8, overflow: 'auto' }}>
                {
                    notes && notes.length > 0 &&
                    //notes.filter((n) => { return !favouriteEnabled ? n : n.favourite })
                        notes.sort((a, b) => !sortBy ? new Date(b.LastUpdated) - new Date(a.LastUpdated) : new Date(a.LastUpdated) - new Date(b.LastUpdated))
                        .map((n, i) => {
                            if (favouriteEnabled && !n.favourite){
                                return null
                            }
                            const index = !sortBy ? i : (notes.length - i) - 1
                            return (
                                <MiniNote note={n} handleClick={() => { handleListItemClick(index) }} index={index} selectedIndex={noteIndex} key={`fs-note-list-item-${i}`}
                                    initialNoteValue={n.content ? JSON.parse(n.content) : initialNoteValue} searchText={searchText} />
                            )
                        })
                }
            </Grid>
        </Card>
    )
}

export default FullscreenNotePage