import React from "react";
import Header from "../header/Header";
import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";
import Sidebar from "../sidebar/Sidebar";
import Card from "../card/Card";

const Layout = ({ getdata, getCategoryMeals, meals }) => {
  return (
    <>
      <Sidebar />

      <Outlet />

      <Footer />
    </>
  );
};

export default Layout;
