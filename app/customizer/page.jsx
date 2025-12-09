import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * CustomizerPage component.
 * Embeds the 3D boat customizer application via an iframe.
 * Includes a ToastContainer for notifications from the customizer.
 */
export default function page() {
  return (
    <section className="flex relative flex-col justify-start items-center mt-[100px] ">
      <iframe src="https://ribitboats-customiser.vercel.app/" className="w-full h-[88dvh]" />
      <ToastContainer
        position="top-center"
        autoClose={60000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        limit={2}
      ></ToastContainer>
    </section>
  );
}
