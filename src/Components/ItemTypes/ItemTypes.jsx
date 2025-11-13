import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ItemTypes.module.css";

function ItemTypes() {
  const navigate = useNavigate();
  const [itemTypes, setItemTypes] = useState("");

  useEffect(() => {
    document.title = "Item Types";
  }, []);

  const handleAddClick = () => {
    navigate("/itemtype/additemtype");
  };

  return (
    <div className={styles.pageWrapper}>
    <div className={styles.main}>
      <div className={styles.addButton}>
        <button className={styles.add} onClick={handleAddClick}>
          Add Item Type
        </button>
      </div>
      <div className={styles.filters}>
        <label>Item Types</label>
    <input
  type="text"
  value={itemTypes}
  onChange={(e) => setItemTypes(e.target.value)}
  placeholder="Search Item Types..."
/>
        <button>Search</button>
      </div>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Item Type ID</th>
              <th>Item Type Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Furnitures</td>
              <td>Items related to home and office furnishings</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
}

export default ItemTypes;
