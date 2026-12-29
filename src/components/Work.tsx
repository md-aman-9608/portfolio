import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    number: "01",
    title: "Restaurant Management Website",
    category: "Personal Project",
    tools: "HTML, CSS, Python, PostgreSQL",
    description:
      "Independently designed and developed a restaurant management website with login, registration, and dashboard modules.",
    link: "https://github.com/mdaman960822-netizen",
  },
  {
    number: "02",
    title: "Authentication & User Module",
    category: "Restaurant Management Website",
    tools: "Python, PostgreSQL",
    description:
      "Implemented backend logic in Python to handle user login and registration, using PostgreSQL to store and manage account data.",
    link: "https://github.com/mdaman960822-netizen",
  },
  {
    number: "03",
    title: "Dashboard & Navigation UI",
    category: "Restaurant Management Website",
    tools: "Semantic HTML, CSS, Python, PostgreSQL",
    description:
      "Built the user interface with semantic HTML and CSS for clean, consistent navigation across all dashboard pages.",
    link: "https://github.com/mdaman960822-netizen",
  },
];

const Work = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 901px)", () => {
      let translateX: number = 0;

      function setTranslateX() {
        const box = document.getElementsByClassName("work-box");
        if (!box.length) return;
        const rectLeft = document
          .querySelector(".work-container")!
          .getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
        let padding: number =
          parseInt(window.getComputedStyle(box[0]).padding) / 2;
        translateX = Math.max(
          0,
          rect.width * box.length - (rectLeft + parentWidth) + padding
        );
      }

      setTranslateX();

      let timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: `+=${translateX}`,
          scrub: true,
          pin: translateX > 0,
          id: "work",
        },
      });

      if (translateX > 0) {
        timeline.to(".work-flex", {
          x: -translateX,
          ease: "none",
        });
      }

      return () => {
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.number}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.number}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p style={{ marginTop: "8px" }}>{project.description}</p>
              </div>
              <WorkImage
                image="/images/placeholder.webp"
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
