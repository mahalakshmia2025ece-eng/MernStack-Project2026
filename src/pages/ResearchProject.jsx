
import React, { useCallback, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';

import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle
} from '../components/ui/card';

const API = 'http://localhost:1100/api/research/';
const SOCKET_URL = 'http://localhost:1100';

const ResearchProject = () => {

    const [projects, setProjects] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [editing, setEditing] = useState(false);

    const [connected, setConnected] = useState(false);

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    });

    const fetchProjects = useCallback(async () => {
        try {
            const res = await axios.get(API, getConfig());
            setProjects(res.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    }, []);

    useEffect(() => {

        fetchProjects();

        const token = localStorage.getItem('token');

        const socket = io(SOCKET_URL, {
            auth: {
                token
            }
        });

        socket.on('connect', () => {
            console.log('Socket Connected:', socket.id);
            setConnected(true);
        });

        socket.on('research:changed', () => {
            console.log('Research projects updated');
            fetchProjects();
        });

        socket.on('connect_error', (error) => {
            console.log('Socket Error:', error.message);
            setConnected(false);
        });

        socket.on('disconnect', () => {
            setConnected(false);
        });

        return () => {
            socket.disconnect();
        };

    }, [fetchProjects]);

    const handleAddOrEdit = async (e) => {
        e.preventDefault();

        try {
            const data = { title, description };

            if (editing) {
                await axios.put(
                    `${API}${editing}`,
                    data,
                    getConfig()
                );
            } else {
                await axios.post(API, data, getConfig());
            }

            setTitle('');
            setDescription('');
            setEditing(false);

            await fetchProjects();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleEdit = (project) => {
        setTitle(project.title);
        setDescription(project.description);
        setEditing(project._id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, getConfig());
            await fetchProjects();
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleCompleted = async (project) => {
        try {
            const newStatus =
                project.status === 'Completed'
                    ? 'In Progress'
                    : 'Completed';

            await axios.put(
                `${API}${project._id}`,
                { status: newStatus },
                getConfig()
            );

            await fetchProjects();

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const cancelEdit = () => {
        setEditing(false);
        setTitle('');
        setDescription('');
    };

    return (
        <div className="p-4 space-y-5">

            <div>
                <h1 className="text-3xl font-bold">
                    Research Project Manager
                </h1>
                <br/>
                <p className="text-sm text-gray-500 mt-2">
                    {connected
                        ? '🟢 Live updates connected'
                        : 'Connecting to live updates...'}
                </p>
                <br/>
            </div>

            <form onSubmit={handleAddOrEdit} className="space-y-3">
                <br/>
                <Label>Project Title :</Label>
                <br/>
                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter Project Title"
                    required
                />
                <br/>
                <br/>
                <Label>Description :</Label>
                <br/>
                <textarea
                    className="w-full border rounded-md p-2 min-h-24"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter Project Description"
                    required
                />
                <br/>
                <div className="flex gap-2">
                    <br/>
                    <Button type="submit" variant="outline">
                        {editing ? 'Update' : 'Add Project'}
                    </Button>

                    {editing && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </Button>
                    )}

                </div>
            <br/>
            </form>
            
            <div className="space-y-4">
                    
                <h2 className="text-xl font-semibold">
                    All Research Projects
                </h2>
                <br/>
                {projects.map((project) => (

                    <Card key={project._id}>
                        
                        <CardHeader>
                            <br/>
                            <CardTitle>
                                {project.title}
                            </CardTitle>

                            <CardAction>
                                <br/>
                                <span className="text-sm">
                                    {project.status}
                                </span>

                            </CardAction>

                        </CardHeader>

                        <CardContent>

                            <p>{project.description}</p>

                            <p className="text-sm text-gray-500 mt-3">
                                {project.isOwner
                                    ? 'Your Project'
                                    : 'Created by another user'}
                            </p>
                            <br/>
                            {project.isOwner && (
                                
                                <div className="flex gap-2 mt-4">

                                    <Button
                                        variant="outline"
                                        onClick={() => handleCompleted(project)}
                                    >
                                        {project.status === 'Completed'
                                            ? 'Mark In Progress'
                                            : 'Mark Completed'}
                                    </Button>

                                    <Button
                                        variant="outline"
                                        onClick={() => handleEdit(project)}
                                    >
                                        🛠️ Edit
                                    </Button>

                                    <Button
                                        variant="outline"
                                        onClick={() => handleDelete(project._id)}
                                    >
                                        🗑️ Delete
                                    </Button>

                                </div>

                            )}

                        </CardContent>
                    <br/>
                    </Card>

                ))}

                {projects.length === 0 && (
                    <p>No research projects available.</p>
                )}
            <br/>
            </div>
            <br/>
        </div>
        
    );
};

export default ResearchProject;
