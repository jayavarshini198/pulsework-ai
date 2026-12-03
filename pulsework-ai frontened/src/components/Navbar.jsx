
import { Link, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import Button from "./Button";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between border-b border-sage/15 bg-olive px-6 py-5 md:px-12">

      <Link to="/">
        <Logo />
      </Link>

      <div className="hidden items-center gap-9 text-sm text-sage/80 md:flex">
        <a href="#features" className="transition hover:text-sage">
          Features
        </a>

        <a href="#about" className="transition hover:text-sage">
          About
        </a>
      </div>

      <div className="flex items-center gap-5">
        <Link
          to="/login"
          className="text-sm font-medium text-sage transition hover:text-gold"
        >
          Login
        </Link>

        <Button
          className="px-4 py-2 text-sm"
          onClick={() => navigate("/register")}
        >
          Get Started
        </Button>
      </div>

    </nav>
  );
}

export default Navbar;
