export default function DataTable({ columns, data }: { columns: string[], data: any[] }) {
    if (!data || data.length === 0) {
        return <div className="text-center p-3">No data available</div>;
    }

    return (
        <div className="table-responsive bg-white">
            <table className="table table-hover mb-0">
                <thead className="table-dark">
                    <tr>
                        {columns.map((col) => (
                            <th key={col} className="text-capitalize">{col.replace('_', ' ')}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, index) => (
                        <tr key={index}>
                            {columns.map((col) => (
                                <td key={col}>{row[col]}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
