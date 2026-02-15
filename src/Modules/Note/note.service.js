import noteModel from '../../DB/Models/Note.Model.js';

export async function createNote(userId, data) {
    return await noteModel.create({ ...data, userId });
}

export async function updateNote(userId, noteId, data) {
    const note = await noteModel.findOne({ _id: noteId });
    if (!note) {
        throw new Error("Note not found");

    }
    if (note.userId.toString() !== userId.toString()) {

        throw new Error("You are not the owner");
    }

    return await noteModel.findByIdAndUpdate(noteId, data, { new: true });
}

export async function replaceNote(userId, noteId, data) {
    const note = await noteModel.findOne({ _id: noteId });
    if (!note) {
        throw new Error("Note not found");
    }

    if (note.userId.toString() !== userId.toString()) {

        throw new Error("You are not the owner");
    }

    note.title = data.title;
    note.content = data.content;
    return await note.save();
}

export async function updateAllTitles(userId, newTitle) {
    const result = await noteModel.updateMany({ userId }, { title: newTitle });
    if (result.matchedCount === 0) {
        throw new Error("No note found");
    }
    return result;
}

export async function deleteNote(userId, noteId) {
    const note = await noteModel.findOne({ _id: noteId });
    if (!note) {
        throw new Error("Note not found");
    }
    if (note.userId.toString() !== userId.toString()) { throw new Error("You are not the owner"); }

    return await noteModel.findByIdAndDelete(noteId);
}

export async function getNotesWithPaginted(userId, page, limit) {
    const skip = (page - 1) * limit;
    return await noteModel.find({ userId }).sort({ createdAt: -1 }).skip(skip).limit(limit);
}

export const getNoteById = async (userId, noteId) => {
    const note = await noteModel.findById(noteId);
    if (!note) {
        throw new Error("Note not found");
    }
    if (note.userId.toString() !== userId.toString()) { throw new Error("You are not the owner"); }
    return note;
}


export const getNoteByContent = async (userId, content) => {
    const notes = await noteModel.find({
        userId,
        content: { $regex: content, $options: 'i' }
    });
    if (!notes.length) {
        throw new Error("No note found");
    }
    return notes;
};


export const getNotesWithUserPopulate = async (userId) => {
    return await noteModel.find({ userId })
        .select('title userId createdAt')
        .populate('userId', 'email');
};

export async function getNotesWithAggregation(userId, titleSearch) {
    const match = { userId };
    if (titleSearch) {

        match.title = titleSearch;
    }

    return await noteModel.aggregate([
        { $match: match },
        {
            $lookup: {
                from: "users",
                localField: "userId",
                foreignField: "_id",
                as: "user"
            }
        },
        {
            $project: {
                title: 1, userId: 1, createdAt: 1,
                "user.name": 1, "user.email": 1
            }
        }
    ]);
}

export const deleteAllNotes = async (userId) => {
    return await noteModel.deleteMany({ userId });
};