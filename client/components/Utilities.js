import React, { useState } from "react";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import { makeStyles } from "@material-ui/core/styles";

const Utilities = () => {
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

  const classes = useStyles();

  const addHandler = (event) => {
    return alert("test");
  };

  const updateHandler = (event) => {
    return alert("test");
  };

  const deleteHandler = (event) => {
    return alert("test");
  };

  const clearHandler = (event) => {
    return alert("test");
  };

  return (
    <div>
      <h2>Utilities</h2>
      <br />
      <div>
        <TextField
          id="date"
          label="Date"
          type="date"
          defaultValue="2017-05-24T10:30"
          className={classes.textField}
          InputLabelProps={{
            shrink: true,
          }}
        />
      </div>
      <br />
      <div>
        <TextField id="gas" label="Gas" type="search" variant="outlined" />
      </div>
      <br />
      <div>
        <TextField
          id="electric"
          label="Electric"
          type="search"
          variant="outlined"
        />
      </div>
      <br />
      <div>
        <TextField id="water" label="Water" type="search" variant="outlined" />
      </div>
      <br />
      <div>
        <TextField id="phone" label="Phone" type="search" variant="outlined" />
      </div>
      <br />
      <div>
        <Button variant="contained" color="primary" onClick={addHandler}>
          Add
        </Button>
        &nbsp;&nbsp;
        <Button variant="contained" color="primary" onClick={updateHandler}>
          Update
        </Button>
        &nbsp;&nbsp;
        <Button variant="contained" color="secondary" onClick={deleteHandler}>
          Delete
        </Button>
        &nbsp;&nbsp;
        <Button variant="contained" color="default" onClick={clearHandler}>
          Clear
        </Button>
      </div>
    </div>
  );
};

export default Utilities;
