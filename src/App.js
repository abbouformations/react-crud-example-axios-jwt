import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./components/NavBar";
import AuthService from "./services/auth.service";
import { useState } from "react";
import RoutesApplications from "./components/routes.applications";
function App() {
  const [currentUser, setCurrentUser] = useState(
    AuthService.getCurrentUser()
  );
  return (
    <>
      <NavBar currentUser={currentUser} setCurrentUser={setCurrentUser}/>
      <RoutesApplications setCurrentUser={setCurrentUser}/>
    </>
  );
}

export default App;