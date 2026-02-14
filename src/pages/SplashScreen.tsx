import Button from "../components/Button";
import logoAsabri from "../assets/Logo Asabri.png";
import logoTaspen from "../assets/Logo-taspen.png";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/home");
  };

  return (
    <div className="flex flex-col w-screen h-screen bg-white items-center justify-center p-4">
      {/* Header */}
      <h1 className="text-blue-800 text-3xl font-bold text-center leading-tight">
        <span>
          Frequet Asked <span className="text-yellow-400">Question</span>{" "}
        </span>
        <br />
        Pensiunan Asabri,
        <br /> Taspen & Kantor Pos
      </h1>

      {/* Tombol */}
      <Button
        variant="secondary"
        className="mt-8 w-40 shadow-md"
        onClick={handleClick}
      >
        lanjut
      </Button>

      <br />

      <div className="flex gap-4 mb-6">
        {/* Container Logo Asabri */}
        <div className="flex items-center justify-center w-24 h-24">
          <img
            src={logoAsabri}
            alt="Logo Asabri"
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Container Logo Taspen */}
        <div className="flex items-center justify-center w-24 h-24  rounded-lg p-2">
          <img
            src={logoTaspen}
            alt="Logo Taspen"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
