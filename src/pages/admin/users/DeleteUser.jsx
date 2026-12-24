import { useState } from "react";
import Modal from "../../../components/Modal";
function DeleteUser({ user, onClose, onDelete }) {

    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    // 1. Handle Delete
    const handleDelete = async () => {
        setDeleting(true);
        setError("");
        try {
            await onDelete(user.id);
            onClose();
        } catch (error) {
            setError(error.message);
        } finally {
            setDeleting(false);
        }
    };
    return (
        <Modal title="Delete User" onClose={onClose}>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <div className="py-4">
                <p className="text-slate-600">
                    Are you sure you want to delete <strong>{user.name}</strong>?
                </p>
                <p className="text-red-600 text-sm mt-2">
                    This action cannot be undone.
                </p>
            </div>
            <div className="flex justify-end gap-3 mt-5">
                <button className="cancel-btn" onClick={onClose}>
                    Cancel
                </button>
                <button className="bg-red-600 text-white px-4 py-2 rounded" onClick={handleDelete} disabled={deleting}>
                    {deleting ? "Deleting..." : "Delete"}
                </button>
            </div>
        </Modal>
    );
}
export default DeleteUser;