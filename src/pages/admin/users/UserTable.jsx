import Table from "../../../components/Table";
function UserTable({ users, onView, onEdit, onDelete }) {
    const columns = [
        { key: "id", label: "ID" },
        { key: "name", label: "Name" },
        { key: "email", label: "Email" },
        { key: "mobile", label: "Mobile" }
    ];
    return (
        <Table
            columns={columns}
            data={users}
            renderActions={(user) => (
                <div className="flex gap-2">
                    <button className="bg-blue-600 text-white px-3 py-2 rounded" onClick={() => onView(user)}>
                        View
                    </button>
                    <button className="bg-amber-600 text-white px-3 py-2 rounded" onClick={() => onEdit(user)}>
                        Edit
                    </button>
                    <button className="bg-red-600 text-white px-3 py-2 rounded" onClick={() => onDelete(user)}>
                        Delete
                    </button>
                </div>
            )}
        />
    );
}
export default UserTable;