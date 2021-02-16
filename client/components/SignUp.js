import React, { useState } from "react";

const SignUp = () => {
  const [maidenName, setMaidenName] = useState("");
  const [petName, setPetName] = useState("");
  const [favoriteFood, setFavoriteFood] = useState("");
  const [password, setPassword] = useState("");
  const [reenteredPassword, setReenteredPassword] = useState("");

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
    alert("Submitted");
  };

  return (
    <div>
      <h2>Sign Up</h2>
      <br />
      <div>
        <div>
          <span>Mother's Maiden Name:</span>&nbsp;&nbsp;
          <input type="text" onChange={maidenNameHandler} />
        </div>
        <br />
        <div>
          <span>Pet's Name:</span>&nbsp;&nbsp;
          <input type="text" onChange={petNameHandler} />
        </div>
        <br />
        <div>
          <span>Favorite Food:</span>&nbsp;&nbsp;
          <input type="text" onChange={favoriteFoodHandler} />
        </div>
        <br />
        <div>
          <span>Password:</span>&nbsp;&nbsp;
          <input type="text" onChange={passwordHandler} />
        </div>
        <br />
        <div>
          <span>Re-Enter Password:</span>&nbsp;&nbsp;
          <input type="text" onChange={reenteredPasswordHandler} />
        </div>
      </div>
      <br />
      <div>
        <button onClick={submitHandler}>Submit</button>
      </div>
    </div>
  );
};

export default SignUp;
