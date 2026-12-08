import { useRef } from "react";
import MediaCard from "../Card/MediaCard";
import { IoIosArrowDropleftCircle, IoIosArrowDroprightCircle } from "react-icons/io";
import { CardSkeleton, SkeletonList } from "../../skeletons/Skeleton";

// items: [{ id, pic_url, name, description, onClick }]
const MediaSection = ({ title, items = [], loading = false, emptyMessage = "Nada por aqui ainda.", onShowMore }) => {
  const scroll = useRef(null);
  const scrollBy = (left) => scroll.current?.scrollBy({ left, behavior: "smooth" });

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="w-full flex justify-between gap-3">
        <button
          type="button"
          onClick={onShowMore}
          className="font-bold text-white text-xl sm:text-2xl text-left hover:underline underline-offset-4 transition-all cursor-pointer"
        >
          {title}
        </button>
        {onShowMore && (
          <button
            type="button"
            onClick={onShowMore}
            className="shrink-0 text-sm sm:text-base font-bold text-white/60 hover:underline underline-offset-4 transition-all cursor-pointer"
          >
            Mostrar tudo
          </button>
        )}
      </div>

      <div className="relative flex items-center group/scroll">
        <button
          onClick={() => scrollBy(-250)}
          className="hidden lg:block scale-0 cursor-pointer hover:scale-105 hover:text-zinc-500 absolute text-zinc-300 z-1 group-hover/scroll:scale-100 transition-all duration-300"
        >
          <IoIosArrowDropleftCircle size={50} />
        </button>
        <button
          onClick={() => scrollBy(250)}
          className="hidden lg:block absolute text-zinc-300 cursor-pointer hover:scale-105 hover:text-zinc-500 z-1 right-0 scale-0 group-hover/scroll:scale-100 transition-all duration-300"
        >
          <IoIosArrowDroprightCircle size={50} />
        </button>
        <div ref={scroll} className="relative h-full w-full -ml-3 flex overflow-x-auto lg:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {loading && (
            <SkeletonList count={7}>
              <CardSkeleton />
            </SkeletonList>
          )}

          {!loading && items.length === 0 && <p className="text-white/50 px-3 py-6">{emptyMessage}</p>}

          {!loading &&
            items.map((p) => (
              <MediaCard key={p.id} image={p.pic_url} title={p.name} subtitle={p.description} onClick={p.onClick} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default MediaSection;
