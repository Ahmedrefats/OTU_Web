import { FaArrowRight } from "react-icons/fa";


function Header() {
return <header id="header">
    <nav className="navbar">
        <img src="/OtuLogo.png" alt="Uni-logo" class="logo" />
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">ِAbout</a></li>
            <li><a href="#">Faculties</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">Contact</a></li>

        </ul>
            <div className="account">
                <a href="#">Login
                </a>
                <a href="#" className="btn-join">Join Us
                     <FaArrowRight />
                </a>

            </div>
    </nav>
  </header>;
}

export default Header;