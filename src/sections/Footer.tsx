const year = new Date().getFullYear();
export function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        ELAN<span>KATHIR</span>
        <b>.</b>
      </a>
      <p>Designed & built with React by Elankathir K.</p>
      <p>© {year} All rights reserved.</p>
    </footer>
  );
}
