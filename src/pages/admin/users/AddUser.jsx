import { useState } from "react";
import Modal from "../../../components/Modal";
function AddUser({ onClose, onAdd }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: ""
    });

    // 1. Handle Input Change
    const handleChange = (e) => {
        setFormData(prevData => ({
            ...prevData,
            [e.target.name]: e.target.value
        }));
    };

    // 2. Handle Form Submit
    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await onAdd(formData);
        onClose();
    } catch (error) {
        console.error("Add User Error:", error);
        alert(error.message);
    }
};
        return (
    <Modal title="Add New User" onClose={onClose}>
        <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input type="text" name="name" placeholder="Enter Name" value={formData.name} onChange={handleChange} required />
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter Email" value={formData.email} onChange={handleChange} required />
            <label>Mobile Number</label>
            <input type="tel" name="mobile" placeholder="Enter Mobile Number" value={formData.mobile} onChange={handleChange} required />
            <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
                <button type="submit" className="submit-btn">Submit</button>
            </div>
        </form>
    </Modal>
);
}
export default AddUser;