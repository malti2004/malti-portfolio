function Portfolio() {
      const projects = [
  {
    title: "Bachat Buddy – Group Savings Management App",
    desc: "Developed a mobile application to manage group savings and expenses with secure backend APIs and Firebase push notifications.",
    tech: "Java (Android) • Node.js • MongoDB • Firebase",
  },

  {
    title: "Student Performance Prediction",
    desc: "Performed data preprocessing, prediction modeling, accuracy evaluation, and data visualization for student performance analysis.",
    tech: "Python • Machine Learning • Data Visualization",
  },

  {
    title: "Customer Shopping Data Analysis Dashboard",
    desc: "Performed customer purchase analysis using SQL queries and created Power BI dashboards for revenue and customer insights.",
    tech: "SQL • Power BI • Analytics",
  },

  {
    title: "Sales & Revenue Analytics Dashboard",
    desc: "Analyzed monthly sales trends, customer segmentation, and built dashboards for category-wise revenue insights.",
    tech: "Power BI • Excel • Data Analytics",
  },
];

  const skillCategories = [
  {
    title: "Programming",
    skills: ["Java", "Python", "SQL"],
  },
  {
    title: "App Development",
    skills: [
      "Node.js",
      "MongoDB",
      "Firebase",
      "Android Development",
    ],
  },
  {
    title: "Data Analytics",
    skills: [
      "Excel",
      "Power BI",
      "Data Visualization",
      "Dashboard Creation",
      "Data Cleaning",
    ],
  },
  {
    title: "Other Skills",
    skills: [
      "Git & GitHub",
      "Problem Solving",
      "Communication",
      "Content Creation",
    ],
  },
];


  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/90 backdrop-blur z-50">
        <h1 className="text-2xl font-bold tracking-wide">Malti Portfolio</h1>

        <div className="hidden md:flex gap-6 text-gray-300">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-8 md:px-20 py-24 text-center">
        <p className="text-blue-400 uppercase tracking-[4px] mb-4">
          Welcome To My Portfolio
        </p>

        <div className="flex justify-center mb-8">
          <img
            src="/profile.jpg"
            alt="Malti Kaiwade"
            className="w-48 h-48 rounded-full border-4 border-blue-500 shadow-2xl object-cover object-top"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Hi, I'm <span className="text-blue-500">Malti Kaiwade</span>
        </h1>

        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg leading-8">
          Final Year Computer Science and Engineering student In MIT

          
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <a
            href="/ressume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl text-lg font-semibold transition shadow-lg inline-block"
          >
          View Resume
        </a>

        
        <a
          href="/certificates/certificate.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-2xl text-lg font-semibold transition shadow-lg inline-block"
        >
        View Certificate
        </a>

          <a
            href="#contact"
            className="border border-gray-700 hover:border-blue-500 px-6 py-3 rounded-2xl text-lg font-semibold transition"
          >
          Contact Me
        </a>




        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-16">
        <div className="bg-gray-900 rounded-3xl p-10 shadow-2xl border border-gray-800">
          <h2 className="text-4xl font-bold mb-6 text-blue-400">About Me</h2>

          <p className="text-gray-300 text-lg leading-8">
              I am a Final Year Computer Science and Engineering student at
              Maharashtra Institute of Technology, Aurangabad, with a strong
              interest in Data Analytics and data-driven technologies. I enjoy
              working with data visualization, dashboard creation, SQL, and
              business analytics to generate meaningful insights. I am also
              passionate about app development, AI-powered solutions, and
              continuously learning modern technologies to solve real-world
              problems.

          </p>
        </div>
      </section>


      

  {/* Skills */}
<section id="skills" className="px-8 md:px-20 py-16">
  <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">
    Skills
  </h2>

  <div className="grid md:grid-cols-2 gap-8">
    {skillCategories.map((category, index) => (
      <div
        key={index}
        className="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl hover:border-blue-500 transition"
      >
        <h3 className="text-2xl font-bold text-blue-300 mb-6">
          {category.title}
        </h3>

        <div className="flex flex-wrap gap-4">
          {category.skills.map((skill, i) => (
            <span
              key={i}
              className="bg-black border border-gray-700 px-4 py-2 rounded-xl text-gray-300 hover:border-blue-500 hover:text-white transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>






      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

              <p className="text-gray-400 leading-7 mb-5">
                {project.desc}
              </p>

              <p className="text-blue-400 text-sm font-semibold">
                {project.tech}

                
              </p>

              
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="px-8 md:px-20 py-16">
        <div className="bg-gray-900 rounded-3xl p-10 border border-gray-800 shadow-2xl">
          <h2 className="text-4xl font-bold mb-6 text-blue-400">
            Internship Experience
          </h2>

          <div>
            <h3 className="text-2xl font-semibold mb-3">
              Data Analytics Internship
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Worked on data cleaning, SQL queries, dashboard development,
              and data visualization using Power BI and Python. Analyzed
              business data to generate meaningful insights and interactive
              reports for better decision-making.

            </p>
          </div>
        </div>
      </section>


      {/* Education */}
<section className="px-8 md:px-20 py-16">
  <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">
    Education
  </h2>

  <div className="bg-gray-900 rounded-3xl p-10 border border-gray-800 shadow-2xl">
    <h3 className="text-2xl font-semibold mb-3">
      Bachelor of Technology (B.Tech) in Computer Science & Engineering
    </h3>

    <p className="text-gray-300 text-lg mb-2">
      Maharashtra Institute of Technology, Aurangabad
    </p>

    <p className="text-gray-400 mb-2">
      Dr. Babasaheb Ambedkar Marathwada University
    </p>

    <p className="text-gray-400 mb-2">
      2023 - 2026
    </p>

    <p className="text-gray-400">
      Relevant Areas: Data Analytics, Database Management,App Development
    </p>

    <p className="text-gray-400 mb-2">
      CGPA: 7.50
    </p>
  </div>
</section>






      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-16 pb-24">
        <h2 className="text-4xl font-bold text-center mb-12 text-blue-400">
          Contact Me
        </h2>

        <div className="max-w-3xl mx-auto bg-gray-900 border border-gray-800 rounded-3xl p-10 text-center shadow-2xl">
          <a
            href="mailto:maltikaiwade@gmail.com"
            className="block text-lg text-gray-300 mb-4 hover:text-white hover:underline transition"
          >
        📧 Email: maltikaiwade@gmail.com
</a>

          <a
            href="https://www.linkedin.com/in/malti-kaiwade-092987293/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-lg text-blue-400 mb-4 hover:underline"
          >
            LinkedIn: malti-kaiwade-092987293
          </a>


          <a
            href="https://github.com/malti2004"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-lg text-gray-300 mb-4 hover:underline"
          >
            GitHub: MaltiKaiwade-github-id
</a>



          <a
            href="http://www.youtube.com/@MaltiKaiwade"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-lg text-gray-300 mb-4 hover:text-white hover:underline transition"          >
            YouTube: @MaltiKaiwade
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-gray-500">
        <p>© 2026 Malti Kaiwade. All rights reserved.</p>

        <p className="mt-2 text-sm">
        Built with React & Tailwind CSS
        </p>
        
      </footer>
    </div>
  );
}
export default Portfolio;
