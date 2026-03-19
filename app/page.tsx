import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Home() {
  const session = await getSession();
  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero-section text-center">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h1 className="hero-title">
              Optimize Your <br />
              <span className="text-primary">Resource Allocation</span>
            </h1>
            <p className="hero-subtitle">
              Streamline academic resource management with our intelligent allocation system.
              Manage faculties, track resources, and optimize scheduling effortlessly.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Link href="/dashboard" className="btn btn-primary btn-lg rounded-pill px-5">
                Get Started
              </Link>
              <Link href="/about" className="btn btn-outline-secondary btn-lg rounded-pill px-5">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 p-4">
              <div className="card-body">
                <div className="feature-icon mb-3">
                  <i className="bi bi-people"></i>
                </div>
                <h3 className="h5 fw-bold mb-3">Faculty Management</h3>
                <p className="text-muted">
                  Comprehensive profiles, status tracking, and department organization for all faculty members.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 p-4">
              <div className="card-body">
                <div className="feature-icon mb-3">
                  <i className="bi bi-box-seam"></i>
                </div>
                <h3 className="h5 fw-bold mb-3">Resource Tracking</h3>
                <p className="text-muted">
                  Monitor laboratory equipment, classrooms, and other academic resources in real-time.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 p-4">
              <div className="card-body">
                <div className="feature-icon mb-3">
                  <i className="bi bi-diagram-3"></i>
                </div>
                <h3 className="h5 fw-bold mb-3">Smart Allocation</h3>
                <p className="text-muted">
                  Prevent conflicts and ensure optimal utilization with our intelligent allocation engine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
