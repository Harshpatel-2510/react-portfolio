import React from 'react'
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-20">
      <div className="max-w-7xl mx-auto px-8 text-center">

        <h2 className="text-3xl font-bold">
          Harsh Patel
        </h2>

        <p className="text-gray-400 mt-3">
          Frontend React Developer
        </p>

        <div className="flex justify-center gap-8 mt-6 text-3xl">

          <a
            href="https://github.com/Harshpatel-2510"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-500 transition"
          >
            <FaInstagram />
          </a>

        </div>

        <hr className="my-8 border-gray-700" />

        <p className="text-gray-500">
          © 2026 Harsh Patel. All Rights Reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer