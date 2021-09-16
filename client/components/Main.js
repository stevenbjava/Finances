import React, { useState } from "react";
import { Provider } from "react-redux";
import { BrowserRouter, Switch, Route } from "react-router-dom";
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
import store from "../store";
import "../styles/main.scss";

const Main = () => {
  const userHook = useState({
    name: "",
    email: "",
    password: "",
    loggedIn: false,
    lastLogin: "",
  });

  return (
    <Provider store={store}>
      <UserContext.Provider value={userHook}>
        <div>
          <div className="main-top">
            <BrowserRouter>
              <NavBar />
              <Switch>
                <Route exact path="/" component={Login} />
                <Route path="/login" component={Login} />
                <Route path="/signup" component={SignUp} />
                <Route path="/housing" component={Housing} />
                <Route path="/auto" component={Auto} />
                <Route path="/utilities" component={Utilities} />
                <Route path="/banking" component={Banking} />
                <Route path="/food" component={Food} />
                <Route path="/taxes" component={Taxes} />
                <Route path="/summary" component={Summary} />
                <Route path="/users" component={Users} />
              </Switch>
            </BrowserRouter>
          </div>
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

export default Main;
