function Log({ toggleForm }) {
  return (
    <>
      <div className="signup-container">
        <h2>Sign up now</h2>
        <form>
          <div className="form-group name-fields">
            <input type="text" placeholder="First name" />
            <input type="text" placeholder="Last name" />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Email address" />
          </div>
          <div className="form-group">
            <input type="text" placeholder="ID number" />
          </div>
          <div className="form-group phone-field">
            <span>🇵🇸 +970</span>
            <input type="tel" placeholder="Phone number" />
          </div>
          <div className="form-group password-wrapper">
            <input type="password" placeholder="Password" />
            <span className="toggle-password">Hide</span>
            <div className="form-note">
              Use 8 or more characters with a mix of letters, numbers & symbols
            </div>
          </div>
          <button type="submit" className="signup-btn">
            Sign up
          </button>
          <div className="login-text">
            Already have an account?{" "}
            <button type="button" 
              onClick={toggleForm}
            >
              Log in
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
export default Log;
