import "./App.css";
import { Outlet } from "react-router";
import { useLoaderData } from "react-router";
import { useNavigation } from "react-router";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import { useState } from "react";
import { getJwt } from "./api/localStorage";

function App() {
  const navigation = useNavigation();
  const [loggedIn, setLoggedIn] = useState(() => getJwt() != null);
  //console.log(navigation);
  const posts = useLoaderData();
  //console.log(navigation);
  return (
    <>
      <Navbar loggedIn={loggedIn} setLoggedIn={setLoggedIn} />
      <Outlet context={{ posts, loggedIn }} />
      <Footer />
    </>
  );
}

export default App;
