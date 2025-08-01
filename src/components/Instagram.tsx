import React from "react"
import instagram from "../assets/image 14.svg"

const Instagram: React.FC = () => {
  return (
    <>
      <section
        className="flex w-full flex-col items-center justify-center px-8 py-16 md:flex-row"
        id="instagram"
      >
        <div className="hidden-on-small relative flex w-full justify-center md:w-1/2">
          <img
            src={instagram}
            alt="Mockup do celular"
            className="max-w-full rounded-lg sm:w-4/5 md:w-4/5 lg:h-60 lg:w-4/5"
          />
        </div>

        <div className="w-full text-center sm:mt-0 md:mt-0 md:w-1/2 md:text-left lg:mt-10">
          <h2 className="text-3xl font-bold text-gray-800 md:text-4xl">
            Me encontre nas <span className="text-teal-600">Redes Sociais</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Você pode me encontrar também nas redes sociais, pelo perfil do
            Instagram
            <span className="font-semibold">&nbsp;@lucianadiaraujo.psi</span> e
            conferir mais sobre o meu trabalho.
          </p>
          <a
            href="https://www.instagram.com/lucianadiaraujo?igsh=ZDgxdTV3azFlZmJp"
            target="_blank"
            className="mt-6 inline-block rounded-lg bg-gradient-to-r from-orange-400 to-purple-600 px-8 py-3 text-lg font-medium text-white shadow-md transition duration-300 hover:shadow-lg"
          >
            Instagram →
          </a>
        </div>
      </section>
    </>
  )
}

export default Instagram
