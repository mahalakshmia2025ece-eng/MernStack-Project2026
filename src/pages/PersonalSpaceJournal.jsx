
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

const PersonalSpaceJournal = () => {

    const [journals, setJournals] = useState([])
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [category, setCategory] = useState("")
    const [editing, setEditing] = useState(false)

    const API = 'http://localhost:1100/api/journals/'

    const getConfig = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    })

    useEffect(() => {
        fetchJournals()
    }, [])

    const fetchJournals = async () => {
        try {
            const res = await axios.get(API, getConfig())
            setJournals(res.data)
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    const handleAddOrEdit = async (e) => {
        e.preventDefault()

        try {
            const data = { title, content, category }

            if (editing) {
                await axios.put(`${API}${editing}`, data, getConfig())
            } else {
                await axios.post(API, data, getConfig())
            }

            await fetchJournals()

            setTitle("")
            setContent("")
            setCategory("")
            setEditing(false)

        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    const handleEdit = (journal) => {
        setTitle(journal.title)
        setContent(journal.content)
        setCategory(journal.category)
        setEditing(journal._id)
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, getConfig())
            fetchJournals()
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    const handleCompleted = async (journal) => {
        try {
            const newStatus = journal.status === "Completed"
                ? "In Progress"
                : "Completed"

            await axios.put(
                `${API}${journal._id}`,
                { status: newStatus },
                getConfig()
            )

            fetchJournals()
        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    return (
        <div className="p-4 space-y-4">

            <h1 className="text-3xl font-bold">
                Personal Space Journal
            </h1>
            <br />
            <form onSubmit={handleAddOrEdit} className="space-y-2">

                <Label>Title :</Label>
                <br/>
                <Input
                    type="text"
                    placeholder="Enter Journal Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br />
                <br />
                <Label>Content :</Label>
                <br/>
                <textarea
                    className="w-full border rounded-md p-3 min-h-28"
                    placeholder="Write your space journal..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                />
                <br />
                <br />

                <Label>Category :</Label>
                <br/>
                <Input
                    type="text"
                    placeholder="Astronomy, Physics, Galaxies..."
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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
                            setContent("")
                            setCategory("")
                        }}
                    >
                        Cancel
                    </Button>
                )}

            </form>
            <br />
            {journals.map((journal) => (

                <Card key={journal._id}>

                    <CardHeader>

                        <CardTitle>
                            {journal.title}
                        </CardTitle>

                        <CardAction>
                            <Button
                                onClick={() => handleCompleted(journal)}
                                variant="outline"
                            >
                                {journal.status === "Completed"
                                    ? "Completed"
                                    : "InProgress"}
                            </Button>
                        </CardAction>

                    </CardHeader>

                    <CardContent>

                        <p>{journal.content}</p>

                        <br />

                        <p>Category: {journal.category}</p>

                        <br />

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

                    </CardContent>

                </Card>

            ))}

        </div>
    )
}

export default PersonalSpaceJournal
