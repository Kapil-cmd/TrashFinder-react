import React, { useState, useEffect, useContext, useRef, use } from 'react';
import { AuthContext } from '../../AuthContext';
import styles from '../Role/AddRole.module.css';
import axios from 'axios';

function AddRole() {
  const { authData } = useContext(AuthContext);

  const [roleName, setRoleName] = useState('');
  const [status, setStatus] = useState('');
  const [createdBy, setCreatedBy] = useState('');
  const [message, setMessage] = useState('');
  const[errorMessage,setErrorMessage] = useState('');

  const roleRef = useRef(null);

  useEffect(() => {
    document.title = "Add Role";
 
  }, []);

const handleSubmit = async (e) => {
  e?.preventDefault();
  setMessage("");

  if (!roleName.trim()) {
    setMessage("Role Name is required");
    roleRef.current?.focus();
    return;
  }
   const userName = authData?.userName || '';
    setCreatedBy(userName);
  const roleData = {
    roleName: roleName,
    status: status,
    createdBy: userName
  };

  try {
    const response = await axios.post(
      "https://localhost:44335/apiv1/UserRole/AddRole",
      roleData,
      {
        headers: {
          "Content-Type": "application/json"
          // Authorization: `Bearer ${authContex?.token || ''}`
        }
      }
    );

    console.log("Add Role Response:", response.data);

    if (response?.data?.data === true) {
      setMessage("Role added successfully");
      setRoleName("");
      setStatus("");
    } else {
     setErrorMessage(response?.data?.message || "Failed to add role");
    }
  } catch (error) {
    console.error("Error adding role:", error);
    setMessage("Something went wrong");
  }
};


  const handleReset = () => {
    setRoleName('');
    setStatus('');
    setMessage('');
  };

  return (
    <div className={styles.head}>
      <div className={styles.form}>
        <h2>Add Role</h2>

        <label>Role Name:</label>
        <input
          type="text"
          ref={roleRef}
          value={roleName}
          placeholder="Enter role name"
          onChange={(e) => setRoleName(e.target.value)}
        />
        {message && <p style={{ color: "red" }}>{message}</p>}

        <label>Status:</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">--Select Status--</option>
          <option value="Active">Active</option>
          <option value="InActive">InActive</option>
        </select>
{ errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
        <button type="submit" onClick={handleSubmit}>Add Role</button>
        <button type="reset" onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default AddRole;
