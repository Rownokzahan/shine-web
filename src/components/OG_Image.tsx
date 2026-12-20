import logo from "../assets/logo/logo-vertical.png";

const OG_Image = () => {
  return (
    <div className="h-[630px] w-[1200px] shrink-0 overflow-hidden bg-white grid place-items-center">
      <img src={logo} alt="" className="w-64" />
    </div>
  );
};

export default OG_Image;
