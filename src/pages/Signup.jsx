import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="signup-page">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <div className="input-box">
          <label>Full Name<span className="required">*</span></label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-box">
          <label>Phone number<span className="required">*</span></label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="input-box">
          <label>Email address<span className="required">*</span></label>
          <input type="email" placeholder="Marry Doe" />
        </div>

        <div className="input-box">
          <label>Password<span className="required">*</span></label>
          <input type="password" placeholder="Marry Doe" />
        </div>

        <div className="input-box">
          <label>Company name</label>
          <input type="text" placeholder="Marry Doe" />
        </div>

        <div className="agency-box">
          <p>Are you an Agency?<span className="required">*</span></p>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="agency" defaultChecked />
              Yes
            </label>
            <label className="radio-label">
              <input type="radio" name="agency" />
              No
            </label>
          </div>
        </div>

        <button
          className="btn primary-btn signup-btn"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;