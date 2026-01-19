import './LoginPage.css';
import { auth, googleProvider } from '../config/firebase';
import { signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      console.log("Successfully logged in:", user.displayName);
      
      // Redirect to chat page
      navigate('/chat');
    } catch (error) {
      console.error("Google Sign-In Error:", error.message);
      alert("Failed to sign in with Google. Please try again.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleGoogleLogin();
    }
  };

  const handleContinueWithoutLogin = () => {
    navigate('/chat');
  };

  return (
    <div className="login-container">
      <div className="login glass">
        <h2>👓 Vision Talk</h2>
        <p className="login-subtitle">Chat with AI powered by vision and voice</p>
        
        <button
          onClick={handleGoogleLogin}
          onKeyDown={handleKeyDown}
          className="google-login glass"
          aria-label="Sign in with Google"
        >
          🔐 Sign in with Google
        </button>
        
        <div className="login-divider">
          <span>OR</span>
        </div>
        
        <button
          onClick={handleContinueWithoutLogin}
          className="continue-button glass"
          aria-label="Continue without signing in"
        >
          Continue as Guest
        </button>
        
        <p className="login-note">
          💡 Guest sessions are temporary. Sign in to save your chat history.
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
