import React from "react"
import { FaRegCheckCircle } from "react-icons/fa"
import { PiWhatsappLogo } from "react-icons/pi"

const CallSection: React.FC = () => {
  return (
    <section
      className="flex w-full flex-col items-center bg-teal-600 p-5 text-center sm:rounded-tl-[15%] md:p-10 lg:rounded-tl-[30%] lg:rounded-br-[30%]"
      id="info"
    >
      <h1 className="font-title mt-10 text-4xl text-white md:text-5xl lg:text-7xl">
        Quando buscar um profissional de psicologia?
      </h1>

      <p className="px-5 py-5 text-base text-white md:px-20 md:text-lg lg:px-80 lg:text-xl">
        Qualquer pessoa pode se beneficiar da psicoterapia, pois a mesma tem
        impacto positivo na qualidade de vida, melhorando as reações
        interpessoais e a consciência de si.
        <br />
        <br />
        Aqui estão algumas perguntas para ajudar a identificar o momento de
        procurar psicoterapia:
      </p>

      <div className="grid w-full grid-cols-1 gap-5 px-5 py-5 sm:grid-cols-2 md:w-[80%] md:px-10">
        <div className="flex cursor-pointer flex-col items-center gap-2 rounded-xl bg-teal-500 px-3 py-8 text-slate-200 shadow-md transition-all duration-300 ease-in-out lg:hover:bg-teal-400">
          <span className="text-sm md:text-base lg:text-lg">
            Sinto que pessoas ao meu redor não me entendem?
          </span>
          <i className="mr-4 text-white">
            <FaRegCheckCircle className="h-8 w-8 sm:h-6 sm:w-6 md:h-5 md:w-5" />
          </i>
        </div>
        <div className="gap-2cursor-pointer flex flex-col items-center rounded-xl bg-teal-500 px-3 py-8 text-slate-200 shadow-md transition-all duration-300 ease-in-out lg:hover:bg-teal-400">
          <span className="text-sm md:text-base lg:text-lg">
            Sentimentos de tristeza, angústia e inferioridade?
          </span>
          <i className="mr-4 text-white">
            <FaRegCheckCircle className="h-8 w-8 sm:h-6 sm:w-6 md:h-5 md:w-5" />
          </i>
        </div>
        <div className="c gap-2ursor-pointer flex flex-col items-center rounded-xl bg-teal-500 px-3 py-8 text-slate-200 shadow-md transition-all duration-300 ease-in-out lg:hover:bg-teal-400">
          <span className="text-sm md:text-base lg:text-lg">
            Dificuldade em tomar decisões importantes?
          </span>
          <i className="mr-4 text-white">
            <FaRegCheckCircle className="h-8 w-8 sm:h-6 sm:w-6 md:h-5 md:w-5" />
          </i>
        </div>
        <div className="flex cursor-pointer flex-col items-center gap-2 rounded-xl bg-teal-500 px-3 py-8 text-slate-200 shadow-md transition-all duration-300 ease-in-out lg:hover:bg-teal-400">
          <span className="text-sm md:text-base lg:text-lg">
            Conflitos familiares ou profissionais frequentes?
          </span>
          <i className="mr-4 text-white">
            <FaRegCheckCircle className="h-8 w-8 sm:h-6 sm:w-6 md:h-5 md:w-5" />
          </i>
        </div>
        <div className="gap-2cursor-pointer flex flex-col items-center rounded-xl bg-teal-500 px-3 py-8 text-slate-200 shadow-md transition-all duration-300 ease-in-out lg:hover:bg-teal-400">
          <span className="text-sm md:text-base lg:text-lg">
            Sintoz que perdi o sentido ou motivação na vida?
          </span>
          <i className="mr-4 text-white">
            <FaRegCheckCircle className="h-8 w-8 sm:h-6 sm:w-6 md:h-5 md:w-5" />
          </i>
        </div>
        <div className="flex cursor-pointer flex-col items-center gap-3 rounded-xl bg-teal-500 px-3 py-6 text-slate-200 shadow-md transition-all duration-300 ease-in-out lg:hover:bg-teal-400">
          <span className="text-sm md:text-base lg:text-lg">
            Desejo me conhecer melhor e crescer pessoalmente?
          </span>
          <i className="mr-4 text-white">
            <FaRegCheckCircle className="h-8 w-8 sm:h-6 sm:w-6 md:h-5 md:w-5" />
          </i>
        </div>
      </div>

      <h3 className="font-title px-5 py-8 text-3xl text-white md:text-4xl lg:text-6xl">
        Se você respondeu a algumas dessas perguntas, você precisa de
        acompanhamento psicológico!
      </h3>
      <p className="py-3 text-base text-white md:text-2xl lg:text-3xl">
        Não se preocupe! Clique no botão abaixo e agende sua consulta!
      </p>
      <a
        href="https://wa.me/5531991595411?text=Ol%C3%A1!%20Tenho%20interesse%20em%20agendar%20uma%20consulta!"
        className="mt-3 flex items-center rounded border-2 border-white px-8 py-3 text-sm text-white shadow-sm shadow-white transition-all duration-300 ease-in-out hover:shadow-md hover:shadow-orange-100 md:text-lg lg:hover:bg-teal-400"
      >
        Realizar agendamento
        <i className="ml-2" aria-hidden="true">
          <PiWhatsappLogo className="sm:h-6 sm:w-6 md:h-5 md:w-5 lg:h-7 lg:w-7" />
        </i>
      </a>
    </section>
  )
}

export default CallSection
