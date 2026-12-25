import React, { useState, useEffect } from 'react';

const allOnlySkills = [{ name: "Java", percent: "90%" }];

const skillsData = {
  frontend: [
    { name: "React", percent: "90%" },
    { name: "Tailwind CSS", percent: "90%" },
    { name: "HTML5 & CSS3", percent: "90%" },
    { name: "JavaScript", percent: "85%" }
  ],
  backend: [
    { name: "Spring Boot", percent: "90%" },
    { name: "Spring MVC", percent: "85%" },
    { name: "Hibernate", percent: "85%" },
    { name: "SQL", percent: "90%" }
  ],
  tools: [
    { name: "Git / GitHub", percent: "80%" },
    { name: "VS Code", percent: "95%" },
    { name: "Maven", percent: "85%" },
    { name: "Postman", percent: "90%" },
    { name: "Eclipse / STS", percent: "90%" },
    { name: "Lombok", percent: "85%" }
  ]
};

function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(false);
    const timer = setTimeout(() => {
      setAnimate(true);

      const bars = document.querySelectorAll('.skill-progress');
      bars.forEach(bar => {
        const percent = bar.getAttribute('data-percent');
        bar.style.width = percent;
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [activeTab]);

  const activeSkills = activeTab === 'all'
    ? [...allOnlySkills, ...Object.values(skillsData).flat()]
    : skillsData[activeTab] || [];

  const tabOptions = ['all', ...Object.keys(skillsData)];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-transparent transition-colors duration-500 relative">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16 reveal-element">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl tracking-tight mb-4 transition-colors duration-500 text-primary">My Skills</h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6"></div>
          <p className="max-w-xl mx-auto text-base sm:text-lg transition-colors duration-500 font-medium text-secondary">
            Here are the core technical tools and technologies that I use to bring ideas to life.
          </p>
        </div>

        <div className="flex justify-center mb-12 reveal-element">
          <div className="flex flex-wrap justify-center p-1.5 rounded-2xl border backdrop-blur-md gap-1 transition-all duration-500 max-w-full bg-card border-line">
            {tabOptions.map((tab) => (
              <button
                key={tab}
                aria-pressed={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold font-poppins capitalize transition-all duration-300 cursor-pointer ${activeTab === tab
                    ? "action"
                    : "text-secondary hover:text-accent-hover"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[220px] items-center">
          {activeSkills.map((skill, index) => (
              <div
                key={skill.name}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-500 transform hover:-translate-y-1 panel ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-poppins font-semibold transition-colors duration-500 text-secondary">{skill.name}</span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full font-poppins transition-all duration-500 text-accent bg-page">{skill.percent}</span>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden transition-colors duration-500 bg-line">
                  <div
                    className="skill-progress bg-accent h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: '0%' }}
                    data-percent={skill.percent}
                  ></div>
                </div>
              </div>
            ))
          }
        </div>

      </div>
    </section>
  );
}

export default Skills;
