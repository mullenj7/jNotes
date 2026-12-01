import React, { useEffect, useContext, useState } from 'react'
import { Box, List, ListItemButton, ListItemText, Stack } from '@mui/material'
import MiniNote from '../../Notes/MiniNote'

const NoteList = ({ notes, setNoteIndex, noteIndex, enableSave, setLeaveNoteDialogOpen, setNextNoteIndex, initialNoteValue, searchText }) => {

    const handleListItemClick = (index) => {
        if (!enableSave) {
            setNoteIndex(index)
        }
        else {
            setNextNoteIndex(index)
            setLeaveNoteDialogOpen(true)
        }
    };


    return (
        <Box style={{ overflow: 'auto', m: 0, p: 0 }}>
            <List sx={{ m: 0, p: 0 }}>
                {
                    notes && notes.length > 0 &&
                    notes.sort((a, b) => new Date(b.LastUpdated) - new Date(a.LastUpdated)).map((n, i) => {
                        return (
                            <MiniNote note={n} handleClick={() => { handleListItemClick(i) }} index={i} selectedIndex={noteIndex} key={`note-list-item-${i}`}
                                initialNoteValue={n.content ? JSON.parse(n.content) : initialNoteValue} searchText={searchText} />
                        )
                    })
                }
            </List>
        </Box>
    )
}

export default NoteList