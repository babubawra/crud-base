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
                <div className="flex items-center gap-2">
                    <button className="action-btn action-view" onClick={() => onView(user)}>
                         View
                    </button>
                    <button className="action-btn action-edit" onClick={() => onEdit(user)}>
                         Edit
                    </button>
                    <button className="action-btn action-delete" onClick={() => onDelete(user)}>
                         Delete
                    </button>
                </div>
            )}

        />
    );
}
export default UserTable;