function Table({ columns, data, renderActions }) {
    return (
        <div className="data-table-card w-full overflow-x-auto">
            <table className="w-full border-collapse text-left">
                <thead className="bg-slate-800 text-white">
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key} className="p-4">
                                {column.label}
                            </th>
                        ))}
                        {renderActions && <th className="p-4">Action</th>}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={row.id} className="border-b border-slate-200 hover:bg-slate-50">
                            {columns.map((column) => (
                                <td key={column.key} className="p-4">
                                    {row[column.key]}
                                </td>
                            ))}
                            {renderActions && (
                                <td className="p-4">
                                    {renderActions(row)}
                                </td>
                            )}
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={columns.length + (renderActions ? 1 : 0)} className="p-5 text-center">
                                No records found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
export default Table;