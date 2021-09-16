import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import Styles from "../utilities/Styles";

const SignUp = () => {
  const [maidenName, setMaidenName] = useState("");
  const [petName, setPetName] = useState("");
  const [favoriteFood, setFavoriteFood] = useState("");
  const [password, setPassword] = useState("");
  const [reenteredPassword, setReenteredPassword] = useState("");
  const history = useHistory();

  const maidenNameHandler = (event) => {
    setMaidenName(event.target.value);
  };

  const petNameHandler = (event) => {
    setPetName(event.target.value);
  };

  const favoriteFoodHandler = (event) => {
    setFavoriteFood(event.target.value);
  };

  const passwordHandler = (event) => {
    setPassword(event.target.value);
  };

  const reenteredPasswordHandler = (event) => {
    setReenteredPassword(event.target.value);
  };

  const submitHandler = (event) => {
    history.push("/login");
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <br />
      <div>
        <TextField
          id="mothers-maiden-name"
          label="Mother's Maiden Name"
          type="search"
          variant="outlined"
          onChange={maidenNameHandler}
        />
      </div>
      <br />
      <div>
        <TextField
          id="pets-name"
          label="Pet's Name"
          type="search"
          variant="outlined"
          onChange={petNameHandler}
        />
      </div>
      <br />
      <div>
        <TextField
          id="favorite-food"
          label="Favorite Food"
          type="search"
          variant="outlined"
          onChange={favoriteFoodHandler}
        />
      </div>
      <br />
      <div>
        <TextField
          id="password"
          label="Password"
          type="search"
          variant="outlined"
          nChange={passwordHandler}
        />
      </div>
      <br />
      <div>
        <TextField
          id="reenter-password"
          label="Reenter Password"
          type="search"
          variant="outlined"
          onChange={reenteredPasswordHandler}
        />
      </div>
      <br />
      <br />
      <div>
        <Button variant="contained" color="primary" onClick={submitHandler}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default SignUp;
