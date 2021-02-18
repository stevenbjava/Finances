import React, { useContext } from "react";
import { Link, navigate } from "@reach/router";
import UserContext from "../context/UserContext";
import { css } from "@emotion/css";
import "../../public/stylesheets/App.css";
import Clock from "./Clock";

const NavBar = () => {
  const [user, setUser] = useContext(UserContext);

  const logoff = () => {
    setUser({
      name: "",
      email: "",
      password: "",
      loggedIn: false,
      lastLogin: "",
    });

    navigate("/");
  };

  const liStyle = css`
    float: left;
  `;

  const liaStyle = css`
    display: block;
    color: white;
    text-align: center;
    padding: 14px 16px;
    text-decoration: none;
    &:hover {
      background-color: #708090;
    }
  `;

  const displayNavBar = () => {
    if (user.loggedIn === true) {
      return (
        <div
          className={css`
            position: sticky;
            top: 0;
            z-index: 10;
          `}
        >
          <ul
            className={css`
              list-style-type: none;
              margin: 0;
              padding: 0;
              overflow: hidden;
              background-color: #2f4f4f;
            `}
          >
            <li className={liStyle}>
              <Link className={liaStyle} to="/housing">
                Housing
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/auto">
                Auto
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/utilities">
                Utilities
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/banking">
                Banking
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/taxes">
                Taxes
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/food">
                Food
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/summary">
                Summary
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/users">
                Users
              </Link>
            </li>
            <li className={liStyle}>
              <a className={liaStyle} href="#" onClick={logoff}>
                Logoff
              </a>
            </li>
          </ul>
          <div
            className={css`
              color: white;
              background-color: crimson;
              padding: 2px;
            `}
          >
            <h2>
              <span>Finances</span>
            </h2>
            <h4>
              <Clock />
            </h4>
          </div>
          <br />
        </div>
      );
    } else {
      return (
        <div
          className={css`
            position: sticky;
            top: 0;
            z-index: 10;
          `}
        >
          <ul
            className={css`
              list-style-type: none;
              margin: 0;
              padding: 0;
              overflow: hidden;
              background-color: #2f4f4f;
            `}
          >
            <li className={liStyle}>
              <Link className={liaStyle} to="/login">
                Login
              </Link>
            </li>
            <li className={liStyle}>
              <Link className={liaStyle} to="/signup">
                SignUp
              </Link>
            </li>
          </ul>
          <div
            className={css`
              color: white;
              background-color: crimson;
              padding: 2px;
            `}
          >
            <h2>
              <span>Finances</span>
            </h2>
            <h4>
              <Clock />
            </h4>
          </div>
          <br />
        </div>
      );
    }
  };

  return <div>{displayNavBar()}</div>;
};

export default NavBar;
