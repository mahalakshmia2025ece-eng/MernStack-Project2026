
import React, { useEffect, useState } from 'react'
import { Label } from '../components/ui/label'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle
} from '../components/ui/card'
import axios from 'axios'

const ResearchProject = () => {

    const [projects, setProjects] = useState([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [editing, setEditing] = useState(false)

    const API = 'http://localhost:1100/api/research/'

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    })

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        try {
            const res = await axios.get(API, getConfig())
            setProjects(res.data)
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    const handleAddOrEdit = async (e) => {
        e.preventDefault()

        try {
            const data = { title, description }

            if (editing) {
                await axios.put(`${API}${editing}`, data, getConfig())
            } else {
                await axios.post(API, data, getConfig())
            }

            await fetchProjects()

            setTitle("")
            setDescription("")
            setEditing(false)

        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    const handleEdit = (project) => {
        setTitle(project.title)
        setDescription(project.description)
        setEditing(project._id)
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, getConfig())
            fetchProjects()
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    const handleCompleted = async (project) => {
        try {
            const newStatus = project.status === "Completed"
                ? "In Progress"
                : "Completed"

            await axios.put(
                `${API}${project._id}`,
                { status: newStatus },
                getConfig()
            )

            fetchProjects()
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    return (
        <div className="p-4 space-y-4">

            <h1 className="text-3xl font-bold">
                Research Project Manager
            </h1>
            <br />
            <form onSubmit={handleAddOrEdit} className="space-y-2">

                <Label>Project Title :</Label>
                <br />
                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter Project Title"
                    required
                />

                <br />
                <br />
                <Label>Description :</Label>
                <br />
                <textarea
                    className="w-full border rounded-md p-2 min-h-24"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter Project Description"
                    required
                />

                <br />
                <br />
                <Button type="submit" variant="outline">
                    {editing ? "Update" : "Add"}
                </Button>

                {editing && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                            setEditing(false)
                            setTitle("")
                            setDescription("")
                        }}
                    >
                        Cancel
                    </Button>
                )}

            </form>
            <br />
            {projects.map((project) => (
                <Card key={project._id}>

                    <CardHeader>
                        <CardTitle>
                            {project.title}
                        </CardTitle>

                        <CardAction>
                            <Button
                                onClick={() => handleCompleted(project)}
                                variant="outline"
                            >
                                {project.status === "Completed"
                                    ? "Completed"
                                    : "InProgress"}
                            </Button>
                        </CardAction>
                    </CardHeader>

                    <CardContent>
                        <p>{project.description}</p>

                        <br />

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
                    </CardContent>

                </Card>
            ))}

        </div>
    )
}

export default ResearchProject
