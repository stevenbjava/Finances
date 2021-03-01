import React, { useContext, useState } from "react";
import { navigate } from "@reach/router";
import Spinner from "./Spinner";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import UserContext from "../context/UserContext";
import UserService from "../services/UserService";

const Login = () => {
  const [user, setUser] = useContext(UserContext);
  const [message, setMessage] = useState("");
  const [isSpinnerDisplayed, setIsSpinnerDisplayed] = useState(false);

  const userService = UserService();

  const clearLoginPage = () => {
    setIsSpinnerDisplayed(false);

    setUser({
      name: "",
      email: "",
      password: "",
      isLoggedIn: false,
      lastLogin: "",
    });

    setMessage("");
  };

  const login = () => {
    userService
      .login({
        email: user.email,
        password: user.password,
      })
      .then(({ name, lastLogin }) => {
        setUser({
          name: name,
          email: user.email,
          password: user.password,
          loggedIn: true,
          lastLogin: lastLogin,
        });

        navigate("/housing");
      })
      .catch((err) => {
        setUser({
          name: "",
          email: "",
          password: "",
          loggedIn: false,
          lastLogin: "",
        });

        setMessage(err.message);
      });
  };

  return (
    <div>
      <div>
        <Spinner isDisplayed={isSpinnerDisplayed} />
        <div>
          <h3> Log In </h3>
          <div>
            <TextField
              id="email"
              label="Email"
              type="search"
              variant="outlined"
              onChange={(event) => {
                setUser({
                  name: user.name,
                  email: event.target.value,
                  password: user.password,
                  loggedIn: user.loggedIn,
                  lastLogin: user.lastLogin,
                });
              }}
              onClick={() => {
                setUser({
                  name: "",
                  email: "",
                  password: user.password,
                  loggedIn: false,
                  lastLogin: "",
                });

                setMessage("");
              }}
              value={user.email}
            />
          </div>
          <br />
          <div>
            <TextField
              id="password"
              label="Password"
              type="password"
              variant="outlined"
              onChange={(event) => {
                setUser({
                  name: user.name,
                  email: user.email,
                  password: event.target.value,
                  loggedIn: user.loggedIn,
                  lastLogin: user.lastLogin,
                });
              }}
              onClick={() => {
                setUser({
                  name: user.name,
                  email: user.email,
                  password: "",
                  loggedIn: user.loggedIn,
                  lastLogin: user.lastLogin,
                });

                setMessage("");
              }}
              value={user.password}
            />
          </div>
        </div>
        <br />
        <br />
        <div>
          <Button variant="contained" color="primary" onClick={login}>
            Login
          </Button>
          &nbsp;&nbsp;
          <Button variant="contained" color="default" onClick={clearLoginPage}>
            Clear
          </Button>
        </div>
      </div>
      <br />
      <div>
        <span
          style={{
            color: "maroon",
            fontSize: "20px",
          }}
        >
          {message}
        </span>
      </div>
    </div>
  );
};

export default Login;
