'use client';
import { useEffect, useState } from "react";

export default function ShowData() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', class: '', age: '' });

    const fetchData = () => {
        fetch("/api/getData")
            .then((res) => res.json())
            .then((result) => {
                setData(result.data || []);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this record?")) {
            try {
                const response = await fetch("/api/getData", {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ id }),
                });
                const result = await response.json();
                if (result.success) {
                    fetchData(); // Refresh data
                } else {
                    alert("Failed to delete record: " + result.error);
                }
            } catch (error) {
                alert("Error deleting record: " + error.message);
            }
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setEditForm({ name: item.name, class: item.class, age: item.age });
    };

    const handleSave = async () => {
        try {
            const response = await fetch("/api/getData", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: editingId, ...editForm }),
            });
            const result = await response.json();
            if (result.success) {
                setEditingId(null);
                fetchData(); // Refresh data
            } else {
                alert("Failed to update record: " + result.error);
            }
        } catch (error) {
            alert("Error updating record: " + error.message);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditForm({ name: '', class: '', age: '' });
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Database Records</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            {editingId === item.id ? (
                                <>
                                    <td><input type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /></td>
                                    <td><input type="text" value={editForm.class} onChange={(e) => setEditForm({ ...editForm, class: e.target.value })} /></td>
                                    <td><input type="number" value={editForm.age} onChange={(e) => setEditForm({ ...editForm, age: e.target.value })} /></td>
                                    <td>
                                        <button onClick={handleSave}>Save</button>
                                        <button onClick={handleCancel}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{item.name}</td>
                                    <td>{item.class}</td>
                                    <td>{item.age}</td>
                                    <td>
                                        <button onClick={() => handleEdit(item)}>Edit</button>
                                        <button onClick={() => handleDelete(item.id)}>Delete</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
