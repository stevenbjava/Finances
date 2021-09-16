import React, { useState } from "react";
import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";
import Styles from "../utilities/Styles";
import useForm from "../hooks/useForm";
import validateHousing from "../validation/validateHousing";

const Housing = () => {
  const styles = Styles();

  const classes = styles.useStyles();

  const initialState = {
    mortgage: "",
    homeOwnersInsurance: "",
    propertyTax: "",
  };

  const [formFields, setFormFields] = useState(initialState);
  const [errors, setErrors] = useState({});

  let { handleChange, handleErrors } = useForm(
    formFields,
    setFormFields,
    setErrors,
    validateHousing
  );

  const [value, setValue] = useState("own");

  const addHandler = () => {
    handleErrors();
  };

  const updateHandler = () => {
    handleErrors();
  };

  const deleteHandler = () => {
    handleErrors();
  };

  const clearHandler = () => {
    setFormFields(initialState);
    setErrors({});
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
              name="mortgage"
              label="Mortgage"
              type="search"
              variant="outlined"
              value={formFields.mortgage}
              onChange={handleChange}
            />
            {errors.mortgage ? (
              <div style={{ color: styles.errorColor }}>{errors.mortgage}</div>
            ) : null}
          </div>
          <br />
          <div>
            <TextField
              id="homeOwnersInsurance"
              name="homeOwnersInsurance"
              label="Home Owners Insurance"
              type="search"
              variant="outlined"
              value={formFields.homeOwnersInsurance}
              onChange={handleChange}
            />
            {errors.homeOwnersInsurance ? (
              <p style={{ color: styles.errorColor }}>
                {errors.homeOwnersInsurance}
              </p>
            ) : null}
          </div>
          <br />
          <div>
            <TextField
              id="propertyTax"
              name="propertyTax"
              label="Property Tax"
              type="search"
              variant="outlined"
              value={formFields.propertyTax}
              onChange={handleChange}
            />
            {errors.propertyTax ? (
              <div style={{ color: styles.errorColor }}>
                {errors.propertyTax}
              </div>
            ) : null}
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
      {/*isFetching ? (
        <p style={{ color: styles.errorColor }}>Fetching data</p>
      ) : null*/}
    </div>
  );
};

export default Housing;
