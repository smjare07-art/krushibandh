import { useState } from "react";
import { auth } from "../firebase/config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      alert("Login Successful!");
      navigate("/farmer"); // Default redirect
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="animate__animated animate__fadeInUp" style={{ padding: 20 }}>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
      />
      <br />

      <button onClick={loginUser}>Sign In</button>

      <p>
        Don’t have an account? <Link to="/signup">Create Account</Link>
      </p>
    </div>
  );
}
