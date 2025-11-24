import React, { useState, useRef,useEffect,useContext } from "react";
import axios from "axios";
import styles from "./Login.module.css";
import imgag from "./about.jpg";
import Navbar from "../Navbar/Navbar";
import { Navigate, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [status,setStatus] = useState("");
  const{setAuthData} = useContext(AuthContext);
  const navigate = useNavigate();

  const userRef = useRef(null);
  const passRef = useRef(null);

  useEffect (() =>{
    document.title ="Login"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userName.trim()) {
      userRef.current.focus();
      setMessage("Please enter your username/email.");
      return;
    }

    if (!password.trim()) {
      passRef.current.focus();
      setMessage("Please enter your password.");
      return;
    }

    const data = {
      UserName: userName,
      Password: password,
    };

    try {
      const response = await axios.post(
        "https://localhost:44335/apiv1/Auth/Login", 
        data,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials : true
        }
      );

      console.log("Login success:", response.data);
      const datas = {
        userId : response.data.userId,
        userName : response.data.userName,
        token : response.data.token,
        imageUrl : response.data.imageUrl,
        isVerified : response.data.isVerified,
        emailAddress : response.data.emailAddress
      };

      setAuthData(datas);
      setStatus (response.data.status);
      if(response.data.status === "000"){
          navigate("/dashboard");
      }
      setMessage(response.data.message);
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);

      if (error.response?.status === 404) {
        setMessage("User not found or endpoint not found.");
      } else if (error.response?.status === 400) {
        setMessage("Bad request. Please check your input.");
      } else {
        setMessage("Error logging in. Please try again.");
      }
    }
  };

  return (
    <div className={styles.heads}>
  <div className={styles.nav}>
<Navbar
  bgColor="lightgreen"
  linkColor="black"
  height="60px"
  showSearch={true}
/>
    <div className={styles.login}>
      <div className={styles.image}>
        <img className={styles.imag} src={imgag} alt="login"/>
      </div>
      <div className={styles.loginDiv}>
        <label>Username/Email *</label>
        <br />
        <input
          type="text"
          ref={userRef}
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Username"
        />
        <br />
        <label>Password *</label>
        <br />
        <input
          type="password"
          ref={passRef}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <br />
        <button type="submit" onClick={handleSubmit}>
          Login
        </button>
        {message && <p style={{ color: "red" }}>{message}</p>}
        <p>{status}</p>
      </div>
    </div>
    </div>
    </div>
  
  );
}

export default Login;
