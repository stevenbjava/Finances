import React, { useContext } from "react";
import { Link, useHistory } from "react-router-dom";
import Banner from "./Banner";
import UserContext from "../context/UserContext";
import "../styles/navbar.scss";

const NavBar = () => {
  const [user, setUser] = useContext(UserContext);
  const history = useHistory();

  const logoff = () => {
    setUser({
      name: "",
      email: "",
      password: "",
      loggedIn: false,
      lastLogin: "",
    });

    history.push("/");
  };

  const displayNavBar = () => {
    if (user.loggedIn) {
      return (
        <div className="navbar-top">
          <ul className="navbar-ul">
            <li className="navbar-li">
              <Link className="navbar-link" to="/housing">
                Housing
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/auto">
                Auto
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/utilities">
                Utilities
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/banking">
                Banking
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/taxes">
                Taxes
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/food">
                Food
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/summary">
                Summary
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/users">
                Users
              </Link>
            </li>
            <li className="navbar-li">
              <a className="navbar-link" href="#" onClick={logoff}>
                Logoff
              </a>
            </li>
          </ul>
          <Banner />
          <br />
        </div>
      );
    } else {
      return (
        <div className="navbar-top">
          <ul className="navbar-ul">
            <li className="navbar-li">
              <Link className="navbar-link" to="/login">
                Login
              </Link>
            </li>
            <li className="navbar-li">
              <Link className="navbar-link" to="/signup">
                SignUp
              </Link>
            </li>
          </ul>
          <Banner />
          <br />
        </div>
      );
    }
  };

  return <div>{displayNavBar()}</div>;
};

export default NavBar;
