import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTags, faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import "react";

export default function Header() {
  const navlinkClass = "text-center text-lg font-semibold text-primary font-primary py-2";
  return (
    <>
      <header className="border-b border-gray-300 py-4 sticky top-0 bg-white z-50">
        <div className="flex justify-between items-center max-w-[1152px] mx-auto px-6 py-4">
          <a href="/" className="text-center text-primary font-semibold text-lg py-2">
            <FontAwesomeIcon icon={faTags} className= "h-8 w-8"/>
            <span className="font-bold">EazyStore</span>
          </a>
          <nav className="flex-items-center py-2 z-10">
            <ul className="flex space-x-6">
              <li>
                <a href="/home" className={navlinkClass}>
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className={navlinkClass}>
                  About
                </a>
              </li>
              <li>
                <a href="/contact" className={navlinkClass}>
                  Contact
                </a>
              </li>
              <li>
                <a href="/login" className={navlinkClass}>
                  Login
                </a>
              </li>
              <li>
                <a href="/cart" className="text-primary py-2">
                  <FontAwesomeIcon icon={faShoppingBasket} />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
