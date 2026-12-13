import Footer from "./components/footer/Footer";
// import Home from "./components/Home";
import Header from "./components/Header";
import { Outlet } from "react-router-dom";
import {useNavigation} from "react-router-dom"
function App() {
  const navigation = useNavigation();
  return (
    <>
      <Header className="shrink-0 w-full bg-white shadow-md z-50" />
      {
        navigation.state === "loading" ? (
          <div className="flex justify-center items-center h-screen">
            <span className="text-2xl font-semibold text-gray-500">
              Loading...
            </span>
          </div>
        ) : (
          <Outlet/>
        )
      }
      
      {/* <Home className="bg-gray-100" /> */}
      <Footer className="shrink-0 w-full bg-dark text-lighter" />
    </>
  );
}

export default App;
