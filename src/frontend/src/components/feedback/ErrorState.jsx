
const ErrorState = ({ message = "Não foi possível carregar 😕", onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-white/70">
    <p className="text-lg font-bold">{message}</p>
    <p className="text-sm">Verifique sua conexão com a internet.</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="bg-[#964F4C] text-[#fff] font-bold px-5 py-2 rounded-full hover:brightness-110 transition cursor-pointer"
      >
        Tentar novamente
      </button>
    )}
  </div>
);

export default ErrorState;
