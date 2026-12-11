
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';

export default function Home() {
  const categories = [
    { icon: '💻', name: 'Software Development' },
    { icon: '📊', name: 'Data Science' },
    { icon: '🎨', name: 'UI / UX Design' },
    { icon: '☁️', name: 'Cloud Computing' },
    { icon: '🔐', name: 'Cyber Security' },
    { icon: '🤖', name: 'Artificial Intelligence' },
  ];

  return (
    <div className="sj-home">

      {/* Navigation */}
      <nav className="sj-nav">
        <Link to="/" className="sj-brand">
          Smart<span>Job</span> Portal
        </Link>

        <div className="sj-nav-links">
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
          <Link to="/login">Login</Link>
          <Link to="/register" className="sj-btn">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="sj-hero">
        <div className="sj-hero-content">
          <span className="sj-tag">
            YOUR CAREER STARTS HERE
          </span>

          <h1>
            Find Your Dream Job.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            Connect with employers, explore career opportunities,
            and take the next step towards your professional goals.
          </p>

          <div className="sj-actions">
            <Link to="/jobs" className="sj-btn">
              Explore Jobs →
            </Link>

            <Link to="/register" className="sj-outline">
              Create Account
            </Link>
          </div>

          <div className="sj-skills">
            <span>Python</span>
            <span>React.js</span>
            <span>Full Stack</span>
            <span>Artificial Intelligence</span>
          </div>
        </div>

        <div className="sj-hero-card">
          <div className="sj-hero-icon">💼</div>
          <h2>Your Next Opportunity</h2>
          <p>Discover. Apply. Get Hired.</p>

          <div className="sj-feature">✓ Explore career opportunities</div>
          <div className="sj-feature">✓ Build your professional profile</div>
          <div className="sj-feature">✓ Track your applications</div>
          <div className="sj-feature">✓ Connect with recruiters</div>
        </div>
      </section>

      {/* Categories */}
      <section className="sj-section" id="categories">
        <h2>Explore Career Categories</h2>
        <p>Discover opportunities based on your interests.</p>

        <div className="sj-category-grid">
          {categories.map((category) => (
            <Link
              to="/jobs"
              className="sj-category"
              key={category.name}
            >
              <div className="sj-category-icon">
                {category.icon}
              </div>
              <h3>{category.name}</h3>
              <span>Explore opportunities →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Students and Recruiters */}
      <section className="sj-section" id="about">
        <h2>One Platform. Endless Opportunities.</h2>
        <p>Connecting talented candidates with employers.</p>

        <div className="sj-role-grid">
          <div className="sj-role-card">
            <div className="sj-category-icon">🎓</div>
            <h2>For Students</h2>
            <p>
              Create your profile, discover relevant jobs,
              apply for opportunities and track your applications.
            </p>
            <Link to="/register" className="sj-btn">
              Get Started
            </Link>
          </div>

          <div className="sj-role-card">
            <div className="sj-category-icon">🏢</div>
            <h2>For Recruiters</h2>
            <p>
              Post job openings, discover talented candidates
              and manage applications in one place.
            </p>
            <Link to="/register" className="sj-btn">
              Start Hiring
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="sj-cta">
        <h2>Ready to Start Your Career?</h2>
        <p>Take your first step towards your next opportunity.</p>
        <Link to="/register" className="sj-white-btn">
          Join Smart Job Portal
        </Link>
      </section>

      {/* Footer */}
      <footer className="sj-footer">
        <h3>Smart Job Portal</h3>
        <p>Connecting talent with opportunities.</p>
        <p>
          © {new Date().getFullYear()} Smart Job Portal.
          All rights reserved.
        </p>
      </footer>

    </div>
  );
}
