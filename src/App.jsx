import "./App.css";
import { Outlet } from "react-router";
import { useLoaderData } from "react-router";
import { useNavigation } from "react-router";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";

function App() {
  const navigation = useNavigation();
  //console.log(navigation);
  const posts = useLoaderData();
  //console.log(navigation);
  return (
    <>
      <Navbar />
      <Outlet context={posts} />
      <Footer />
    </>
  );
}

export default App;
