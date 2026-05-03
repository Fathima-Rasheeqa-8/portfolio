import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function Projects() {

  const projects = [
  {
    title:"Digital Healthcare System",

    desc:"MERN stack healthcare platform with JWT authentication, appointment booking and role-based dashboards.",

    live:"https://z-pollo-frontend.vercel.app/"
  },

  {
    title:"Charity Donation System",

    desc:"Full-stack charity management system with admin dashboard and donation tracking.",

    live:"#"
  }
];

  return (
    <section id="projects" className="section">

      <h2>Projects</h2>

      <Swiper
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          768:{
            slidesPerView:2
          }
        }}
      >

        {projects.map((project,index)=>(

          <SwiperSlide key={index}>

            <div className="project-card">

              <div className="project-top">
                <span>Featured Project</span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <a
  href={project.live}
  target="_blank"
  rel="noreferrer"
  className="project-btn"
>
  Live Preview
</a>

            </div>

          </SwiperSlide>

        ))}

      </Swiper>

    </section>
  );
}

export default Projects;