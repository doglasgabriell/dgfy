const TrackHeader = ({ thirdLabel = "Adicionada em" }) => (
  <div className="w-full flex px-2 pb-2 text-neutral-500 font-bold border-b border-white/10">
    <span className="w-8 shrink-0 md:w-[5%]">#</span>
    <span className="flex-1 md:flex-none md:w-[50%]">Título</span>
    <span className="hidden md:block md:w-[25%]">{thirdLabel}</span>
    <span className="hidden md:block md:w-[10%]">Duração</span>
    <span className="hidden md:block md:w-[10%]" />
  </div>
);

export default TrackHeader;
