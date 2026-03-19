import Link from "next/link";

export const metadata = {
    title: "About Us | Resource Management",
    description: "Learn more about our mission to streamline academic resource allocation.",
};

export default function AboutPage() {
    return (
        <div className="container py-5">
            {/* Hero Section */}
            <section className="text-center mb-5 pb-5 border-bottom">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <h1 className="fw-bold display-4 mb-3" style={{ background: "linear-gradient(135deg, var(--primary-color), #4f46e5)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                            About Us
                        </h1>
                        <p className="lead text-muted fs-4">
                            Empowering educational institutions with intelligent resource management solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="mb-5">
                <div className="row g-5 align-items-center">
                    <div className="col-md-6 order-md-2">
                        <div className="p-4 bg-light rounded-4 shadow-sm border border-light">
                            {/* Decorative abstract elements could go here, or just a clean placeholder */}
                            <div className="d-flex align-items-center justify-content-center" style={{ height: '300px', backgroundColor: '#eef2ff', borderRadius: '1rem', color: '#6366f1' }}>
                                <i className="bi bi-bullseye display-1 opacity-50"></i>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 order-md-1">
                        <h2 className="fw-bold mb-4 text-dark">Our Mission</h2>
                        <p className="text-secondary fs-5 mb-4">
                            We believe that efficient resource allocation is the backbone of a successful academic environment. Our goal is to eliminate scheduling conflicts, optimize facility usage, and provide faculties with the tools they need to focus on what matters most—teaching.
                        </p>
                        <div className="d-flex flex-column gap-3">
                            <div className="d-flex align-items-center">
                                <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                                <span className="fs-5 text-dark">Streamline Faculty Workflows</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                                <span className="fs-5 text-dark">Real-time Resource Tracking</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <i className="bi bi-check-circle-fill text-primary fs-4 me-3"></i>
                                <span className="fs-5 text-dark">Conflict-free Allocation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Values */}
            <section className="mb-5 pt-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Why Choose Us?</h2>
                    <p className="text-muted">Built with precision for modern educational needs.</p>
                </div>
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm hover-lift transition-all">
                            <div className="card-body p-4 text-center">
                                <div className="mb-3 d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary" style={{ width: '64px', height: '64px' }}>
                                    <i className="bi bi-lightning fs-2"></i>
                                </div>
                                <h4 className="fw-bold mb-3">Fast & Efficient</h4>
                                <p className="text-muted">
                                    Instant updates and quick access to all your resource data without the lag.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm hover-lift transition-all">
                            <div className="card-body p-4 text-center">
                                <div className="mb-3 d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary" style={{ width: '64px', height: '64px' }}>
                                    <i className="bi bi-shield-check fs-2"></i>
                                </div>
                                <h4 className="fw-bold mb-3">Reliable & Secure</h4>
                                <p className="text-muted">
                                    Your data is protected with industry-standard security measures and reliable uptime.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 border-0 shadow-sm hover-lift transition-all">
                            <div className="card-body p-4 text-center">
                                <div className="mb-3 d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 text-primary" style={{ width: '64px', height: '64px' }}>
                                    <i className="bi bi-graph-up fs-2"></i>
                                </div>
                                <h4 className="fw-bold mb-3">Scalable Design</h4>
                                <p className="text-muted">
                                    Grows with your institution. Add unlimited faculties, departments, and resources.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="text-center py-5">
                <div className="bg-primary bg-opacity-10 rounded-4 p-5">
                    <h2 className="fw-bold mb-3">Ready to get started?</h2>
                    <p className="mb-4 text-muted">Join the growing number of institutions optimizing their workflow today.</p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link href="/" className="btn btn-outline-primary btn-lg px-4 fw-bold">
                            Back to Home
                        </Link>
                        <Link href="/dashboard" className="btn btn-primary btn-lg px-4 fw-bold shadow-sm">
                            Go to Dashboard
                        </Link>
                    </div>
                </div>
            </section>


        </div>
    );
}
