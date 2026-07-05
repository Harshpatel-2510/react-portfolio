import React from "react";

const About = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div>
          <h3 className="text-3xl font-semibold mb-4">
            Hi, I'm Harsh Patel 👋
          </h3>

          <p className="text-gray-600 leading-8">
            I am passionate about creating beautiful, responsive, and
            user-friendly websites using React and Tailwind CSS.
          </p>

          <p className="text-gray-600 leading-8 mt-5">
            I enjoy learning new technologies, solving coding problems, and
            building real-world projects that improve my skills.
          </p>
        </div>

        {/* Right Side */}
        <div className="bg-gray-100 rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold mb-5">Quick Info</h3>

          <ul className="space-y-4">
            <li>📍 Location : India</li>
            <li>🎓 Learning : React.js</li>
            <li>💻 Focus : Frontend Development</li>
            <li>🚀 Goal : Full Stack Developer</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
