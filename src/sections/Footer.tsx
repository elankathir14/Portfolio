const year = new Date().getFullYear();
export function Footer() {
  return (
    <footer className="footer">
      <p>© {year} Elankathir K</p>
      <p>Built with React and TypeScript in Karur, India.</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
