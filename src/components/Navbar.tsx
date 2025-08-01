import { useState } from "react"
import brasao from "../assets/image 10.svg"
import { PiWhatsappLogo } from "react-icons/pi"
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<string>("hidden")
  const HandleToggle = () => {
    if (isOpen === "hidden") {
      setIsOpen("flex")
    } else {
      setIsOpen("hidden")
    }
  }

  return (
    <>
      <nav className="h-full w-full bg-teal-600" id="navbar">
        <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between px-3">
          <a
            href="#"
            className="flex h-full items-center space-x-3 rtl:space-x-reverse"
          >
            <img src={brasao} className="h-[70px] md:h-[90px]" alt="Logo" />
            <span className="font-title self-center text-2xl whitespace-nowrap text-white md:text-4xl">
              Psicológa Luciana
            </span>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg p-2 text-white hover:bg-gray-700 md:hidden"
            aria-controls="navbar-default"
            aria-expanded="false"
            id="navbar-button"
            onClick={HandleToggle}
          >
            <span className="sr-only">Abrir menu principal</span>
            <svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
              aria-hidden="true"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>

          <div
            className={` ${isOpen} w-full md:block md:w-auto`}
            id="navbar-default"
          >
            <ul className="mt-4 flex flex-col items-start gap-3 p-3 md:mt-0 md:flex-row md:gap-8 md:p-0">
              <li>
                <a
                  href="#"
                  className="block rounded px-3 py-2 text-lg text-white transition-all duration-300 ease-in-out md:bg-transparent md:p-0 lg:hover:text-xl"
                  aria-current="page"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block rounded px-3 py-2 text-lg text-white transition-all duration-300 ease-in-out md:p-0 md:hover:bg-transparent lg:hover:text-xl"
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block rounded px-3 py-2 text-lg text-white transition-all duration-300 ease-in-out md:p-0 md:hover:bg-transparent lg:hover:text-xl"
                >
                  Especialidades
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5531991595411?text=Ol%C3%A1!%20Tenho%20interesse%20em%20agendar%20uma%20consulta!"
                  className="flex h-8 w-54 flex-row items-center justify-center rounded border-2 border-white text-center text-white shadow-sm shadow-white transition-all duration-300 hover:bg-gray-100 hover:text-teal-600"
                >
                  Realizar agendamento
                  <i className="mx-2" aria-hidden="true">
                    <PiWhatsappLogo className="h-8 w-6" />
                  </i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
