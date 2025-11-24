// App.js
import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./AuthContext";

import Home from "./Components/Home/Home";
import Layout from "./Components/Layout/Layout";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import User from "./Components/User/User";
import Item from "./Components/Item/Item";
import ItemTypes from "./Components/ItemTypes/ItemTypes";
import AddItemType from "./Components/ItemTypes/AddItemType";
import AddItem from "./Components/Item/AddItem";
import Userinfo from "./Components/User/Userinfo";
import Role from "./Components/Role/Role";
import AddRole from "./Components/Role/AddRole";
import RolePermission from "./Components/Role/RolePermission";
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes (wrapped in Layout) */}
          <Route path="/" element={<LayoutWrapper />}>
            <Route path="dashboard" element={<DashboardWrapper />} />
            <Route path="user" element={<User />} />
            <Route path="role" element ={<Role/>}/>
            <Route path="item" element={<Item />} />
            <Route path="itemtype" element={<ItemTypes />} />
            <Route path="itemtype/additemtype" element={<AddItemType />} />
            <Route path="item/additem" element={<AddItem />} />
            <Route path="user/userinfo" element={<Userinfo />} />
            <Route path="role" element ={<Role/>}/>
            <Route path="role/addRole" element ={<AddRole/>}/>
<Route path="/role/rolePermission/:roleId" element={<RolePermission />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

const LayoutWrapper = () => {
  const { authData } = useContext(AuthContext);

  // if (!authData?.token) {
  //   return <Navigate to="/login" replace />;
  // }

  return <Layout />;
};


const DashboardWrapper = () => {
  const { authData } = useContext(AuthContext);

  // if (!authData?.token) {
  //   return <Navigate to="/login" replace />;
  // }

  return <div>Dashboard Content</div>;
};

export default App;
