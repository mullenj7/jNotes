import React, { useEffect, useContext, useState } from 'react'
import { Box, IconButton, TextField, Dialog, Drawer, Tooltip, Button } from '@mui/material'
import { styled, useTheme } from '@mui/material/styles';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddIcon from '@mui/icons-material/Add';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import Note from '../../components/Notes/Note'
import NoteList from '../../components/Lists/NoteList'
import { UserContext } from '../../context/UserContext'
import ConfirmationDialog from '../../components/Dialogs/ConfirmationDialog';
import FullscreenNotePage from '../../components/Dialogs/FullscreenNotePage';
import { MaximizeTwoTone } from '@mui/icons-material';

const Home = () => {
    const theme = useTheme();

    const { checkUserDetails, userDetails, getAllNotes, userNotes, saveNote, updateNoteDetails, deleteUserNote, userSignedIn } = useContext(UserContext);
    const initialNoteValue = [{ "type": "paragraph", "children": [{ "text": "" }] }]
    const intialNote = { content: JSON.stringify(initialNoteValue) }
    const MAX_NOTES = 50;
    const [noteIndex, setNoteIndex] = useState(0);
    const [selectedNote, setSelectedNote] = useState(intialNote)
    const [newNoteState, setNewNoteState] = useState({})
    const [deleteNoteDialogOpen, setDeleteNoteDialogOpen] = useState(false)
    const [fullscreenSearchText, setFullScreenSearchText] = useState('')
    const [maxNotesDialogOpen, setMaxNotesDialogOpen] = useState(false)
    const [enableSave, setEnableSave] = useState(false)
    const [leaveNoteDialogOpen, setLeaveNoteDialogOpen] = useState(false)
    const [leaveNewNoteDialogOpen, setLeaveNewNoteDialogOpen] = useState(false)
    const [nextNoteIndex, setNextNoteIndex] = useState(0)
    const [drawerOpen, setDrawerOpen] = useState(true)
    const [fullScreenNotesDialogOpen, setFullScreenNotesDialogOpen] = useState(false)
    const [newNoteDialogOpen, setNewNoteDialogOpen] = useState(false)
    const [userNotSignedInDialogOpen, setUserNotSignedInDialogOpen] = useState(false)


    const handleSaveNote = async (editorNote, title, favourite) => {
        if (!userSignedIn) {
            setUserNotSignedInDialogOpen(true)
            return
        }
        if (selectedNote && selectedNote.id) {
            handleUpdateNote(editorNote, title, favourite)
        }
        else handleCreateNote(editorNote, title, favourite)
    }

    const handleUpdateNote = async (editorNote, title, favourite) => {
        const body = {
            title: title,
            content: JSON.stringify(editorNote.children),
            favourite: favourite
        }
        await updateNoteDetails(selectedNote.id, body)
        await getAllNotes()
    }


    const handleCreateNote = async (editorNote, title, favourite) => {
        const body = {
            title: title,
            content: JSON.stringify(editorNote.children),
            favourite: favourite
        }
        await saveNote(body)
        await getAllNotes()
        setNewNoteDialogOpen(false)
        setNoteIndex(0)
    }

    const handleDeleteNote = async () => {
        await deleteUserNote(selectedNote.id)
        const notes = await getAllNotes();
        setDeleteNoteDialogOpen(false)
        if (notes.length > 1 && noteIndex > 1) {
            setNoteIndex(noteIndex - 1)
        }
        else setNoteIndex(0)
    }

    const handleClickAddNote = () => {
        //setSelectedNote({})
        if (userNotes.length >= MAX_NOTES) {
            setMaxNotesDialogOpen(true);
        }
        else setNewNoteDialogOpen(true)
    }

    const handleCloseDialog = () => {
        if (!enableSave) {
            setNewNoteState({})
            setNewNoteDialogOpen(false)
        }
        else setLeaveNewNoteDialogOpen(true)
    }

    useEffect(() => {
        checkUserDetails();
    }, [])


    useEffect(() => {
        if (userNotes.length > 0) {
            //console.log(userNotes[0])
            setSelectedNote((userNotes[noteIndex]))
        }
        else setSelectedNote(intialNote)
    }, [noteIndex, userNotes])

    useEffect(() => {
        if (userDetails && userDetails.email) {
            getAllNotes();
        }
    }, [userDetails])


    return (
        <>
            <Box sx={{ display: 'flex', flexGrow: 1, justifyContent: 'flex-start', flexDirection: 'row', py: { lg: 1, xl: 5 }, height: '70vh', filter: newNoteDialogOpen || fullScreenNotesDialogOpen ? 'blur(2px)' : 'none', }}>
                <Box sx={{ bgcolor: theme.palette.background.paper, width: drawerOpen ? '20%' : '5%', display: 'flex', flexDirection: 'column', mr: drawerOpen ? 1 : 0 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', backgroundColor: theme.palette.background.default }}>
                        {drawerOpen ?
                            <>
                                <Button variant='outlined' fullWidth onClick={() => { setFullScreenNotesDialogOpen(true); }}>Browse Notes</Button>
                                {userNotes.length > 0 && <Tooltip title={'Add Note'}>
                                    <IconButton onClick={() => { handleClickAddNote(); }}>
                                        <AddIcon fontSize="small" sx={{ border: 2, borderRadius: '15%' }} />
                                    </IconButton>
                                </Tooltip>
                                }
                                <Tooltip title={'Hide Notes'}>
                                    <IconButton onClick={() => { setDrawerOpen(!drawerOpen); }}>
                                        <ChevronLeftIcon fontSize="small" sx={{}} />
                                    </IconButton>
                                </Tooltip>
                            </>
                            :
                            <Tooltip title={'Show Notes'}>
                                <IconButton onClick={() => { setDrawerOpen(!drawerOpen) }}>
                                    <ChevronRightIcon fontSize="small" sx={{ p: 0, m: 0, }} />
                                </IconButton>
                            </Tooltip>}
                    </Box>
                    {/* <Collapse orientation='horizontal' in={drawerOpen} > */}
                    {drawerOpen &&
                        (
                            userNotes.length > 0 ?
                                <NoteList notes={userNotes} setNoteIndex={setNoteIndex} noteIndex={noteIndex} enableSave={enableSave} setLeaveNoteDialogOpen={setLeaveNoteDialogOpen} setNextNoteIndex={setNextNoteIndex}
                                    initialNoteValue={initialNoteValue} />
                                : <Box></Box>
                        )

                    }
                    {/* </Collapse> */}

                </Box>
                <Box sx={{ width: drawerOpen ? '80%' : '95%', display: 'flex', flexDirection: 'column', backgroundColor: theme.palette.background.paper }}>
                    {!newNoteDialogOpen &&
                        <Note handleSave={handleSaveNote} userNotes={userNotes} selectedNote={selectedNote} setSelectedNote={setSelectedNote} initialNoteValue={initialNoteValue} setDeleteNoteDialogOpen={setDeleteNoteDialogOpen} enableSave={enableSave} setEnableSave={setEnableSave} />}
                </Box>
            </Box>
            <Dialog open={newNoteDialogOpen} onClose={() => { handleCloseDialog() }} fullWidth maxWidth='md' sx={{}}>
                <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, height: '70vh', justifyContent: 'flex-start',p:0.5 }}>
                    <Note handleSave={handleCreateNote} selectedNote={newNoteState} setSelectedNote={setNewNoteState} initialNoteValue={initialNoteValue} isNewNote={true} enableSave={enableSave}
                        setEnableSave={setEnableSave} />
                </Box>
            </Dialog>
            <Dialog open={fullScreenNotesDialogOpen} onClose={() => { setFullScreenSearchText(''); setFullScreenNotesDialogOpen(false) }} fullWidth maxWidth='lg' sx={{}}>
                <FullscreenNotePage notes={userNotes} setNoteIndex={setNoteIndex} noteIndex={noteIndex} enableSave={enableSave} setNextNoteIndex={setNextNoteIndex}
                    initialNoteValue={initialNoteValue} searchText={fullscreenSearchText} setSearchText={setFullScreenSearchText} setFullScreenNotesDialogOpen={setFullScreenNotesDialogOpen} />
            </Dialog>
            <ConfirmationDialog title={'Unsaved Changes'} body={'Are you sure you want to leave without saving?'} closeText={'Cancel'} submitText={'Yes'}
                onSubmit={() => { setNewNoteState({}); setLeaveNewNoteDialogOpen(false); setNewNoteDialogOpen(false) }} dialogOpen={leaveNewNoteDialogOpen} onClose={() => { setLeaveNewNoteDialogOpen(false) }} />
            <ConfirmationDialog title={'Unsaved Changes'} body={'Are you sure you want to leave without saving?'} closeText={'Cancel'} submitText={'Yes'}
                onSubmit={() => { setNoteIndex(nextNoteIndex); setLeaveNoteDialogOpen(false) }} dialogOpen={leaveNoteDialogOpen} onClose={() => { setLeaveNoteDialogOpen(false) }} />
            <ConfirmationDialog title={'Delete Note'} body={'Are you sure you want to delete this note?'} closeText={'Cancel'} submitText={'Delete'}
                onSubmit={() => { handleDeleteNote() }} dialogOpen={deleteNoteDialogOpen} onClose={() => { setDeleteNoteDialogOpen(false) }} />
            <ConfirmationDialog title={'Note Limit'} body={'You have reached the maximum note limit. Delete some notes to make room.'} submitText={'Okay'}
                onSubmit={() => { setMaxNotesDialogOpen(false) }} dialogOpen={maxNotesDialogOpen} onClose={() => { setMaxNotesDialogOpen(false) }} />
            <ConfirmationDialog title={'Sign In Required'} body={'You must be signed in to save notes'} submitText={'Okay'} onSubmit={() => { setUserNotSignedInDialogOpen(false) }}
                dialogOpen={userNotSignedInDialogOpen} onClose={() => { setUserNotSignedInDialogOpen(false) }} />

        </>

    )
}

export default Home