import {Link} from "@remix-run/react";
export default function Login()
{
    return (
        <div className="auth-container">
            <form className="auth-form">
                <h2>Login to Keeper</h2>
                <div className="form-group">
                    <input type="email" placeholder="Email" required />
                </div>
                <div className="form-group">
                    <input type="password" placeholder="Password" required />
                </div>
                <button type="submit" className="auth-button">Login</button>
                <div className="auth-links">
                    <Link to="#" className="forgot-password"> Forgot Password? </Link>
                    <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                </div>
            </form>
        </div>
    );
}