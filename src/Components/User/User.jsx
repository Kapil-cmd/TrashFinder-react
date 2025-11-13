import React, { useState, useEffect } from "react";
import styles from "./User.module.css";

function User() {
  const [currentPage, setCurrentPage] = useState(1);
  const [userList, setUserList] = useState([]);

  function handlePaginationIncrease() {
    setCurrentPage(prev => prev + 1);
  }

  function handlePaginationDecrease() {
    setCurrentPage(prev => Math.max(1, prev - 1));
  }

  useEffect(() => {
    document.title = "User Page";

    fetch("https://localhost:44335/apiv1/User/GetUserList")
      .then(res => res.json())
      .then(data => {
        console.log("API Response:", data);
        setUserList(data?.data || []);
      })
      .catch(err => console.error("Error fetching users:", err));
  }, []);

  return (
    <div className={styles.userContent}>
      <div className={styles.add}>
        <button className={styles.addButton}>Add User</button>
      </div>
      <div className={styles.filter}>
        <label>Full Name:</label>
        <input type="text" placeholder="John Doe" />
        <label>Phone Number:</label>
        <input type="text" placeholder="123456789" />
        <label>Email:</label>
        <input type="text" placeholder="johndoe@email.com" />
        <button type="submit">Search</button>
      </div>


      <div className={styles.userTable}>
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Address</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {userList.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No users found.
                </td>
              </tr>
            ) : (
              userList.map((user, index) => (
                <tr key={user.userId || index}>
                  <td>{index + 1}</td>
                  <td>{user.fullName}</td>
                  <td>Welling</td>
                  <td>{user.phoneNumber}</td>
                  <td>{user.email}</td>
                  <td>
                    <button>Edit</button>
                    <button>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>


        <div className={styles.pagination}>
          <button onClick={handlePaginationDecrease} disabled={currentPage === 1}>
            Previous
          </button>
          <span>Page {currentPage}</span>
          <button onClick={handlePaginationIncrease}>Next</button>
        </div>
      </div>
    </div>
  );
}

export default User;
