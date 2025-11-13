import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./AddItemType.module.css";
function AddItemType() {
  const [itemTypeName, setItemTypeName] = useState("");
  const [description, setDescription] = useState("");
  const[errorMessage,setErrorMessage]=useState(""); 
  const[token,setToken]=useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    if (!itemTypeName) {
      alert("Item Type Name is required");
      return;
    }
    if(!description){
        return alert("Description is required");
    }
    const data = { 
       ItemTypeName : itemTypeName,
        Description : description };
        setErrorMessage("Item TGype added successfully");
        try{
            var response = axios.post(
                "https://localhost:44335/apiv1/ItemTypes/AddItemType",
                data,
                {
                    headers: { "Content-Type": "application/json"},
                }
            );
            setErrorMessage(response.data.message);
            if(response.data.status === "000"){
                navigate("/itemtype");
            }
        }catch(error){
            setErrorMessage("Unable to add item type");
             if(error.response?.status === 404){
                setErrorMessage("Unable to add items.");
             }
             if(error.response?.status === 400){
                setErrorMessage("Bad Request.Please check the data provided.");
             }else{
                setErrorMessage("An unexpected error occurred. Please try again later.");
             }
        }
    }

  return (
    <div className={styles.main}>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <h2>Add Item Type</h2>
          <label>Item Type Name *:</label>
          <input
            type="text"
            value={itemTypeName}
            onChange={(e) => setItemTypeName(e.target.value)}
            required
          />
          <label>Description *:</label>
          <textarea
            rows="4"
            cols="50"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter Description here..."
            required
          />
          <div className={styles.buttonGroup}>
            <p>{errorMessage}</p>
            {/* <p>Unable to add item</p> */}
            <button type="submit" onClick={() =>handleSubmit()}>Submit</button>
            <button type="button" onClick={() => navigate("/itemtypes")}>
              Back
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddItemType;
