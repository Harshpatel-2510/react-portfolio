import React from 'react'
import skills from "../data/skills"

const Skills = () => {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        My Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:bg-blue-600 hover:text-white transition duration-300 cursor-pointer"
          >
            <h3 className="text-xl font-semibold">
              {skill}
            </h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills