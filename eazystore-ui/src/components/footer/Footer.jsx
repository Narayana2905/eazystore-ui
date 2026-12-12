import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import "react";

function Footer() {
  return (
    <footer className="flex justify-center items-center gap-1 font-primary text-gray-500 py-4">
      Built with <FontAwesomeIcon icon={faHeart} className="text-red-500 mx-1 animate-pulse" aria-hidden="true" />
      by
      <a href="" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-primary text-gray-500 py-4">
        eazybytes
      </a>
    </footer>
  );
}

export default Footer;
