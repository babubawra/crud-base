import { useState } from "react";
import Modal from "../../../components/Modal";



function EditUser({ user, onClose, onUpdate }) {
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({

        name: user.name,
        email: user.email,
        mobile: user.mobile
    });

    // 1. Handle Input Change
    const handleChange = (e) => {
        setFormData(prevData => ({
            ...prevData,
            [e.target.name]: e.target.value
        }));
    };

    // 2. Handle Update
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");
        try {
            await onUpdate(user.id, formData);
            onClose();
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };
    return (
        <Modal title="Edit User" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                <label>Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                <label>Mobile Number</label>
                <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} required />
                <div className="modal-actions">
                    <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
                    <button type="submit" className="bg-amber-600 text-white px-4 py-2 rounded" disabled={saving}>
                        {saving ? "Updating..." : "Update"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
export default EditUser;