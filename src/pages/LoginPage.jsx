import { useState } from "react";

const Login = ({ setUser }) => {
  const [username, setUsernameLocal] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username && password) {
      localStorage.setItem("user", username);
      setUser(username);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-container">
        <div className="login-header">
          <h1>EHR System</h1>
          <p>Secure Electronic Health Records</p>
        </div>

        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsernameLocal(e.target.value)}
              onKeyPress={handleKeyPress}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              className="form-input"
            />
          </div>

          <button
            onClick={handleLogin}
            className="login-btn"
            disabled={!username || !password}
          >
            Sign In
          </button>
        </form>

        <div className="login-footer">
          <p>© 2026 EHR System. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
