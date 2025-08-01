import React from "react"
import fotoProfile from "../assets/image 13.svg"
import { PiWhatsappLogo } from "react-icons/pi"
const Introduction: React.FC = () => {
  return (
    <section
      className="mt-[5rem] flex h-full w-full items-center justify-around"
      id="inicio"
    >
      <div className="mx-8 my-8 h-full sm:w-full sm:px-10 md:w-full md:px-10 lg:w-[40%] lg:px-0">
        <h1 className="font-title my-3 text-6xl text-teal-700">
          Priorize sua saúde mental e tenha uma vida mais leve
        </h1>
        <p className="text-lg">
          O meu trabalho consiste em ajudar você no processo de
          autoconhecimento.
        </p>
        <p className="text-lg">
          Quanto mais você olhar para dentro, mais você irá se abastecer de si
          mesmo.
        </p>
        <p className="my-2 text-lg">Cuide-se e se priorize!</p>
        <a
          href="https://wa.me/5531991595411?text=Ol%C3%A1!%20Tenho%20interesse%20em%20agendar%20uma%20consulta!"
          className="my-4 flex items-center justify-around rounded border-2 border-white bg-teal-500 px-5 py-2 text-center text-white shadow-lg shadow-zinc-300 transition-all duration-300 ease-in-out sm:w-[40%] sm:text-base md:w-[40%] md:text-base lg:w-[40%] lg:text-lg lg:hover:bg-teal-100 lg:hover:text-teal-600"
        >
          Realizar agendamento
          <PiWhatsappLogo className="h-10 w-10 sm:h-8 sm:w-8 md:h-12 md:w-12" />
        </a>
      </div>
      <div className="hidden-on-small border-to-radius relative mt-24 h-[20rem] w-[20rem] items-center justify-center bg-emerald-600 before:absolute before:top-0 before:left-0 before:z-0 before:h-full before:w-full before:content-[''] sm:hidden md:hidden lg:flex">
        <img
          src={`${fotoProfile}`}
          alt="imagem1"
          className="z-10 h-[26rem] -translate-x-1 -translate-y-24"
        />
      </div>
    </section>
  )
}

export default Introduction
