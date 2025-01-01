import { Link } from "@remix-run/react";

export default function SignUp() {
    return (
        <div className="auth-container">
            <form className="auth-form">
                <h2>Create Account</h2>
                <div className="form-group">
                    <input type="text" placeholder="Full Name" required />
                </div>
                <div className="form-group">
                    <input type="email" placeholder="Email" required />
                </div>
                <div className="form-group">
                    <input type="password" placeholder="Password" required />
                </div>
                <button type="submit" className="auth-button">Sign Up</button>
                <div className="auth-links">
                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </div>
            </form>

            {/* <!-- OTP Verification (Initially Hidden) --> */}
            <form className="auth-form otp-form">
                <h2>Verify OTP</h2>
                <div className="form-group">
                    <input type="text" placeholder="Enter OTP" maxLength="6" required />
                </div>
                <button type="submit" className="auth-button">Verify</button>
            </form>
        </div>
    );
}