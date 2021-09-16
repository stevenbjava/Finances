import React, { useContext, useState } from "react";
import { useHistory } from "react-router-dom";
import Spinner from "./Spinner";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import UserContext from "../context/UserContext";
import UserService from "../services/UserService";
import useForm from "../hooks/useForm";
import validateLogin from "../validation/validateLogin";
import Styles from "../utilities/Styles";

const Login = () => {
  const [user, setUser] = useContext(UserContext);
  const [message, setMessage] = useState("");
  const [isSpinnerDisplayed, setIsSpinnerDisplayed] = useState(false);
  const history = useHistory();

  const userService = UserService();

  const styles = Styles();

  const login = async () => {
    try {
      const { name, lastLogin } = await userService.login({
        email: user.email,
        password: user.password,
      });

      setUser({
        name: name,
        email: user.email,
        password: user.password,
        loggedIn: true,
        lastLogin: lastLogin,
      });

      history.push("/housing");
    } catch (err) {
      setUser({
        name: "",
        email: "",
        password: "",
        loggedIn: false,
        lastLogin: "",
      });

      setMessage(err.message);
    }
  };

  const { handleChange, handleSubmit, errors, setErrors } = useForm(
    user,
    setUser,
    login,
    validateLogin
  );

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
    setErrors({});
  };

  return (
    <div>
      <div>
        <Spinner isDisplayed={isSpinnerDisplayed} />
        <div>
          <h3> Log In </h3>
          <div>
            <TextField
              name="email"
              label="Email"
              type="search"
              variant="outlined"
              onChange={handleChange}
              value={user.email}
            />
            {errors.email ? (
              <div style={{ color: styles.errorColor }}>{errors.email}</div>
            ) : null}
          </div>
          <br />
          <div>
            <TextField
              name="password"
              label="Password"
              type="password"
              variant="outlined"
              onChange={handleChange}
              value={user.password}
            />
            {errors.password ? (
              <div style={{ color: styles.errorColor }}>{errors.password}</div>
            ) : null}
          </div>
        </div>
        <br />
        <br />
        <div>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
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
