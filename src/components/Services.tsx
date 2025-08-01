import React from "react"
import CardInfantil from "../assets/image 12.svg"
import CardAdultos from "../assets/image 11.svg"
import { PiWhatsappLogo } from "react-icons/pi"

const Services: React.FC = () => {
  return (
    <>
      <section
        className="flex h-full w-full flex-col items-center bg-white py-16 sm:rounded-tl-[15%] sm:rounded-br-[15%] md:rounded-tl-[15%] md:rounded-br-[15%] lg:rounded-tl-[35%] lg:rounded-br-[35%]"
        id="services"
      >
        <h1 className="font-title mb-12 text-center text-6xl text-teal-600 lg:text-7xl">
          Serviços Prestados
        </h1>
        <div className="my-20 flex h-full w-full flex-col items-center justify-center gap-20 lg:flex-row">
          <div className="flex w-[300px] flex-col overflow-hidden rounded-lg bg-white shadow-2xl shadow-teal-400 transition-transform duration-300 hover:scale-105">
            <div className="relative">
              <img
                src={CardInfantil}
                alt="Terapia para adultos"
                className="h-[200px] w-full object-cover"
              />
              <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-black to-transparent opacity-50"></div>
              <h3 className="font-title absolute bottom-4 left-4 text-2xl font-bold text-white shadow-lg">
                Terapia para Adultos
              </h3>
            </div>
            <div className="rounded-b-lg bg-red-200 p-6">
              <h2 className="mb-4 text-2xl font-semibold text-red-700">
                Adultos
              </h2>
              <ul className="text-lg leading-relaxed text-red-700">
                <li>✔ Psicoterapia</li>
                <li>✔ Ansiedade</li>
                <li>✔ Depressão</li>
                <li>✔ Autoestima</li>
                <li>✔ Autoconhecimento</li>
                <li>✔ Desmotivação</li>
                <li>✔ Emagrecimento</li>
              </ul>
              <a
                href="#"
                className="my-5 flex items-center rounded border-2 border-white bg-red-200 px-5 py-2 text-lg text-white shadow-sm shadow-white transition-all duration-300 ease-in-out hover:shadow-md hover:shadow-orange-100 sm:hover:bg-none md:hover:bg-none lg:hover:bg-teal-400"
              >
                Realizar agendamento&nbsp;
                <i className="" aria-hidden="true">
                  <PiWhatsappLogo />
                </i>
              </a>
            </div>
          </div>

          <div className="flex w-[300px] flex-col overflow-hidden rounded-lg bg-white shadow-2xl shadow-teal-400 transition-transform duration-300 hover:scale-105">
            <div className="relative">
              <img
                src={CardAdultos}
                alt="Terapia Infantil"
                className="h-[200px] w-full object-cover"
              />
              <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-black to-transparent opacity-50"></div>
              <h3 className="font-title absolute bottom-4 left-4 text-2xl font-bold text-white shadow-lg">
                Terapia Infantil
              </h3>
            </div>
            <div className="rounded-b-lg bg-teal-200 p-6">
              <h2 className="mb-4 text-2xl font-semibold text-teal-700">
                Infantil
              </h2>
              <ul className="text-lg leading-relaxed text-teal-700">
                <li>✔ Psicoterapia</li>
                <li>✔ Terapia Aba</li>
                <li>✔ Avaliação Neuropsicológica</li>
                <li>✔ Oficinas</li>
              </ul>
              <a
                href="#"
                className="my-5 flex items-center rounded border-2 border-white bg-teal-500 px-5 py-2 text-lg text-white shadow-sm shadow-white transition-all duration-300 ease-in-out hover:shadow-md hover:shadow-orange-100 sm:hover:bg-none md:hover:bg-none lg:hover:bg-teal-400"
              >
                Realizar agendamento&nbsp;
                <i className="" aria-hidden="true">
                  <PiWhatsappLogo />
                </i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
