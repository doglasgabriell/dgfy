const Artists = ({ name, cover, type, cardSign }) => {
  return (
    <div className="shrink-0 hover:bg-zinc-900 rounded-lg transition-colors p-3 cursor-pointer" onClick={cardSign}>
      <div className="flex flex-col items-center w-32 sm:w-36 lg:w-42 h-auto shrink-0">
        <img
          className="w-full mb-2 shadow-xl/20 rounded-full"
          src={cover}
          alt={`Artista ${name}`}
        />
        <div className="w-full flex flex-col text-white items-start">
          <p className="font-bold text-sm sm:text-base">{name}</p>
          <span className="mb-4 lg:mb-10 opacity-70 text-sm">{type}</span>
        </div>
      </div>
    </div>
  );
};

export default Artists;
