"use client";
function Sing( {toggleForm} ) {

  return (
 <div className="right">
    <h2>Sign in</h2>
    <input type="email" placeholder="Email address" />
    <input type="password" placeholder="Password" />
    
    <div className="checkbox">
      <input type="checkbox" />
      <label>Keep me signed in</label>
    </div>

    <button>Sign in</button>
    <div className="forgot">Forgot password?</div>
    <div className="singUp" onClick={toggleForm}> sing Up  </div>
  </div>
  )
  
 

}
export default Sing;
