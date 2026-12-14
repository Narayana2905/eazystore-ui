import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTags, faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { Link , NavLink } from "react-router-dom";
import {useContext} from "react";
import { useCart } from "../store/cart-context.jsx";

export default function Header() {
  // const {totalQuantity} = useContext(CartContext);
  const {totalQuantity} = useCart();
  const navlinkClass = "text-center text-lg font-semibold text-primary font-primary py-2";
  return (
    <>
      <header className="border-b border-gray-300 py-4 sticky top-0 bg-white z-50">
        <div className="flex justify-between items-center max-w-[1152px] mx-auto px-6 py-4">
          <Link to="/" className="text-center text-primary font-semibold text-lg py-2">
            <FontAwesomeIcon icon={faTags} className= "h-8 w-8"/>
            <span className="font-bold">EazyStore</span>
          </Link>
          <nav className="flex-items-center py-2 z-10">
            <ul className="flex space-x-6">
              <li>
                <NavLink to="/home" className={({isActive})=>{
                  return isActive ?`underline  ${navlinkClass}` : navlinkClass
                }}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={({isActive})=>{
                  return isActive ?`underline  ${navlinkClass}` : navlinkClass
                }}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({isActive})=>{
                  return isActive ?`underline  ${navlinkClass}` : navlinkClass
                }}>
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/login" className={({isActive})=>{
                  return isActive ?`underline  ${navlinkClass}` : navlinkClass
                }}>
                  Login
                </NavLink>
              </li>
              <li>
                <Link to="/cart" className="text-primary py-2">
                  <FontAwesomeIcon icon={faShoppingBasket} />
                  <div className="">{totalQuantity}</div>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
