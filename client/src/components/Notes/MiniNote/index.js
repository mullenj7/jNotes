import React, { useEffect, useState, useMemo, useCallback } from 'react'
import { Box, Card, CardContent, Typography, CardHeader, Button, Divider, Grid, ListItemButton } from '@mui/material'
import { useTheme } from '@mui/material/styles';
import { Slate, withReact, Editable } from "slate-react"
import { withHistory } from 'slate-history'
import { Editor, Node, Transforms, createEditor, select } from 'slate'



const MiniNote = ({ note, handleClick, index, selectedIndex, initialNoteValue, searchText = '', isFullscreen = false }) => {

    const theme = useTheme();

    const editor = useMemo(() => withHistory(withReact(createEditor())), [])
    const [showNote, setShowNote] = useState(true)
    const [date, setDate] = useState('')
    const dateOptions = {
        year: "numeric",
        month: "long",
        day: "numeric",
    };


    useEffect(() => {
        if (note.content) {
            const content = JSON.parse(note.content)
            editor.children = content
            editor.onChange()
        }
        if (note.LastUpdated) {
            const d = new Date(note.LastUpdated)
            setDate(d.toLocaleDateString("en-GB", dateOptions))
        }
    }, [note])

    useEffect(() => { // filter by search text
        setShowNote(false)
        const allText = editor.children // get all text in note
            .map((node) => Editor.string(editor, [], { from: [editor.children.indexOf(node)] }) || Node.string(node))
            .join('').toLowerCase()
        if ((note.title && note.title.toLowerCase().includes(searchText.toLowerCase())) || allText.includes(searchText.toLowerCase())) {
            setShowNote(true)
        }
        else setShowNote(false)

    }, [searchText])



    return (
        <Grid size={4} sx={{ display: ((searchText !== '' && showNote === true) || (searchText === '')) ? 'auto' : 'none', }}>
            <Card sx={{ m: 1, display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', bgcolor: theme.palette.primary.main, overflow: 'hidden', p: 0, boxShadow: 1 }}>
                <ListItemButton sx={{
                    p: 0, m: 0, '&[data-active]': {
                        backgroundColor: 'white',
                        '&:hover': {
                            backgroundColor: 'action.selectedHover',
                        },
                    },
                }} autoFocus={selectedIndex === index ? true : false} onClick={() => handleClick()}
                    data-active={selectedIndex === index ? '' : undefined}

                >
                    <CardContent sx={{ bgcolor: 'transparent', m: 1, p: 0, overflow: 'hidden', height: 200, display: 'flex', flexDirection: 'column', width: '100%', justifyContent: 'flex-start' }}>
                        <Typography variant='subtitle2' gutterBottom sx={{ color: 'text.secondary', }}>
                            {note.title}
                        </Typography>
                        <Typography variant='subtitle2' sx={{ color: 'text.secondary', mb: 1.5, fontWeight: 600, }}>
                            {(date)}
                        </Typography>
                        {/* <Divider  sx={{width:'80%'}}></Divider> */}
                        <Slate editor={editor} initialValue={initialNoteValue}>
                            <Editable readOnly autoFocus={false} renderText={({ attributes, children, text }) => {
                                return (
                                    <span {...attributes} className="custom-text">
                                        <Typography variant='body2'>{children}</Typography>
                                    </span>
                                )
                            }}
                                style={{ outline: 'none', padding: 0, margin: 0, }}
                            />
                        </Slate>
                    </CardContent>
                </ListItemButton>
            </Card>
        </Grid>
    )
}

export default MiniNote