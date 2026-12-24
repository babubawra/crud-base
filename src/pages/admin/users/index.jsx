import { getUsers, addUser, updateUser, deleteUser } from "./userService";
import { useState, useEffect } from "react";

import UserTable from "./UserTable";
import AddUser from "./AddUser";
import ViewUser from "./ViewUser";
import EditUser from "./EditUser";
import DeleteUser from "./DeleteUser";


function Users() {
    const [selectedUser, setSelectedUser] = useState(null);
    const [editingUser, setEditingUser] = useState(null);
    const [deletingUser, setDeletingUser] = useState(null);

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showModal, setShowModal] = useState(false);

    // 1. Fetch Users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await getUsers();
                console.log("API Data:", data);
                setUsers(data);
            } catch (error) {
                setError(error.message);
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    // 2. Add User API
    const handleAddUser = async (newUser) => {
        console.log("Sending Data:", newUser);
        const result = await addUser(newUser);
        console.log("POST Response:", result);
        const data = await getUsers();
        setUsers(data);
    };

    // 3. Update User API
    const handleUpdateUser = async (id, updatedData) => {
        await updateUser(id, updatedData);
        try {
            const data = await getUsers();
            setUsers(data);
            setError("");
        } catch (error) {
            setError("User updated, but table refresh failed. Please reload.");
        }
    };
    // 4. Delete User API
    const handleDeleteUser = async (id) => {
        await deleteUser(id);
        try {
            const data = await getUsers();
            setUsers(data);
            setError("");
        } catch (error) {
            setError("User deleted, but table refresh failed. Please reload.");
        }
    };
    return (
        <div className="table-container">
            <div className="table-header">
                <h2>User Management</h2>
                <button className="add-user-btn" onClick={() => setShowModal(true)}>
                    + Add User
                </button>
            </div>
            <UserTable
                users={users}
                onView={setSelectedUser}
                onEdit={setEditingUser}
                onDelete={setDeletingUser}
            />
            {showModal && (
                <AddUser
                    onClose={() => setShowModal(false)}
                    onAdd={handleAddUser}
                />
            )}
            {selectedUser && (
                <ViewUser
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                />
            )}
            {editingUser && (
                <EditUser
                    user={editingUser}
                    onClose={() => setEditingUser(null)}
                    onUpdate={handleUpdateUser}
                />
            )}
            {deletingUser && (
                <DeleteUser
                    user={deletingUser}
                    onClose={() => setDeletingUser(null)}
                    onDelete={handleDeleteUser}
                />
            )}


        </div>
    );
}
export default Users;