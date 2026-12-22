import { Arrow } from "../Marks";

export default function Footer() {
  return (
    <footer>
      <p>© {new Date().getFullYear()} Tumi</p>
      <a href="#main" className="inline-link">Back to top <Arrow direction="up" /></a>
    </footer>
  );
}
