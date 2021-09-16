import React from "react";
import "../styles/buttons.scss";

const Button = (props) => {
  const { name, type, handler, title } = props;

  let backgroundColor = "#008cba"; // blue

  switch (type) {
    case "info":
      backgroundColor = "gray";
      break;
    case "primary":
      backgroundColor = "#008cba";
      break;
    case "success":
      backgroundColor = "green";
      break;
    case "warn":
      backgroundColor = "orange";
      break;
    case "danger":
      backgroundColor = "red";
      break;
    default:
      backgroundColor = "#008cba";
      break;
  }

  return (
    <button className="button" onClick={handler} title={title}>
      {name}
    </button>
  );
};

export default Button;
