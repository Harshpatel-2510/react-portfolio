import React,{ useState }  from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);

    alert("Message Sent Successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };
  return (
    <section id="contact" className="max-w-4xl mx-auto px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          name="name"
          placeholder="Enter your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3"
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Enter your Message"
          value={formData.message}
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-3"
        ></textarea>

        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
