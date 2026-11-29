import ImageTeste from "../../assets/coverArtists/Doglas & lavinia.png"

const TrackSongList = ({id, image, name, description, dateAdded, minutes}) => {
  return (
    <div className="w-full flex text-white items-center py-2 hover:bg-neutral-800 rounded-md">
        <div className="w-[5%]">
            <span>{id}</span>
        </div>

        <div className="w-[65%] flex gap-2">
            <img className="rounded-md w-12 h-12 bg-cover aspect-square bg-center shrink-0" src={image} alt={"alt"} />
            <div className="flex flex-col">
                <span className="font-bold truncate text-clip">{name}</span>
                <span className="font-semibold text-neutral-600 truncate text-clip">{description}</span>
            </div>
        </div>

        <div className="w-[20%]">
            <span>{dateAdded}</span>
        </div>

        <div className="w-[10%]">
            <span>{minutes}</span>
        </div>
    </div>
  )
}

export default TrackSongList
