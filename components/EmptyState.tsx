export default function EmptyState({ message }: { message: string }) {
    return (
        <div className="card p-5 text-center text-muted shadow-sm">
            <i className="bi bi-inbox fs-1 mb-3 d-block opacity-25"></i>
            {message}
        </div>
    );
}
