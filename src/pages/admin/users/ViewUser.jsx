import Modal from "../../../components/Modal";
function ViewUser({ user, onClose }) {
    return (
        <Modal title="User Details" onClose={onClose}>
            <div className="space-y-4">
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Mobile:</strong> {user.mobile}</p>
            </div>
            <div className="flex justify-end mt-5">
                <button className="bg-slate-600 text-white px-4 py-2 rounded" onClick={onClose}>
                    Close
                </button>
            </div>
        </Modal>
    );
}
export default ViewUser;