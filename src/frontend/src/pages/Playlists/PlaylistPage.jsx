import { FaPlay } from "react-icons/fa";
import ImageTeste from "../../assets/coverArtists/Doglas & lavinia.png";
import PlaylistRemovingOrAdition from "../../components/buttons/PlaylistRemovingOrAdition";
import { ToastContainer } from "react-toastify";
import Shuffle from "../../components/buttons/Shuffle";
import TrackSongList from "../../components/lists/TrackSongList";
import { tracks } from "../../data/tracks";

const PlaylistPage = () => {
  return (
    <div className="w-full h-dvh bg-linear-to-b from-zinc-800 to-zinc-950 rounded-xl flex flex-col @container">
      <div className="h-[40%] w-full bg-zinc-800 flex py-6 px-5">
        <img
          className="h-32 md:h-38 lg:h-44 bg-cover aspect-square shrink-0 rounded-lg hover:shadow-xl/30 hover:scale-105 transition duration-300"
          src={ImageTeste}
          alt={"Teste Alt"}
        />
        <div className="min-w-0 flex flex-col justify-center px-5">
          <span className="text-sm font-medium text-white">
            {"Playlist Tipo"}
          </span>

          <h1 className="text-white text-[clamp(1.5rem,8cqw,4rem)] font-extrabold tracking-tight leading-none my-2">
            {"Nome da playlist"}
          </h1>

          <div className="flex w-full gap-4 ">
            <span className="text-white font-bold">{"Cantor"}</span>
            <span className="text-neutral-400">
              {"• Ano • x músicas, x min"}
            </span>
          </div>
        </div>
      </div>
      <div className="w-full h-[20%] p-5">
        <div className="flex gap-3 items-center">
          <div className="h-14 w-14 flex items-center justify-center bg-[#964F4C] rounded-full hover:scale-105 hover:brightness-110 transition duration-200 cursor-pointer">
            <FaPlay size={20} />
          </div>
          <PlaylistRemovingOrAdition size={40} />
          <Shuffle size={40} />
        </div>
      </div>

      <div className="flex flex-col w-full px-10">
        <div className="w-full flex text-neutral-500 font-bold border-b">
          <span className="w-[5%]">#</span>
          <span className="w-[65%]">Title</span>
          <span className="w-[20%]">Date added</span>
          <span className="w-[10%]">Minutes</span>
        </div>

        <div className="w-full mt-5 cursor-pointer">
          {
            tracks.map((m) => (
              <TrackSongList 
                key={m.id}
                id={m.id}
                image={m.image}
                name={m.name}
                description={m.description}
                dateAdded={m.dateAdded}
                minutes={m.minutes}
              />
            ))
          }
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default PlaylistPage;
