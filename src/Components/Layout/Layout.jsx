import React from "react";
import { HorizontalNavbar, VerticalSidebar } from "../Dashboard/Dashboard";
import styles from "./Layout.module.css";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className={styles.layout}>
      <HorizontalNavbar />
      <div className={styles.wrapper}>
        <VerticalSidebar />
        <main className={styles.mainContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
