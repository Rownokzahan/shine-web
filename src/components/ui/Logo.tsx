import logoHorizontal from "../../assets/logo/logo-horizontal.png";
import logoVertical from "../../assets/logo/logo-vertical.png";

interface LogoProps {
  type: "horizontal" | "vertical";
}

const Logo = ({ type }: LogoProps) => {
  if (type === "horizontal") {
    return <img src={logoHorizontal} alt="Logo" className="h-13 object-contain" />;
  }

  return <img src={logoVertical} alt="Logo" className="h-30 object-contain" />;
};

export default Logo;
