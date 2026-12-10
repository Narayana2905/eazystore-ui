import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import "react";

function Footer() {
  return (
    <footer className="footer">
      Built with <FontAwesomeIcon icon={faHeart} className="fa-icon" />
      by
      <a href="" target="_blank" rel="noopener noreferrer">
        eazybytes
      </a>
    </footer>
  );
}

export default Footer;
