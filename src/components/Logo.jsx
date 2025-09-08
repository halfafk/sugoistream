import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to={"/home"}> 
	  <h1 className="text-blue-500 font-bold text-xl drop-shadow-[0_1.2px_1.2px_rgba(240,240,240,0.8)]">SUGOISTREAM</h1>
    </Link>
  );
};

export default Logo;
