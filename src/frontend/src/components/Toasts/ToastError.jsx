import { toast, Bounce } from "react-toastify";

const ToastError = (texto) => {
  return toast.error(texto, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    theme: "light",
    transition: Bounce,
  });
};

export default ToastError;
