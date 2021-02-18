import React, { useState, useEffect } from "react";
import Button from "./Button";
import UserService from "../services/UserService";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import Select from "@material-ui/core/Select";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import Button2 from "@material-ui/core/Button";

import Table from "@material-ui/core/Table";
import Paper from "@material-ui/core/Paper";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TablePagination from "@material-ui/core/TablePagination";
import TableRow from "@material-ui/core/TableRow";

const Users = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
    name: "",
    status: "",
    lastLogin: "",
  });

  const [userArray, setUserArray] = useState([]);

  const [message, setMessage] = useState("");

  const userService = UserService();

  const findAllUsers = () => {
    userService
      .findAllUsers()
      .then((userArray) => {
        setUserArray(userArray);
      })
      .catch((err) => {
        setMessage(err);
      });
  };

  const addUser = (user) => {
    userService
      .addUser(user)
      .then(() => {
        findAllUsers();
        clear();
      })
      .catch((err) => {
        setMessage(err);
      });
  };

  const updateUser = (user) => {
    userService
      .updateUser(user)
      .then(() => {
        findAllUsers();
        clear();
      })
      .catch((err) => {
        setMessage(err);
      });
  };

  const deleteUser = (user) => {
    userService
      .deleteUser(user)
      .then(() => {
        findAllUsers();
        clear();
      })
      .catch((err) => {
        setMessage(err);
      });
  };

  const clear = () => {
    setUser({
      email: "",
      password: "",
      name: "",
      status: "",
      lastLogin: "",
    });

    setMessage("");
  };

  const selectUserRow = (selectedUser) => {
    setUser({
      email: selectedUser.email,
      password: selectedUser.password,
      name: selectedUser.name,
      status: selectedUser.status,
      lastLogin: selectedUser.lastLogin,
    });
  };

  useEffect(() => {
    userService
      .findAllUsers()
      .then((userArray) => {
        setUserArray(userArray);
      })
      .catch((err) => {
        setMessage(err);
      });
  }, []);

  let newUser = {
    email: user.email,
    password: user.password,
    name: user.name,
    status: user.status,
    lastLogin: user.lastLogin,
  };

  const useStyles = makeStyles((theme) => ({
    formControl: {
      margin: theme.spacing(1),
      minWidth: 120,
    },
    selectEmpty: {
      marginTop: theme.spacing(2),
    },
  }));

  const classes = useStyles();

  return (
    <div>
      <h3>Users</h3>
      <br />
      <div>
        <TextField
          id="email"
          label="Email"
          type="search"
          variant="outlined"
          size="40"
          onChange={(event) => {
            setUser(Object.assign(newUser, { email: event.target.value }));
          }}
          value={user.email}
        />
      </div>
      <br />
      <div>
        <TextField
          id="password"
          label="Password"
          type="search"
          variant="outlined"
          size="40"
          onChange={(event) => {
            setUser(Object.assign(newUser, { password: event.target.value }));
          }}
          value={user.password}
        />
      </div>
      <br />
      <div>
        <TextField
          id="name"
          label="Name"
          type="search"
          variant="outlined"
          size="40"
          onChange={(event) => {
            setUser(Object.assign(newUser, { name: event.target.value }));
          }}
          value={user.name}
        />
      </div>
      <br />
      <div>
        {/*<FormControl variant="outlined" className={classes.formControl}>
          <InputLabel id="select-placeholder-status-label">Status</InputLabel>*/}
        <Select
          labelId="select-placeholder-status-label"
          id="status-label"
          value={user.status}
          onChange={(event) => {
            setUser(Object.assign(newUser, { status: event.target.value }));
          }}
          displayEmpty
          className=""
          label="Status"
        >
          <MenuItem value="active">Active</MenuItem>
          <MenuItem value="inactive">Inactive</MenuItem>
          <MenuItem value="suspended">Suspended</MenuItem>
        </Select>
        {/*</FormControl>*/}
      </div>
      <br />
      <div>
        <span>Last Login:</span>&nbsp;&nbsp;
        <span>{user.lastLogin}</span>
      </div>
      <br />
      <table>
        <tbody>
          <tr>
            <td>
              <Button
                name="Add"
                type="primary"
                handler={() => {
                  addUser(user);
                }}
              />
            </td>
            <td>
              <Button
                name="Update"
                type="success"
                handler={() => {
                  updateUser(user);
                }}
              />
            </td>
            <td>
              <Button
                name="Delete"
                type="danger"
                handler={() => {
                  deleteUser(user);
                }}
              />
            </td>
            <td>
              <Button name="Clear" type="info" handler={clear} />
            </td>
          </tr>
        </tbody>
      </table>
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
      <br />
      <table>
        <tbody>
          <tr>
            <th>Email</th>
            <th>Password</th>
            <th>Name</th>
            <th>Status</th>
            <th>Last Login</th>
          </tr>
          {userArray.map((user) => (
            <tr
              className="table-row"
              key={[user.email]}
              onClick={() => {
                selectUserRow(user);
              }}
            >
              <td>
                <span>{user.email}</span>
              </td>
              <td>
                <span>{user.password}</span>
              </td>
              <td>
                <span>{user.name}</span>
              </td>
              <td>
                <span>{user.status}</span>
              </td>
              <td>
                <span>{user.lastLogin}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
