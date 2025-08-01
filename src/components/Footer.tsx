import React from "react"
import brasao from "/src/assets/image 10.svg"

const Footer: React.FC = () => {
  return (
    <>
      <footer className="h-full w-full bg-teal-700 shadow">
        <div className="mx-auto w-full max-w-screen-xl p-4 md:py-8">
          <div className="sm:flex sm:items-center sm:justify-between">
            <a
              href=""
              className="flex h-full items-center space-x-3 rtl:space-x-reverse"
            >
              <img src={brasao} className="h-[90px]" alt=" Logo" />
              <span className="font-title self-center text-4xl whitespace-nowrap dark:text-white">
                Psicológa Luciana
              </span>
            </a>
          </div>
          <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8 dark:border-gray-700" />
          <span className="block text-xl text-white sm:text-center">
            © 2025
            <a href="#home" className="hover:underline">
              Psicológa Luciana™
            </a>
            . All Rights Reserved.
          </span>
        </div>
      </footer>
    </>
  )
}

export default Footer
