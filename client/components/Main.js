import React, { useState } from "react";
import { Router } from "@reach/router";
import { css } from "@emotion/css";
import Login from "./Login";
import SignUp from "./SignUp";
import Housing from "./Housing";
import Auto from "./Auto";
import Utilities from "./Utilities";
import Banking from "./Banking";
import Food from "./Food";
import Taxes from "./Taxes";
import Summary from "./Summary";
import Users from "./Users";
import UserContext from "../context/UserContext";
import NavBar from "./NavBar";

const Main = () => {
  const userHook = useState({
    name: "",
    email: "",
    password: "",
    loggedIn: false,
    lastLogin: "",
  });

  return (
    <UserContext.Provider value={userHook}>
      <div>
        <div
          className={css`
            text-align: center;
          `}
        >
          <NavBar />
          <Router>
            <Login path="/" />
            <Login path="/login" />
            <SignUp path="/signup" />
            <Housing path="/housing" />
            <Auto path="/auto" />
            <Utilities path="/utilities" />
            <Banking path="/banking" />
            <Food path="/food" />
            <Taxes path="/taxes" />
            <Summary path="/summary" />
            <Users path="/users" />
          </Router>
        </div>
      </div>
    </UserContext.Provider>
  );
};

export default Main;
