import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import PlayerOff from "./components/layouts/Footers/PlayerOff";
import PlayerOn from "./components/layouts/Footers/PlayerOn";
import { usePlayer } from "./hooks/usePlayer";
import { useTheme } from "./hooks/useTheme";
import StandardHeader from "./components/layouts/Headers/StandardHeader";
import StandardAside from "./components/layouts/Asides/StandardAside";
import AsideDetailsSong from "./components/layouts/Asides/AsideDetailsSong";

const AppDefault = () => {
  const { currentTrack } = usePlayer();
  const { theme } = useTheme();

  return (
    <div className={`h-dvh flex flex-col bg-zinc-950 ${theme === "light" ? "light" : ""}`}>
      <StandardHeader />
      <div className="w-full flex-1 min-h-0 px-2 sm:px-3 py-2 sm:py-4.5 flex gap-2">
        <StandardAside />
        <main className="flex flex-1 flex-col min-h-0 min-w-0 overflow-y-auto bg-zinc-950 rounded-lg">
          <Outlet />
        </main>
        <AsideDetailsSong />
      </div>

      {currentTrack ? <PlayerOn /> : <PlayerOff />}
      <ToastContainer position="bottom-right" autoClose={2500} theme={theme} />
    </div>
  );
};

export default AppDefault;
