
import React, { useEffect, useState } from 'react'
import { Label } from '../components/ui/label'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from '../components/ui/card'
import axios from 'axios'
const DiscoveryApi = () => {

    const [discoveries, setDiscoveries] = useState([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")
    const [editing, setEditing] = useState(false)

    const API = 'http://localhost:1100/api/discoveries/'
    const fetchApi = async () => {
        try {
            const res = await axios.get(API)
            setDiscoveries(res.data.discoveries || [])
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchApi()
    }, [])
    const handleChange = (e) => {
        const { name, value } = e.target

        if (name === "title") setTitle(value)
        if (name === "description") setDescription(value)
        if (name === "category") setCategory(value)
    }
    const clearForm = () => {
        setTitle("")
        setDescription("")
        setCategory("")
        setEditing(false)
    }
    const handleEdit = (discovery) => {
        setTitle(discovery.title)
        setDescription(discovery.description)
        setCategory(discovery.category)
        setEditing(discovery._id)
    }
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`)
            await fetchApi()
        }
        catch (err) {
            console.log(err)
        }
    }
    const handleAddorEdit = async (e) => {
        e.preventDefault()

        const discoveryData = {
            title,
            description,
            category
        }

        try {
            if (editing) {
                await axios.put(`${API}${editing}`, discoveryData)
            }
            else {
                await axios.post(API, discoveryData)
            }

            await fetchApi()
            clearForm()
        }
        catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="p-6 space-y-5">

            <h1 className="text-2xl font-bold">
                CosmoVerse Discoveries
            </h1>

            <form onSubmit={handleAddorEdit} className="space-y-3">

                <div className="space-y-2">
                    <Label htmlFor="title">Title : </Label>
                    <br/>
                    <Input
                        id="title"
                        type="text"
                        name="title"
                        placeholder="Enter Discovery Title"
                        value={title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <br/>
                <div className="space-y-2">
                    <Label htmlFor="description">Description : </Label>
                    <br/>
                    <textarea
                        id="description"
                        name="description"
                        placeholder="Enter Discovery Description"
                        value={description}
                        onChange={handleChange}
                        required
                        className="w-full min-h-24 rounded-md border p-3"
                    />
                </div>
                <br/>
                <div className="space-y-2">
                    <Label htmlFor="category">Category : </Label>
                    <br/>
                    <Input
                        id="category"
                        type="text"
                        name="category"
                        placeholder="Enter Category"
                        value={category}
                        onChange={handleChange}
                        required
                    />
                </div>
                <br/>
                <div className="flex gap-3">

                    <Button type="submit" variant='outline'>
                        {editing ? "Update Discovery" : "Add Discovery"}
                    </Button>

                    {editing && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={clearForm}
                        >
                            Cancel
                        </Button>
                    )}

                </div>
            <br/>
            </form>

            <h2 className="text-xl font-semibold">
                All Discoveries
            </h2>

            {discoveries.length === 0 ? (

                <p>No discoveries found. Add your first discovery!</p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                    {discoveries.map((discovery) => (

                        <Card key={discovery._id}>

                            <CardHeader>

                                <CardTitle>
                                    {discovery.title}
                                </CardTitle>

                                <p className="text-sm text-purple-500 font-medium">
                                    {discovery.category}
                                </p>

                            </CardHeader>

                            <CardContent className="space-y-3">

                                <p>{discovery.description}</p>

                                <div className="flex gap-2 pt-2">

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => handleEdit(discovery)}
                                    >
                                        Edit
                                    </Button>
                                    <br/>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => handleDelete(discovery._id)}
                                    >
                                        Delete
                                    </Button>

                                </div>

                            </CardContent>

                        </Card>

                    ))}

                </div>

            )}

        </div>
    )
}

export default DiscoveryApi
