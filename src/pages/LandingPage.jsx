import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="page landing-page">
      <div className="landing-spacer" />
      <div className="landing-content">
        <h1 className="landing-title">Welcome to PopX</h1>
        <p className="landing-subtitle">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        <div className="landing-actions">
          <button
            id="btn-create-account"
            className="btn btn-primary"
            onClick={() => navigate('/register')}
          >
            Create Account
          </button>
          <button
            id="btn-already-login"
            className="btn btn-secondary"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
