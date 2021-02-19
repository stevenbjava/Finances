import { makeStyles } from "@material-ui/core/styles";

const Styles = () => {
  const useStyles = makeStyles((theme) => ({
    container: {
      display: "flex",
      flexWrap: "wrap",
    },
    textField: {
      marginLeft: theme.spacing(1),
      marginRight: theme.spacing(1),
      width: 200,
    },
    root: {
      "& > *": {
        margin: theme.spacing(1),
      },
      "& .MuiTextField-root": {
        margin: theme.spacing(1),
        width: "25ch",
      },
    },
  }));

  return Object.freeze({
    textColor: "#58595b",
    lightTextColor: "lightgray",
    errorColor: "#d9272d",
    infoIconBorderColor: "#666",
    infoIconBackgroundColor: "#d9272d",
    enabledButtonColor: "#d9272d",
    disabledButtonColor: "#e5c8cd",
    pageColor: "whitesmoke",
    backgroundColor: "white",
    borderColor: "lightgray",
    linkColor: "#59789c",
    fontFamily: "Nexa",
    useStyles,
  });
};

export default Styles;
