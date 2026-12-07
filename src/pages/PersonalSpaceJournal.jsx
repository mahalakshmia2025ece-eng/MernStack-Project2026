
import React, { useEffect, useState } from 'react';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { io } from 'socket.io-client';
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle
} from '../components/ui/card';
import axios from 'axios';

const PersonalSpaceJournal = () => {

    const [journals, setJournals] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("");
    const [editing, setEditing] = useState(false);

    const API = 'http://localhost:1100/api/journals/';

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    });

    const fetchJournals = async () => {
        try {
            const res = await axios.get(API, getConfig());
            setJournals(res.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {

        fetchJournals();

        const socket = io('http://localhost:1100', {
            auth: {
                token: localStorage.getItem('token')
            }
        });

        socket.on('connect', () => {
            console.log('Journal Socket Connected:', socket.id);
        });

        socket.on('connect_error', (error) => {
            console.log('Journal Socket Error:', error.message);
        });

        socket.on('journal:changed', (data) => {
            console.log('Journal Event Received:', data);
            fetchJournals();
        });

        return () => {
            socket.disconnect();
        };

    }, []);

    const handleAddOrEdit = async (e) => {
        e.preventDefault();

        try {
            const data = { title, content, category };

            if (editing) {
                await axios.put(`${API}${editing}`, data, getConfig());
            } else {
                await axios.post(API, data, getConfig());
            }

            await fetchJournals();

            setTitle("");
            setContent("");
            setCategory("");
            setEditing(false);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleEdit = (journal) => {
        setTitle(journal.title);
        setContent(journal.content);
        setCategory(journal.category);
        setEditing(journal._id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, getConfig());
            await fetchJournals();
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleCompleted = async (journal) => {
        try {
            const newStatus =
                journal.status === "Completed"
                    ? "In Progress"
                    : "Completed";

            await axios.put(
                `${API}${journal._id}`,
                { status: newStatus },
                getConfig()
            );

            await fetchJournals();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleCancel = () => {
        setEditing(false);
        setTitle("");
        setContent("");
        setCategory("");
    };

    return (
        <div className="min-h-screen p-4 md:p-8">

            <div className="max-w-4xl mx-auto space-y-8">

                <div className="text-center space-y-2">

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Personal Space Journal
                    </h1>

                    <p className="text-muted-foreground">
                        Record your thoughts, discoveries and space research.
                    </p>

                </div>

                <Card className="w-full">

                    <CardHeader>
                        <CardTitle>
                            {editing ? "Update Journal" : "Create New Journal"}
                        </CardTitle>
                    </CardHeader>

                    <CardContent>

                        <form onSubmit={handleAddOrEdit} className="space-y-5">

                            <div className="space-y-2">
                                <Label>Title</Label>

                                <Input
                                    type="text"
                                    placeholder="Enter Journal Title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Content</Label>

                                <textarea
                                    className="w-full border rounded-md p-3 min-h-36 bg-background"
                                    placeholder="Write your space journal..."
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Category</Label>

                                <Input
                                    type="text"
                                    placeholder="Astronomy, Physics, Galaxies..."
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="flex flex-wrap gap-3">

                                <Button type="submit" variant="outline">
                                    {editing ? "Update Journal" : "Add Journal"}
                                </Button>

                                {editing && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </Button>
                                )}

                            </div>

                        </form>

                    </CardContent>

                </Card>

                <div className="space-y-5">

                    <h2 className="text-2xl font-semibold">
                        My Journals
                    </h2>

                    {journals.length === 0 ? (

                        <Card>
                            <CardContent className="py-10 text-center">
                                <p className="text-muted-foreground">
                                    No journals found. Start writing your first journal!
                                </p>
                            </CardContent>
                        </Card>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {journals.map((journal) => (

                                <Card key={journal._id}>

                                    <CardHeader>

                                        <CardTitle>
                                            {journal.title}
                                        </CardTitle>

                                        <CardAction>

                                            <Button
                                                variant="outline"
                                                onClick={() => handleCompleted(journal)}
                                            >
                                                {journal.status === "Completed"
                                                    ? "Completed"
                                                    : "In Progress"}
                                            </Button>

                                        </CardAction>

                                    </CardHeader>

                                    <CardContent className="space-y-4">

                                        <p className="whitespace-pre-wrap break-words">
                                            {journal.content}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            Category: {journal.category}
                                        </p>

                                        <div className="flex flex-wrap gap-3">

                                            <Button
                                                variant="outline"
                                                onClick={() => handleEdit(journal)}
                                            >
                                                🛠️ Edit
                                            </Button>

                                            <Button
                                                variant="outline"
                                                onClick={() => handleDelete(journal._id)}
                                            >
                                                🗑️ Delete
                                            </Button>

                                        </div>

                                    </CardContent>

                                </Card>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default PersonalSpaceJournal;
