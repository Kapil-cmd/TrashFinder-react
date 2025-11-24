import React, { useState, useEffect,useRef} from "react";
import styles from "./Register.module.css";

import { FaFacebookF, FaGoogle, FaTwitter } from "react-icons/fa";
import axios from "axios";
import Navbar from "../Navbar/Navbar";
function Register() {
  const [fullName,setFullName] = useState("");
  const[Email,setEmail] = useState("");
  const[password,setPassword] = useState("");
  const[confirmPassword,setConfirmPassword] = useState("");
  const[phoneNumber,setPhoneNumber] = useState("");
  const[passwordMessage,setPasswordMessage] = useState("");
  const[errorMessage,setErrorMessage] = useState("");
  function reset(){
    setPassword("");
    setConfirmPassword("");
    setEmail("");
    setFullName("");
  }
  useEffect (() =>{
    document.title ="Register"
  });
  function checkPassword(event){

      const value = event.target.value;
      setConfirmPassword(value);
      if(password == ""){
        useRef.current.focus();
        setPasswordMessage("PLEASE ENTER PASSWORD!!!");
        useRef.
        return;
      }
      if(password !== value){
        setPasswordMessage("PASSWORD DOESN'T MATCH!!!");
      }else{
                setPasswordMessage("PASSWORD MATCHED!!!");
      }
  }

 const data = {
    UserName: fullName,         
    EmailAddress: Email,
    Password: password,
    ConfirmPassword: confirmPassword,
    PhoneNumber: phoneNumber,
    FullName: fullName
  };

  
  const handleRegister = async (e) =>{
    if(fullName === ""){
      useRef.current.focus();
      return;
    }else if(Email ===""){
            useRef.current.focus();
      return;
    }else if(password ===""){
            useRef.current.focus();
      return;

    }
          else if(phoneNumber ===""){
        useRef.current.focus();
        return;
      }
    else if(confirmPassword ===""){
            useRef.current.focus();
      return;
    }
    else{
        try{
          console.log("Register button clicked");
          const response = await axios.post(
            "https://localhost:44335/apiv1/Auth/Register",
            data,{
              headers:{"Content-Type":"application/json"},
            }
          );

          setErrorMessage(response.data.message);
          console.log("Register Success:", response.data);

        }catch(error){
          console.error("Register Error:", error.response.data || error.message);
          if(error.response?.status === 404){
              setErrorMessage("Endpoint not Found!!!");
          }else if(error.response?.message == 400){
            setErrorMessage("Bad request!! Please check your input");
          }else{
            setErrorMessage("Error Registering User Please Try Again Later!!!");
          }
        }
    }
  }
  return (
    <div className={styles.main}>
<Navbar
  bgColor="lightgreen"
  linkColor="black"
  height="60px"
  showSearch={true}
/>
    <div className={styles.register}>
      <h2>CREATE ACCOUNT</h2>
      <p>Register To Get Started</p>
  <form>

      <label>Full Name *</label>
      <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" />

      <label>Email *</label>
      <input type="email" value={Email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" />

        <label>Contact Number *</label>
      <input type="number" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="1234567890" />

      <label>Password *</label>
      <input type="password" placeholder="******" value={password} onChange={(e) => setPassword(e.target.value)}/>

      <label>Confirm Password *</label>
      <p style={{color:"red"}}>{passwordMessage}</p>
      <input type="password" placeholder="******" value={confirmPassword}  onChange={checkPassword} />

      <p style={{ textAlign: "center", margin: "15px 0" }}>Or sign up with</p>

      <div className={styles.socialButtons}>
        <button className={styles.facebook}>
          <FaFacebookF /> Facebook
        </button>
        <button className={styles.x}>
          <FaTwitter /> X
        </button>
        <button className={styles.google}>
          <FaGoogle /> Google
        </button>
      </div>
      <div className={styles.submission}>
        <button type="submit" onClick={handleRegister} className={styles.buttons}>Register</button>
        <button type="button" className={styles.reset} onClick={reset}>Reset</button>
      </div>
  </form>
    </div>
    </div>
  );
}

export default Register;
