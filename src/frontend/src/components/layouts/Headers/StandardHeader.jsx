// Import Logo
import LogoLaranja from "../../../assets/icon/LogoLaranja.png";

// Import Icons
import { Moon, Search, X } from "lucide-react";
import { House } from "lucide-react";
import { Sun } from "lucide-react";
import { CircleUser } from "lucide-react";

// Import Hooks
import { useContext, useRef, useState } from "react";
import { ExpandedContext } from "../../../context/ExpandedContext";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useTheme } from "../../../hooks/useTheme";
import api from "../../../services/api";
import { clearSession, getUser } from "../../../utils/auth";
import { usePlayer } from "../../../hooks/usePlayer";

const StandardHeader = () => {
  const navigate = useNavigate();

  // DARK MODE AND LIGHT MODE (global, salvo no localStorage)
  const { theme, toggleTheme } = useTheme();

  // PESQUISA: vai para a Home com ?q=termo (a Home busca na API do iTunes)
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [term, setTerm] = useState(searchParams.get("q") ?? "");
  const debounce = useRef(null);
  const onHome = location.pathname === "/home/home-page";

  const goSearch = (value) => {
    const q = value.trim();
    navigate(q ? `/home/home-page?q=${encodeURIComponent(q)}` : "/home/home-page", { replace: onHome });
  };

  const handleChange = (value) => {
    setTerm(value);
    clearTimeout(debounce.current);
    // na Home pesquisa enquanto digita; nas outras páginas só com Enter
    if (onHome) debounce.current = setTimeout(() => goSearch(value), 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearTimeout(debounce.current);
    goSearch(term);
  };

  const clearSearch = () => {
    setTerm("");
    clearTimeout(debounce.current);
    if (onHome) goSearch("");
  };

  // HANDLE PERFIL
  const [tapProfile, setTapProfile] = useState(false);
  const tapUserProfile = () => setTapProfile(!tapProfile);

  // CONTEXT EXPANDEDE
  const { expanded } = useContext(ExpandedContext);

  // LOGOUT: revoga o token na API, limpa o localStorage e volta pro login
  const { stopPlayer } = usePlayer();
  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.error(error); // mesmo com erro na API a sessão local é encerrada
    } finally {
      stopPlayer();
      clearSession();
      navigate("/login");
    }
  };

  return (
    <div className={`bg-zinc-950 min-h-0 w-full flex ${expanded ? "max-h-0 overflow-hidden opacity-0 p-0" : "max-h-24 opacity-100  p-3"} transition-[height_opacity] duration-1000`}>
      {/* Icon Page */}
      <div className="shrink-0 lg:w-1/3 h-full px-1 sm:px-4">
        <img
          src={LogoLaranja}
          alt="Logo DGFY Laranja"
          onClick={() => navigate("/home/home-page")}
          className="h-9 sm:h-12 cursor-pointer"
        />
      </div>
      {/* Search */}
      <div className="flex-1 min-w-0 lg:flex-none lg:w-1/3 h-full flex items-center gap-2 sm:gap-3 px-2 lg:px-0">
        <div onClick={() => navigate("/home/home-page")} className="hidden sm:block shrink-0 bg-zinc-800 p-2 rounded-full hover:scale-105 hover:bg-zinc-600 transition-all cursor-pointer">
          <House className="text-orange-500" size={30} />
        </div>
        <form onSubmit={handleSubmit} className="w-full min-w-0 relative" role="search">
          <Search className="absolute bottom-1.5 sm:bottom-3 left-2 text-zinc-400/80" />
          <input
            className="bg-zinc-800 p-2 sm:p-3 px-10 text-sm sm:text-base text-white placeholder:font-bold rounded-full w-full focus:outline-3 focus:outline-orange-500 hover:bg-zinc-700 transition-colors"
            type="search"
            placeholder="O que você quer ouvir?"
            value={term}
            onChange={(e) => handleChange(e.target.value)}
          />
          {term && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Limpar pesquisa"
              className="absolute right-3 bottom-1.5 sm:bottom-3 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X />
            </button>
          )}
        </form>
      </div>
      {/* Menu */}
      <div className="shrink-0 lg:w-1/3 flex h-full px-1 sm:px-4 items-center justify-end gap-3 sm:gap-5">
        <a
          href="https://github.com/doglasgabriell"
          target="_blank"
          type="button"
          className="hidden lg:inline text-zinc-400 font-bold hover:text-zinc-300 cursor-pointer transition-all"
        >
          Git Hub do Gabriell
        </a>
        <button
          className="cursor-pointer"
          onClick={toggleTheme}
          title={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
        >
          {theme === "dark" ? (
            <Sun className="cursor-pointer hover:scale-110 text-orange-500 transition-all" />
          ) : (
            <Moon className="cursor-pointer hover:scale-110 text-orange-500 transition-all" />
          )}
        </button>
        <div className="flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <CircleUser
              onClick={tapUserProfile}
              className="hover:scale-110 transition-all text-orange-500 cursor-pointer"
              size={35}
            />
            {tapProfile && (
              <div className="absolute z-10 w-64 sm:w-80 p-1 top-12.5 -right-1 sm:-right-5.5 flex flex-col bg-zinc-800 border border-white/10 rounded-sm">
                <div className="h-8 px-2 w-full flex items-center hover:bg-zinc-700 hover:rounded-sm transition-all cursor-pointer">
                  <span className=" text-white font-bold">{getUser()?.name ?? "Perfil"}</span>
                </div>
                <div
                  onClick={handleLogout}
                  className="h-8 px-2 w-full flex items-center hover:bg-zinc-700 hover:rounded-sm transition-all cursor-pointer"
                >
                  <span className=" text-white font-bold">Sair</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandardHeader;
