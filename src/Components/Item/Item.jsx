import React, { useState, useEffect, useRef,useContext } from "react";
import styles from "./Item.module.css";
import { FaHeart, FaArrowLeft, FaArrowRight, FaMapMarkerAlt, FaTimes } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import * as signalR from "@microsoft/signalr";
import { AuthContext } from "../../AuthContext";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

function Item() {
  const navigate = useNavigate();
  const [liked, setLiked] = useState([]);
  const [itemList, setItemList] = useState([]);
  const sliderRefs = useRef([]);
  const [showMapModal, setShowMapModal] = useState(false);
  const [routeData, setRouteData] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemTypesList, setItemTypesList] = useState([]);
  const [itemType, setItemType] = useState("");
  const [radius, setRadius] = useState("");
  const [userId, setUserId] = useState("");
  const{authData} = useContext(AuthContext);

  // const authData = {
  //   houseName: "3B Central Avenue",
  //   postalCode: "DA16 3AX",
  //   userId: "123", // replace with real auth userId
  // };

  useEffect(() => {
    document.title = "Item Page";
    setUserId(authData?.userId);
    getItems();
    getItemTypes();
  }, []);

  // SignalR connection
  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:44335/statusHub", { withCredentials: true })
      .withAutomaticReconnect()
      .build();

    connection.start().then(() => console.log("SignalR Connected"));

    connection.on("ItemStatusUpdated", (update) => {
      setItemList((prev) =>
        prev.map((item) =>
          item.itemId === update.itemId ? { ...item, status: update.status } : item
        )
      );
    });

    return () => connection.stop();
  }, []);

  async function getItems() {
    try {
      const res = await axios.get("https://localhost:44335/apiv1/Item/GetItemList");
      setItemList(res.data?.data || []);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  }

  async function getItemTypes() {
    try {
      const res = await axios.get("https://localhost:44335/apiv1/List/GetItemTypeList");
      setItemTypesList(res.data?.data || []);
    } catch (err) {
      console.error("Unable to get item types:", err);
    }
  }

  const changeStatus = (e, index) => {
    e.stopPropagation();
    setLiked((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const innerSettings = {
    dots: false,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
  };

  const handlePrev = (index) => sliderRefs.current[index].slickPrev();
  const handleNext = (index) => sliderRefs.current[index].slickNext();

  const ORS_API_KEY =
    "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6ImIyNmQ2OWUzZjI2NDQ4ODdiNGYxOGNhOGEyMDVkNmVhIiwiaCI6Im11cm11cjY0In0=";

  const getCoordinates = async (address) => {
    const res = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: {
        q: address,
        format: "json",
        addressdetails: 1,
        limit: 1,
        countrycodes: "gb",
      },
    });
    if (res.data.length > 0) {
      return {
        lat: parseFloat(res.data[0].lat),
        lon: parseFloat(res.data[0].lon),
      };
    }
    throw new Error("Address not found: " + address);
  };

  const handleViewMap = async (item) => {
    const startAddress = `${authData.houseName} ${authData.postalCode}`;
    const endAddress = `${item.houseName} ${item.postalCode}`;
    try {
      const start = await getCoordinates(startAddress);
      const end = await getCoordinates(endAddress);

      const res = await axios.get(
        `https://api.openrouteservice.org/v2/directions/driving-car`,
        {
          params: {
            api_key: ORS_API_KEY,
            start: `${start.lon},${start.lat}`,
            end: `${end.lon},${end.lat}`,
          },
        }
      );

      const route = res.data.features[0];
      const coords = route.geometry.coordinates.map((c) => [c[1], c[0]]);
      const distanceKm = (route.properties.summary.distance / 1000).toFixed(2);

      setRouteData({ coords, distance: distanceKm, start, end });
      setSelectedItem(item);
      setShowMapModal(true);
    } catch (err) {
      console.error("Error fetching route:", err);
      alert("Unable to get route for this address.");
    }
  };

  const changeItemStatus = async (status, itemId) => {
    if (!authData?.userId) return;
    try {
      const userId = authData?.userId;
      const body = { userId, itemId, status };
      const res = await axios.post(
        "https://localhost:44335/apiv1/Item/UpdateItemStatus",
        body,
        { headers: { "Content-Type": "application/json" } }
      );
      console.log(res.data);
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className={styles.main}>
      <div className={styles.addButton}>
        <button className={styles.buttonAdd} onClick={() => navigate("/item/additem")}>
          Add Item
        </button>
      </div>

      <div className={styles.filters}>
        <label>Item Name</label>
        <input type="text" placeholder="Enter item name" />
        <label>Radius</label>
        <select value={radius} onChange={(e) => setRadius(e.target.value)}>
          <option value="">--DISTANCE---</option>
          <option value="5">5 miles</option>
          <option value="10">10 miles</option>
          <option value="15">15 miles</option>
          <option value="20">20 miles</option>
        </select>
        <label>Item Types</label>
        <select value={itemType} onChange={(e) => setItemType(e.target.value)}>
          <option>--Select Item Types--</option>
          {Array.isArray(itemTypesList) && itemTypesList.length > 0
            ? itemTypesList.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.text.toUpperCase()}
                </option>
              ))
            : <option disabled>Loading item types...</option>}
        </select>
        <button className={styles.search}>Search</button>
      </div>

      <div className={styles.cardContainer}>
        {itemList.map((item, index) => {
          const imageArray = item.imageUrl ? item.imageUrl.split(",") : [];
          return (
            <div className={styles.card} key={index}>
              <div className={styles.imageBox}>
                <Slider ref={(el) => (sliderRefs.current[index] = el)} {...innerSettings}>
                  {imageArray.map((url, i) => (
                    <div key={i}>
                      <img alt={`Item ${i}`} src={url.trim()} className={styles.img} />
                    </div>
                  ))}
                </Slider>
              </div>

              <div className={styles.arrowContainer}>
                <button className={styles.innerArrow} onClick={() => handlePrev(index)}>
                  <FaArrowLeft />
                </button>
                <button className={styles.innerArrow} onClick={() => handleNext(index)}>
                  <FaArrowRight />
                </button>
              </div>

              <h2 className={styles.title}>{item.itemName}</h2>

              <table className={styles.tableBox}>
                <tbody>
                  <tr>
                    <td className={styles.tableTitle}>Status:</td>
                    <td>{item.status}</td>
                  </tr>
                  <tr>
                    <td className={styles.tableTitle}>Description:</td>
                    <td>{item.description}</td>
                  </tr>
                  <tr>
                    <td className={styles.tableTitle}>Location:</td>
                    <td>
                      {item.houseName}, {item.streetName}, {item.postalCode}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className={styles.mapIcon}>
                <FaMapMarkerAlt onClick={() => handleViewMap(item)} />
                <FaHeart
                  className={`${styles.heartIcon} ${liked.includes(index) ? styles.liked : ""}`}
                  onClick={(e) => changeStatus(e, index)}
                />
              </div>

              {userId === item.userId && (
                <div className={styles.status}>
                  <label>Change Status</label>
                  <select onChange={(e) => changeItemStatus(e.target.value, item.itemId)}>
                    <option value="Active">Active</option>
                    <option value="Booked">Booked</option>
                    <option value="Taken">Taken</option>
                  </select>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showMapModal && routeData && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <button className={styles.closeButton} onClick={() => setShowMapModal(false)}>
              <FaTimes />
            </button>
            <h3 className={styles.leaflet}>
              Route to {selectedItem?.itemName} ({routeData.distance} km)
            </h3>
            <MapContainer
              center={routeData.coords[0]}
              zoom={12}
              style={{ height: "400px", width: "100%", borderRadius: "10px" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              <Marker position={[routeData.start.lat, routeData.start.lon]}>
                <Popup>Your Location</Popup>
              </Marker>
              <Marker position={[routeData.end.lat, routeData.end.lon]}>
                <Popup>Item Location</Popup>
              </Marker>
              <Polyline positions={routeData.coords} color="blue" />
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default Item;




