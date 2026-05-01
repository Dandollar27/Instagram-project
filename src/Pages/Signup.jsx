import React from "react";
import  "../Components/Css/Signup .css";

const Signup = () => {
  return (
    <div className="signup">
      <div className="signup__container">
        <h1 className="logo">Instagram</h1>

        <p className="subtitle">
          Sign up to see photos and videos from your friends.
        </p>

        <button className="fb__btn">Log in with Facebook</button>

        <div className="divider">
          <span>OR</span>
        </div>

        <form className="form">
          <input type="text" placeholder="Mobile Number or Email" />
          <input type="text" placeholder="Full Name" />
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />

          <button type="submit" className="signup__btn">
            Sign up
          </button>
        </form>

        <p className="terms">
          By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
        </p>
      </div>

      <div className="login__box">
        <p>
          Have an account? <span>Log in</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;