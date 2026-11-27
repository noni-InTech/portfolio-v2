import headerLogo from '../assets/Logo.svg';
export default function Navbar() {
  return (
    <header className="navbar-wrapper">

      <nav className="navbar">
        {/* nav logo */}
                    <a class="navbar-brand" href="#First">
		        <img src={headerLogo} alt="logo" />
		    </a>

        <ul className="nav-links">
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact" className="nav-cta">Let&apos;s Talk</a></li>
        </ul>
      </nav>
    </header>
  );
}