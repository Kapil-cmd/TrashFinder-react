import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ItemTypes.module.css";
import axios from "axios";

function ItemTypes() {
  const navigate = useNavigate();
  const [itemTypesList, setItemTypesList] = useState([]);
  const[itemTypes,setItemTypes] = useState("");

  useEffect(() => {
    document.title = "Item Types";
    getItemTypeList();
  }, []);

  const handleAddClick = () => {
    navigate("/itemtype/additemtype");

  };

  async function getItemTypeList(){
    var response = await axios.get("https://localhost:44335/apiv1/List/GetItemTypeList")
    .then((res) =>{
        console.log(res.data);
        setItemTypesList(res.data?.data)
    })
    .catch((error) => console.log("Unable to get list",error));
  }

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
            {itemTypesList.length > 0 && (
              itemTypesList.map((items,i) =>{
            <tr>
              <td>{i}</td>
              <td>Furnitures</td>
              <td>Items related to home and office furnishings</td>
              <td>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
}

export default ItemTypes;
