type Props = {
    title: string;
    subtitle?: string;
};

export default function PageHeader({ title, subtitle }: Props) {
    return (
        <div className="page-header">
            <h2 className="mb-1">{title}</h2>
            {subtitle && <p className="mb-0 text-muted">{subtitle}</p>}
        </div>
    );
}
