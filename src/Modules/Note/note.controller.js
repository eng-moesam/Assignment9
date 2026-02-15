import express from 'express';
import * as noteService from './note.service.js';
import auth from '../../Middleware/auth.middleware.js';

const noteRouter = express.Router();

// 1.
noteRouter.post('/', auth, async (req, res, next) => {
    try {
        await noteService.createNote(req.user._id, req.body);
        res.json({ message: "Note created" });
    } catch (error) {
        next(error)
    }
});

// 2.
noteRouter.patch('/:id', auth, async (req, res, next) => {
    try {

        if (req.params.id === 'all') return next();

        const note = await noteService.updateNote(req.user._id, req.params.id, req.body);
        res.json({ message: "updated", note });
    }

    catch (error) {
        next(error)
    }
});

// 3.
noteRouter.put('/replace/:id', auth, async (req, res, next) => {
    try {
        const note = await noteService.replaceNote(req.user._id, req.params.id, req.body);
        res.json({ message: "replaced", note });
    }
    catch (error) {
        next(error)
    }
});

// 4.
noteRouter.patch('/all/titles', auth, async (req, res, next) => {
    try {
        const result = await noteService.updateAllTitles(req.user._id, req.body.title);
        res.json({ message: "All notes updated", result });
    }
    catch (error) {
        next(error)
    }
});

// 5.
noteRouter.delete('/:id', auth, async (req, res, next) => {
    try {
        if (req.params.id === 'all') {
            return noteService.deleteAllNotes(req.user._id).then(() => res.json({ message: "Deleted" })).catch(e => res.json({ message: e.message }));
        }

        const note = await noteService.deleteNote(req.user._id, req.params.id);
        res.json({ message: "Note deleted", note });
    }
    catch (error) {
        next(error)
    }
});

// 6.
noteRouter.get('/paginate-sort', auth, async (req, res, next) => {
    try {
        const { page , limit  } = req.query;
        const notes = await noteService.getNotesWithPaginted(req.user._id, parseInt(page), parseInt(limit));
        res.json({ notes });
    
    } catch (error) {
        next(error)
    }
});

// 7.
noteRouter.get('/:id', auth, async (req, res, next) => {
    if (['aggregate', 'note-by-content', 'note-with-user', 'paginate-sort'].includes(req.params.id)) {
        return next('route');
    }

    try {
        const note = await noteService.getNoteById(req.user._id, req.params.id);
        return res.json(note);
    } catch (error) {
        next(error)
    }
});

// 8.
noteRouter.get('/note-by-content', auth, async (req, res, next) => {
    try {
        const { content } = req.query;
        const notes = await noteService.getNoteByContent(req.user._id, content);
        return res.json({ notes });
    }
    catch (error) {
        next(error)
    }
});

// 9. 
noteRouter.get('/note-with-user', auth, async (req, res, next) => {
    try {
        const notes = await noteService.getNotesWithUserPopulate(req.user._id);
        return res.json(notes);
    }
    catch (error) {
        next(error)
    }
});

// 10.
noteRouter.get('/aggregate', auth, async (req, res, next) => {
    try {
        const notes = await noteService.getNotesWithAggregation(req.user._id, req.query.title);
        return res.json(notes);
    }
    catch (error) {
        next(error)
    }
});

// 11.
noteRouter.delete('/', auth, async (req, res, next) => {
    try {
        await noteService.deleteAllNotes(req.user._id);
        res.json({ message: "Deleted" });
    }
    catch (error) {
        next(error)
    }
});

export default noteRouter;