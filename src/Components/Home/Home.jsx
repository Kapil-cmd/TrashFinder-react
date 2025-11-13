import React, { useState } from "react";
import styles from "./Home.module.css";
import aboutImg from "./aboutuss.webp";
import serviceImg from "./items.jpg";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [date] = useState(new Date());

  function handleReset() {
    setName("");
    setEmail("");
    setMessage("");
  }

  function handleEmail(event) {
    setMessage(event.target.value);
  }

  return (
    <div className={styles.main}>

      <div className={styles.nav}>
        {/* //Import Navbar */}
        <Navbar
  bgColor="lightgreen"
  linkColor="black"
  height="60px"
  showSearch={true}
/>
      </div>


      <div className={styles.maincontainer}>
        <div className={styles.aboutus}>
          <p>ABOUT US</p>
        </div>
        <div className={styles.aboutContainer}>
          <p>
            Trash-Finder lets households list unwanted items, promoting reuse,
            reducing waste, saving money, supporting sustainability, fostering
            community connections, and helping organize spaces while lowering
            environmental impact.
          </p>
          <img src={aboutImg} alt="About Us" className="about-img" />
        </div>
      </div>


      <div className={styles.service}>
        <p>OUR SERVICES</p>
        <div className={styles.serviceItem}>
          <img src={serviceImg} alt="Services" className={styles.serviceImg} />
          <ul className={styles.serviceList}>
            <li>Login – Users can securely log in to their accounts.</li>
            <li>See Nearby Items – View items listed by people nearby.</li>
            <li>Add to Wishlist – Save favourite items to view later.</li>
            <li>
              Change Item Status – Update an item’s status (e.g., available,
              sold, or donated).
            </li>
            <li>Post New Item – Allow users to list a new item with details and images.</li>
          </ul>
        </div>
      </div>

      <div className={styles.contactus}>
          <p >MAIL US</p>

        <div className={styles.contact}>
          <div className={styles.contactbox}>
            <label>Full Name</label>
            <br />
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <br />

            <label>Email Address</label>
            <br />
            <input
              type="text"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <br />

            <label>Message</label>
            <br />
            <textarea value={message} onChange={handleEmail} />
            <br />

            <button type="submit" className={styles.submit}>
              Send
            </button>
            <button type="button" onClick={handleReset} className={styles.reset}>
              Reset
            </button>
          </div>

          <div className={styles.contactInfo}>
            <p>Our Information:</p>
            <p>Location: Central Avenue, DA16 3AX, Welling, United Kingdom</p>
            <p>Phone Number: 07873719563</p>
            <p>Email: karkikapil@proton.me</p>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <p >
          @Created by TrashFinder {date.getFullYear()}
        </p>
      </div>
    </div>
  );
}

export default Home;
