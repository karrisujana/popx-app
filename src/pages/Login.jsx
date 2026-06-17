import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="login-page">
        <h1>Signin to your 
          <br />
          PopX account
          </h1>
        <p className="subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="input-box">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
          />
        </div>

        <div className="input-box">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
          />
        </div>

       
        <button
          className="btn login-btn"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;