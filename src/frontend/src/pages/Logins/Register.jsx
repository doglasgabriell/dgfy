// Auxilio do alef e enzo ajudou a contruir o design

import { BsSpotify } from "react-icons/bs";
import { Eye } from "lucide-react";
import { EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import UraharaBankai from "../../assets/gif/urahara.gif";
import ToastSucess from "../../components/Toasts/ToastSucess";
import ToastError from "../../components/Toasts/ToastError";
import { ToastContainer } from "react-toastify";
import api from "../../services/api";

const Register = () => {
  const [viewPassword, setViewPassword] = useState(false);
  const turnViewPass = () => {
    setViewPassword(!viewPassword);
  };

  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/register", { name, email, password });
      ToastSucess("You're registred");
      setTimeout(() => navigate("/login"), 1200);
    } catch (error) {
      if (!error.response) {
        ToastError("Servidor offline. Tente novamente mais tarde.");
      } else if (error.response.status === 422) {
        const firstError = Object.values(error.response.data.errors ?? {})[0]?.[0];
        ToastError(firstError ?? "Dados inválidos");
      } else {
        ToastError("Não foi possível concluir o cadastro. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div
        className="bg-black w-full h-full absolute inset-0 bg-cover"
        style={{ backgroundImage: `url(${UraharaBankai})` }}
      ></div>
      <div className="w-dvw h-dvh overflow-y-auto flex flex-col justify-start lg:justify-center items-center text-amber-50 z-10 backdrop-blur-md bg-black/50">
        <div className="flex flex-1 shrink-0 flex-col justify-center gap-6 sm:gap-10 py-6 lg:py-0">
          <div className="flex flex-col items-center justify-center gap-5">
            <div className="relative scale-75 sm:scale-100">
              <BsSpotify
                className="bg-black shadow-xl z-2 rounded-full"
                color="red"
                size={120}
              />
              <BsSpotify
                className="absolute inset-0 blur-xl z-[-1] bg-black/50 shadow-xl rounded-full"
                color="red"
                size={120}
              />
            </div>
            <h1 className="text-4xl sm:text-6xl text-center font-bold animate-pulse">Sign up</h1>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-[90vw] max-w-2xl">
            <label className="font-bold" htmlFor="name-input">
              Name
            </label>
            <input
              id="name-input"
              className="border border-white outline-none focus-visible:border-2 py-3 px-2 mb-2 invalid:border-red-600 rounded-full bg-black/50"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label className="font-bold" htmlFor="email-input">
              Email
            </label>
            <input
              id="email-input"
              className="border border-white outline-none focus-visible:border-2 py-3 px-2 mb-2 invalid:border-red-600 rounded-full bg-black/50"
              type="email"
              placeholder="example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="flex flex-col gap-3 relative">
              <label className="font-bold" htmlFor="password-input">
                Password
              </label>
              <input
                id="password-input"
                className="border border-white outline-none focus-visible:border-2 py-3 px-2 mb-2 invalid:border-red-600 bg-black/50 rounded-full"
                type={viewPassword ? "text" : "password"}
                placeholder="Min length 8 character"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                onClick={turnViewPass}
                className="absolute right-3 bottom-5"
                type="button"
              >
                {viewPassword ? (
                  <Eye color="#e01b24" strokeWidth={1.5} />
                ) : (
                  <EyeOff color="#e01b24" strokeWidth={1.5} />
                )}
              </button>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="font-bold cursor-pointer bg-red-600 py-3 rounded-full text-xl sm:text-2xl shadow-xl/30 hover:bg-red-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Sign up"}
            </button>
            <ToastContainer />
          </form>
          <div className="flex flex-col gap-4 justify-center items-center">
            <span className="text-zinc-400/60 font-bold">Have an account?</span>
            <Link to="/login">
              <button className="font-bold text-white cursor-pointer hover:text-zinc-400 transition-colors">
                Sign in
              </button>
            </Link>
          </div>
        </div>

        <footer className="flex flex-col justify-center items-center pb-6 px-4 text-center text-xs sm:text-base text-zinc-400">
          <p>This webiste was created by Dôglas for Academic purposes</p>
          <p>&copy; All rights reserved to dgfy</p>
        </footer>
      </div>
    </>
  );
};

export default Register;
