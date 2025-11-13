import React, { useState,useContext, useEffect } from "react";
import axios from "axios";
import styles from "./AddItem.module.css";
import { AuthContext } from "../../AuthContext";

function AddItem() {
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [progress, setProgress] = useState(0);
  const [msg, setMsg] = useState(null);
  const [itemTypeList, setItemTypeList] = useState([]);
  const [itemType, setItemType] = useState("");
  const { authData } = useContext(AuthContext);
  
  useEffect(() => {
    document.title = "Add Item";
    axios
    .get("https://localhost:44335/apiv1/List/GetItemTypeList")
    .then((response) => {
      console.log(response.data);
      setItemTypeList(response.data.data); // store raw data, not JSX
    })
    .catch((err) => console.error("Error fetching item types:", err));
  }, []);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    const allowed =["jpg","jpeg","png"];
    const ext = files[files.length -1].name.split('.').pop().toLowerCase();
    const invalidFile = files.filter(files => !allowed.includes(files.name.split('.'.toLowerCase())));
    if(!allowed.includes(ext)){
        alert("Only JPG, JPEG, PNG, and GIF files are allowed.");
        return;
    }
    setImages((prev) => [...prev, ...files]);
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!itemName || !description || !itemType) {
      return alert("Please fill in all fields before submitting.");
    }

    if (images.length === 0) {
      return alert("Please select at least one image.");
    }
    console.log(authData);
    const userId = parseFloat(authData.userId);
    const fd = new FormData();
    fd.append("UserId",userId);
    fd.append("ItemName", itemName);
    fd.append("Description", description);
    fd.append("ItemTypeId", itemType);
    fd.append("CreatedBy",authData?.userName??"");

    images.forEach((image) => {
     
      fd.append("Images", image);
    });

try {
  const response = await axios.post("https://localhost:44335/apiv1/Item/AddItem", fd, {
    onUploadProgress: (progressEvent) => {
      const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      setProgress(percent);
    },
    headers: { "Content-Type": "multipart/form-data" },
  });

  const msg = response.data?.Message || response.data?.message || "Upload successful";
  setMsg(msg);
  alert(msg);

} catch (error) {
  const msg =
    error.response?.data?.Message ||
    error.response?.data?.message ||
    "Upload failed";
  setMsg(msg);
  alert(msg);
  console.error("Error uploading item:", error);
}

  };

  return (
    <div className={styles.heads}>
      <div className={styles.formGroup}>
      <h2>Add Item</h2>
        <label>Item Name</label>
        <input
          type="text"
          placeholder="Rice Cooker"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />

        <label>Description</label>
        <textarea
          placeholder="Electronic item"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Item Type</label>
        <select
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
        >
            <option>--SELECT ITEM TYPES--</option>
          {itemTypeList.length > 0 ? (
            itemTypeList.map((type) => (
              <option key={type.value} value={type.value}>
                {type.text}
              </option>
            ))
          ) : (
            <option disabled>Loading item types...</option>
          )}
        </select>

       <label htmlFor="fileUpload" className={styles.fileUploadLabel}>
  Choose Images
</label>
<input
  id="fileUpload"
  type="file"
  onChange={handleImageSelect}
  accept="image/*"
  multiple
  className={styles.fileUploadInput}
/>

        {images.length > 0 && (
          <div className={styles.imagePreview}>
            {images.map((img, idx) => (
              <div key={idx} className={styles.imageContainer}>
                <img
                  src={URL.createObjectURL(img)}
                  alt={`preview-${idx}`}
                  className={styles.previewImage}
                />
                <button
                  type="button"
                  className={styles.removeBtn}
                  onClick={() => handleRemoveImage(idx)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {progress > 0 && (
          <progress
            max="100"
            value={progress}
            className={styles.progress}
          ></progress>
        )}

        {msg && <span className={styles.message}>{msg}</span>}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!authData}
          className={styles.submitBtn}
        >
          Add Item
        </button>
        <button className={styles.back}>Back</button>
      </div>
    </div>
  );
}

export default AddItem;
