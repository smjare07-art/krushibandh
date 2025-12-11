import { useState } from "react";
import { auth } from "../firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const signupUser = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      alert("Account Created!");
      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="animate__animated animate__fadeInUp" style={{ padding: 20 }}>
      <h1>Signup</h1>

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

      <button onClick={signupUser}>Create Account</button>

      <p>
        Already have an account? <Link to="/login">Sign In</Link>
      </p>
    </div>
  );
}
