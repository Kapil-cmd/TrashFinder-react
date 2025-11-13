import { useEffect, useContext, useState, useRef } from "react";
import { AuthContext } from "../../AuthContext";
import styles from "./UserInfo.module.css";
import axios from "axios";

const UserInfo = () => {
  const { authData } = useContext(AuthContext);

  const [countryList, setCountryList] = useState([]);
  const[profileImage,setProfileImage] = useState([]);
  const [countyList, setCountyList] = useState([]);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [streetName, setStreetName] = useState("");
  const [addressId, setAddressId] = useState("");
  const [imageAddress, setImageAddress] = useState("");
  const [postCode, setPostCode] = useState("");
  const [countryId, setCountryId] = useState("");
  const [countyId, setCountyId] = useState("");
  const [countryName, setCountryName] = useState("");
  const [countyName, setCountyName] = useState("");
  const [status, setStatus] = useState("");
  const [houseName, setHouseName] = useState("");
  const [cityName, setCityName] = useState("");
  const [userId, setUserId] = useState("");

  const [searchCountry, setSearchCountry] = useState("");
  const [searchCounty, setSearchCounty] = useState("");

  const [showCountryList, setShowCountryList] = useState(false);
  const [showCountyList, setShowCountyList] = useState(false);

  const [validationMessage, setValidationMessage] = useState("");
  const [phoneValidationMessage, setPhoneValidationMessage] = useState("");
  const [fullNameValidationMessage, setFullNameValidationMessage] = useState("");
  const [houseValidationMessage, setHouseValidationMessage] = useState("");
  const [streetValidationMessage, setStreetValidationMessage] = useState("");
  const [postalValidationMessage, setPostalValidationMessage] = useState("");
  const [cityValidationMessage, setCityValidationMessage] = useState("");
  const [countryValidationMessage, setCountryValidationMessage] = useState("");
  const [countyValidationMessage, setCountyValidationMessage] = useState("");

  const countryRef = useRef(null);
  const countyRef = useRef(null);

  useEffect(() => {
    document.title = "User Information";

    const fetchUserInfo = async () => {
      const id = authData?.userId;
      if (!id) return;
      try {
        const response = await fetch(
          `https://localhost:44335/apiv1/User/GetUserInfo?userId=${id}`
        );
        const data = await response.json();
        if (data && data.data) {
          const info = data.data;
          setUserId(info.userId);
          setUserName(info.userName);
          setEmail(info.email);
          setPhoneNumber(info.phoneNumber);
          setFullName(info.fullName);
          setStreetName(info.streetName);
          setAddressId(info.addressId);
          setImageAddress(info.imageAddress);
          setPostCode(info.postalCode);
          setCountryId(info.countryId);
          setCountyId(info.countyId);
          setCountryName(info.countryName);
          setCountyName(info.countyName);
          setStatus(info.status);
          setHouseName(info.houseName);
          setCityName(info.cityName);
        }
      } catch (error) {
        console.error("Error fetching user info:", error);
      }
    };

    const fetchCountryList = async () => {
      try {
        const response = await fetch(
          "https://localhost:44335/apiv1/List/GetCountryList"
        );
        const data = await response.json();
        if (data && data.data) {
          setCountryList(data.data);
        }
      } catch (error) {
        console.error("Error fetching country list:", error);
      }
    };

    fetchUserInfo();
    fetchCountryList();
  }, [authData]);

  // Handle click outside dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (countryRef.current && !countryRef.current.contains(event.target)) {
        setShowCountryList(false);
      }
      if (countyRef.current && !countyRef.current.contains(event.target)) {
        setShowCountyList(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleImage = (e) => {
  const file = e.target.files[0]; 
  if (!file) return; 

  const allowed = ["jpg", "png", "jpeg"];
  const extension = file.name.split('.').pop().toLowerCase();

  if (!allowed.includes(extension)) {
    setValidationMessage('INVALID IMAGE!!!');
    return;
  }

  setValidationMessage(''); 
  setProfileImage(file);
};

  const handleCountryChange = async (value, text) => {
    setCountryId(value);
    setCountryName(text);
    setShowCountryList(false);
    setCountyName("");
    setCountyList([]);

    try {
      const response = await fetch(
        `https://localhost:44335/apiv1/List/GetCountyList?countryId=${value}`
      );
      const data = await response.json();
      if (data && data.data) {
        setCountyList(data.data);
      }
    } catch (error) {
      console.error("Error fetching county list:", error);
    }
  };

  const filteredCountries = countryList.filter((c) =>
    c.text.toLowerCase().includes(searchCountry.toLowerCase())
  );

  const filteredCounties = countyList.filter((c) =>
    c.text.toLowerCase().includes(searchCounty.toLowerCase())
  );

  const handleSubmit = async () => {
      setValidationMessage("");
    setPhoneValidationMessage("");
    setFullNameValidationMessage("");
    setHouseValidationMessage("");
    setStreetValidationMessage("");
    setPostalValidationMessage("");
    setCityValidationMessage("");
    setCountryValidationMessage("");
    setCountyValidationMessage("");

    if (!phoneNumber) return setPhoneValidationMessage("Phone Number is required!");
    if (!fullName) return setFullNameValidationMessage("Full Name is required!");
    if (!houseName) return setHouseValidationMessage("House Name is required!");
    if (!streetName) return setStreetValidationMessage("Street Name is required!");
    if (!postCode) return setPostalValidationMessage("Postal Code is required!");
    if (!cityName) return setCityValidationMessage("City Name is required!");
    if (!countryId) return setCountryValidationMessage("Country is required!");
    if (!countyId) return setCountyValidationMessage("County is required!");
    if (!userId) return setValidationMessage("No user found!");
  const formData = new FormData();
  formData.append("UserId", authData.userId);
  formData.append("UserName", userName);
  formData.append("Email", email);
  formData.append("PhoneNumber", phoneNumber);
  formData.append("FullName", fullName);
  formData.append("HouseName", houseName);
  formData.append("StreetName", streetName);
  formData.append("PostalCode", postCode);
  formData.append("City", cityName);
  formData.append("CountryId", countryId);
  formData.append("CountyId", countyId);
  formData.append("ImageUrl", imageAddress);
  if (profileImage) formData.append("profileImage", profileImage);

  try {
    const response = await axios.post(
      "https://localhost:44335/apiv1/User/UpdateUserInfo",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    if (response.data.success) {
      alert("User info updated successfully!");
    } else {
      setValidationMessage(response.data.message || "Failed to update user info!");
    }
  } catch (error) {
    console.error("Error updating user info:", error);
    setValidationMessage("Error updating user info!");
  }
};


  return (
    <div className={styles.wrapper}>
      <div className={styles.form}>
        <h1>User Info</h1>
        <div className={styles.image}>
          <img
            src={imageAddress}
            className={styles.profileImg}
            alt={userName}
          />
<div className={styles.fileUploadInput}>
  <input 
    type="file" 
    id="fileUpload" 
    onChange={handleImage} 
    accept="image/*"
  />
  <label htmlFor="fileUpload">Upload Image</label>
  {profileImage && <span>{profileImage.name}</span>}
</div>


          <p className={styles.validationMessage}>{validationMessage}</p>
          <h2>{fullName?.toUpperCase()}</h2>
        </div>

        <div className={styles.child}>
          <div className={styles.content}>
            <div>
              <label>User Name*</label>
              <input type="text" value={userName} readOnly />
            </div>
            <div>
              <label>Email*</label>
              <input type="text" value={email} readOnly />
            </div>
          </div>

          <div className={styles.content}>
            <div>
              <label>Phone Number*</label>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
              <p className={styles.validationMessage}>{phoneValidationMessage}</p>
            </div>
            <div>
              <label>Full Name*</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <p className={styles.validationMessage}>{fullNameValidationMessage}</p>
            </div>
          </div>

          <div className={styles.content}>
            <div>
              <label>House Name*</label>
              <input
                type="text"
                value={houseName}
                onChange={(e) => setHouseName(e.target.value)}
              />
              <p className={styles.validationMessage}>{houseValidationMessage}</p>
            </div>
            <div>
              <label>Street Name*</label>
              <input
                type="text"
                value={streetName}
                onChange={(e) => setStreetName(e.target.value)}
              />
              <p className={styles.validationMessage}>{streetValidationMessage}</p>
            </div>
          </div>

          <div className={styles.content}>
            <div>
              <label>Postal Code*</label>
              <input
                type="text"
                value={postCode}
                onChange={(e) => setPostCode(e.target.value)}
              />
              <p className={styles.validationMessage}>{postalValidationMessage}</p>
            </div>
            <div>
              <label>City Name*</label>
              <input
                type="text"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
              />
              <p className={styles.validationMessage}>{cityValidationMessage}</p>
            </div>
          </div>

          <div className={styles.content}>
            <div ref={countryRef} className={styles.dropdownContainer}>
              <label>Country*</label>
              <div
                className={styles.selectBox}
                onClick={() => setShowCountryList(!showCountryList)}
              >
                {countryName || "Select Country"}
              </div>
              {showCountryList && (
                <div className={styles.dropdownList}>
                  <input
                    type="text"
                    placeholder="Search country..."
                    value={searchCountry}
                    onChange={(e) => setSearchCountry(e.target.value)}
                    className={styles.searchInput}
                  />
                  <ul>
                    {filteredCountries.length > 0 ? (
                      filteredCountries.map((type) => (
                        <li
                          key={type.value}
                          onClick={() =>
                            handleCountryChange(type.value, type.text)
                          }
                        >
                          {type.text}
                        </li>
                      ))
                    ) : (
                      <li className={styles.noMatch}>No matching country</li>
                    )}
                  </ul>
                </div>
              )}
              <p className={styles.validationMessage}>{countryValidationMessage}</p>
            </div>

            {/* County Dropdown */}
            <div ref={countyRef} className={styles.dropdownContainer}>
              <label>County*</label>
              <div
                className={styles.selectBox}
                onClick={() => setShowCountyList(!showCountyList)}
              >
                {countyName || "Select County"}
              </div>
              {showCountyList && (
                <div className={styles.dropdownList}>
                  <input
                    type="text"
                    placeholder="Search county..."
                    value={searchCounty}
                    onChange={(e) => setSearchCounty(e.target.value)}
                    className={styles.searchInput}
                  />
                  <ul>
                    {filteredCounties.length > 0 ? (
                      filteredCounties.map((type) => (
                        <li
                          key={type.value}
                          onClick={() => {
                            setCountyId(type.value);
                            setCountyName(type.text);
                            setShowCountyList(false);
                          }}
                        >
                          {type.text}
                        </li>
                      ))
                    ) : (
                      <li className={styles.noMatch}>No matching county</li>
                    )}
                  </ul>
                </div>
              )}
              <p className={styles.validationMessage}>{countyValidationMessage}</p>
            </div>
          </div>

          <div className={styles.button}>
            <button onClick={handleSubmit}>Submit</button>
            <button type="reset">Reset</button>
            <p className={styles.validationMessage}>{validationMessage}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;
