import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";

import Header from "./Components/Header_footer/header";
import Footer from "./Components/Header_footer/footer";
import Home from "./Components/Home";
import Signin from "./Components/Signin";

const Routess = (props) => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/sign_in" exact element={<Signin />} />
        <Route path="/" exact element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default Routess;
