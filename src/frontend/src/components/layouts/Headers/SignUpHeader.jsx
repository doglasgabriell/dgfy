import LogoLaranja from "../../../assets/icon/LogoLaranja.png";
import { IoHomeSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import ToastInfo from "../../Toasts/ToastInfo";
import { ToastContainer } from "react-toastify";

const SignUpHeader = ({ search, setSearch }) => {
  return (
    <header className="flex h-18 bg-zinc-950 items-center p-2">
      <div className="shrink-0 lg:w-1/3 p-2 lg:p-4">
        <img
          src={LogoLaranja}
          alt="Logo DGFY Laranja"
          className="h-9 sm:h-12 cursor-pointer"
        />
      </div>

      <div className="flex-1 min-w-0 lg:flex-none lg:w-1/3 flex items-center justify-center gap-2 lg:gap-4 px-2 lg:px-0">
        <button
          onClick={() => ToastInfo("You're already on the home page")}
          className="hidden sm:block shrink-0 bg-zinc-800 p-3 rounded-full items-center justify-center hover:scale-105 transition-all cursor-pointer"
        >
          <IoHomeSharp color="white" size={30} />
        </button>
        <ToastContainer />
        <input
          type="text"
          className="bg-zinc-800 p-2 sm:p-3 px-4 sm:px-3 text-sm sm:text-base min-w-0 text-white placeholder:font-bold rounded-full w-full focus:outline-3 focus:outline-orange-500"
          placeholder="O que você deseja ouvir?"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="shrink-0 lg:w-1/3">
        <nav className="flex text-white justify-end gap-3 sm:gap-8 items-center">
          <Link to="/register">
            <button className="hidden sm:inline text-white font-bold opacity-70 hover:opacity-100 transition-all cursor-pointer">
              Inscrever-se
            </button>
          </Link>

          <Link to="/login">
            <button className="bg-orange-500 px-3 sm:px-4 py-2 text-sm sm:text-base rounded-full font-bold hover:bg-red-500 transition-all cursor-pointer">
              Entrar
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default SignUpHeader;
