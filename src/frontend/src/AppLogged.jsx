import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import StandardHeader from "./components/layouts/Headers/StandardHeader";
import PlayerOff from "./components/layouts/Footers/PlayerOff";
import PlayerOn from "./components/layouts/Footers/PlayerOn";
import { usePlayer } from "./hooks/usePlayer";
import { useTheme } from "./hooks/useTheme";

const AppLogged = () => {
  const { currentTrack } = usePlayer();
  const { theme } = useTheme();

  return (
    <div className={`h-dvh flex flex-col bg-zinc-950 ${theme === "light" ? "light" : ""}`}>
      <StandardHeader />

      <main className="flex flex-1 flex-col min-h-0 p-2 sm:p-3 overflow-y-auto bg-zinc-950 rounded-lg">
        <Outlet />
      </main>


      {currentTrack ? <PlayerOn /> : <PlayerOff />}
      <ToastContainer position="bottom-right" autoClose={2500} theme={theme} />
    </div>
  );
};

export default AppLogged;
