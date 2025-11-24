import React, { useState, useEffect,useContext } from "react";
import { NavLink } from "react-router-dom";
import { FaBell } from "react-icons/fa";
import styles from "./Dashboard.module.css";
import profileImg from "./about.jpg";
import { Navigate, useNavigate }  from "react-router-dom";
import { AuthContext } from "../../AuthContext";
export function HorizontalNavbar() {
  const [notificationCount, setNotificationCount] = useState(0);
  const [notificationStatus, setNotificationStatus] = useState(false);
  const [profileStatus, setProfileStatus] = useState(false);
  const [userName, setUserName] = useState("Kapil");
  const navigate = useNavigate();
const { authData, setAuthData } = useContext(AuthContext);


  useEffect(() => {
    document.title = "Dashboard";
    const interval = setInterval(() => setNotificationCount((prev) => prev + 1), 5000);
    console.log(authData);
    return () => clearInterval(interval);
  }, []);

  const handleBellClick = () => {
    setNotificationStatus(!notificationStatus);
    setProfileStatus(!setProfileStatus);
    setNotificationCount(0);
  };
  const handleLogout =()=>{
      navigate("/Home");
  }
  const handleProfile = () => {
    setProfileStatus(!profileStatus)
    setNotificationStatus(!setNotificationCount);
  };
 const handleInfo =() =>{
    navigate("/user/userinfo");
 }
  return (
    <nav className={styles.horizontal}>
      <p className={styles.logo}>Trash-Finder</p>

      <div className={styles.search}>
        <input type="text" placeholder="Search..." />
        {/* <button type="button">Search</button> */}
      </div>

      <p className={styles.greet}>Welcome {authData?.userName}</p>

      <div className={styles.rightSection}>
        <div className={styles.bellContainer} onClick={handleBellClick}>
          <FaBell className={styles.bell} />
          {notificationCount > 0 && <span className={styles.badge}>{notificationCount}</span>}
        </div>

        {notificationStatus && (
          <div className={styles.notificationBox}>
            <ul>
              <li>Your item is gone.</li>
              <li>Please change the status of item.</li>
              <li>Your item request was approved.</li>
              <li>A new message has arrived.</li>
            </ul>
          </div>
        )}

        <div className={styles.profileContainer} onClick={handleProfile}>
          <img src={authData?.imageUrl} alt="Profile" className={styles.avatar} />
        </div>

        {profileStatus && (
          <div className={styles.profileBox}>
            <table>
              <tbody>
                <tr><td>Profile</td></tr>
                <tr><td onClick={handleInfo} style={{cursor:"pointer"}}> Setting
                  </td></tr>
                <tr><td>Change Password</td></tr>
                <tr><td><NavLink to="/">
                  </NavLink>Logout</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </nav>
  );
}

export function VerticalSidebar() {
  return (
    <div className={styles.vertical}>
      <nav className={styles.verticalnav}>
        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? styles.activeNav : undefined)}>Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/user" className={({ isActive }) => (isActive ? styles.activeNav : undefined)}>User</NavLink>
          </li>
          <li>
            <NavLink to="/role" className={({ isActive }) => (isActive ? styles.activeNav : undefined)}>Role</NavLink>
          </li>
          <li>
            <NavLink to="/itemtype" className={({ isActive }) => (isActive ? styles.activeNav : undefined)}>ItemType</NavLink>
          </li>
          <li>
            <NavLink to="/item" className={({ isActive }) => (isActive ? styles.activeNav : undefined)}>Item</NavLink>
          </li>
          <li>
            <NavLink to="/wishlist" className={({ isActive }) => (isActive ? styles.activeNav : undefined)}>WishList</NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}

// Default Dashboard component that includes both Horizontal and Vertical
export default function Dashboard() {
  return (
    <>
      <HorizontalNavbar />
      <VerticalSidebar />
    </>
  );
}
