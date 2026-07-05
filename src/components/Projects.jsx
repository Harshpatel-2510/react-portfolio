import React from "react";
import projects from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold">{project.title}</h3>

              <p className="text-gray-600 mt-3">{project.description}</p>

              <div className="flex gap-4 mt-6">
                <a
                  href={project.github}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-600 hover:text-white"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
