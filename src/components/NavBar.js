import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AuthService from "../services/auth.service";

const NavBar = ({ currentUser, setCurrentUser }) => {

  const [showClientBoard, setShowClientBoard] = useState(false);
  const [showAgentGuichetBoard, setShowAgentGuichetBoard] = useState(false);
  const [showAgentGuichetGetBoard, setShowAgentGuichetGetBoard] =
    useState(false);
  useEffect(() => {
    if (currentUser) {
      setShowClientBoard(currentUser.roles.includes("ROLE_CLIENT"));
      setShowAgentGuichetBoard(currentUser.roles.includes("ROLE_AGENT_GUICHET"));
      setShowAgentGuichetGetBoard(
        currentUser.roles.includes("ROLE_AGENT_GUICHET_GET")
      );
    }
  }, [currentUser]);
  const logOut = () => {
    AuthService.logout();
    setShowClientBoard(false);
    setShowAgentGuichetBoard(false);
    setShowAgentGuichetGetBoard(false);
    setCurrentUser(null);
  };

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <Link to={"/"} className="navbar-brand">
      React 2026 Training
      </Link>
      <div className="navbar-nav mr-auto">
        <li className="nav-item">
          <Link to={"/home"} className="nav-link">
            Home
          </Link>
        </li>
        {(showAgentGuichetBoard || showAgentGuichetGetBoard) && (
          <>
            <li className="nav-item">
              <Link to={"/manage_customers"} className="nav-link">
                Customer management
              </Link>
            </li>
            <li className="nav-item">
              <Link to={"/manage_bankaccounts"} className="nav-link">
                Bank account management
              </Link>
            </li>
          </>
        )}
        {showClientBoard && (
          <>
            <li className="nav-item">
              <Link to={"/consult_account"} className="nav-link">
              Bank account management
              </Link>
            </li>
            <li className="nav-item">
              <Link to={"/add_wirer_transfer"} className="nav-link">
              Wirer transfert
              </Link>
            </li>
          </>
        )}
        {currentUser && (
          <li className="nav-item">
            <Link to={"/profile"} className="nav-link">
             Profile
            </Link>
          </li>
        )}
      </div>
      {currentUser ? (
        <div className="navbar-nav ml-auto">
          <li className="nav-item">
            <Link to={"/profile"} className="nav-link">
            {currentUser.username}
            </Link>
          </li>
          <li className="nav-item">
            <a href="/login" className="nav-link" onClick={logOut}>
             Logout
            </a>
          </li>
        </div>
      ) : (
        <div className="navbar-nav ml-auto">
          <li className="nav-item">
            <Link to={"/login"} className="nav-link">
             Login
            </Link>
          </li>
          <li className="nav-item">
            <Link to={"/register"} className="nav-link">
             Signup
            </Link>
          </li>
        </div>
      )}
    </nav>
  );
};
export default NavBar;
