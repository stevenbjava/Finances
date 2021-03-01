import React, { useState, useEffect } from "react";
import Button from "./Button";
import UserService from "../services/UserService";
import TextField from "@material-ui/core/TextField";
import { makeStyles } from "@material-ui/core/styles";
import Select from "@material-ui/core/Select";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import Button2 from "@material-ui/core/Button";

import Paper from "@material-ui/core/Paper";
import Table from "@material-ui/core/Table";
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

  ////////////////////////

  const columns = [
    { id: "email", label: "Email", minWidth: 50 },
    { id: "password", label: "Password", minWidth: 50 },
    { id: "name", label: "Name", minWidth: 50 },
    { id: "status", label: "Status", minWidth: 50 },
    { id: "last-login", label: "Last Login", minWidth: 50 },
  ];

  function createData(name, code, population, size) {
    const density = population / size;
    return { name, code, population, size, density };
  }

  const rows = [
    createData("India", "IN", 1324171354, 3287263),
    createData("China", "CN", 1403500365, 9596961),
    createData("Italy", "IT", 60483973, 301340),
    createData("United States", "US", 327167434, 9833520),
    createData("Canada", "CA", 37602103, 9984670),
    createData("Australia", "AU", 25475400, 7692024),
    createData("Germany", "DE", 83019200, 357578),
    createData("Ireland", "IE", 4857000, 70273),
    createData("Mexico", "MX", 126577691, 1972550),
    createData("Japan", "JP", 126317000, 377973),
    createData("France", "FR", 67022000, 640679),
    createData("United Kingdom", "GB", 67545757, 242495),
    createData("Russia", "RU", 146793744, 17098246),
    createData("Nigeria", "NG", 200962417, 923768),
    createData("Brazil", "BR", 210147125, 8515767),
  ];

  const useStyles = makeStyles({
    root: {
      width: "100%",
    },
    container: {
      maxHeight: 440,
    },
  });

  const classes = useStyles();
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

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
      <br />
      <Paper className={classes.root}>
        <TableContainer className={classes.container}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    style={{ minWidth: column.minWidth }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => {
                  return (
                    <TableRow
                      hover
                      role="checkbox"
                      tabIndex={-1}
                      key={row.code}
                    >
                      {columns.map((column) => {
                        const value = row[column.id];
                        return (
                          <TableCell key={column.id} align={column.align}>
                            {column.format && typeof value === "number"
                              ? column.format(value)
                              : value}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[10, 25, 100]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onChangePage={handleChangePage}
          onChangeRowsPerPage={handleChangeRowsPerPage}
        />
      </Paper>
    </div>
  );
};

export default Users;
