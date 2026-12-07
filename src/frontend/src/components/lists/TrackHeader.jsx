const TrackHeader = ({ thirdLabel = "Adicionada em" }) => (
  <div className="w-full flex px-2 pb-2 text-neutral-500 font-bold border-b border-white/10">
    <span className="w-[5%]">#</span>
    <span className="w-[50%]">Título</span>
    <span className="w-[25%]">{thirdLabel}</span>
    <span className="w-[10%]">Duração</span>
    <span className="w-[10%]" />
  </div>
);

export default TrackHeader;
