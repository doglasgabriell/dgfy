import { Link } from "react-router-dom";

const FooterSignup = () => {
  return (
    <footer className="flex bg-linear-to-l to-red-900 from-orange-600 h-18 w-full sticky items-center justify-around gap-3 px-4">
      <div className="flex flex-col items-start flex-1 min-w-0 sm:flex-none sm:w-1/2">
        <p className="text-zinc-200 font-bold text-sm sm:text-base">Pré visualização do dgfy</p>
        <p className="hidden sm:block text-sm lg:text-base text-zinc-200/98">
          Inscreva-se gratuitamente para ter acesso ao dgfy completo, sem
          pagamentos! Totalmente gratuito
        </p>
      </div>

      <div className="shrink-0 sm:w-1/2  flex justify-end">
        <Link to="/register">
          <button className="bg-zinc-100 p-2 px-4 sm:px-8 text-sm sm:text-base rounded-full font-bold hover:bg-zinc-300 hover:scale-105 transition-all cursor-pointer">
            Inscreva-se grátis
          </button>
        </Link>
      </div>
    </footer>
  );
};

export default FooterSignup;
