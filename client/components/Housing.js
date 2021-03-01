import React, { useState } from "react";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";
import Styles from "../utilities/Styles";

const Housing = () => {
  const styles = Styles();

  const classes = styles.useStyles();

  const [value, setValue] = useState("own");

  const handleChange = (event) => {
    setValue(event.target.value);
  };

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
      <h2>Housing</h2>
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
      <FormControl component="fieldset">
        <FormLabel component="legend">Type</FormLabel>
        <RadioGroup
          aria-label="own-rent"
          name="own-rent"
          value={value}
          onChange={handleChange}
        >
          <FormControlLabel value="own" control={<Radio />} label="Own" />
          <FormControlLabel value="rent" control={<Radio />} label="Rent" />
        </RadioGroup>
      </FormControl>
      <br />
      <br />
      {value === "own" ? (
        <div>
          <div>
            <TextField
              id="mortgage"
              label="Mortgage"
              type="search"
              variant="outlined"
            />
          </div>
          <br />
          <div>
            <TextField
              id="home-owners-insurance"
              label="Home Owners Insurance"
              type="search"
              variant="outlined"
            />
          </div>
          <br />
          <div>
            <TextField
              id="property-tax"
              label="Property Tax"
              type="search"
              variant="outlined"
            />
          </div>
        </div>
      ) : (
        <div>
          <TextField id="rent" label="Rent" type="search" variant="outlined" />
        </div>
      )}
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

export default Housing;
