import ProjectCard from '../components/projects/ProjectCard'
import { FaArrowRight } from 'react-icons/fa';
import { useState } from 'react';

const projectsData =[
  {nome: "Boardly", sottonome: "SaaS Dashboard", active: true},
  {nome: "Fuorisede", sottonome:"Web Application", active: false},
  {nome: "Level Up", sottonome:"Mobile Experience", active: false}
];
const projectsCards = [
  {
    color: "#9eeb34", 
    nome: "Boardly", 
    anno: "2025", 
    images: [
      'https://www.wandery.it/img/sample-image.jpg', 
      'https://www.wandery.it/img/sample-image.jpg', 
      'https://www.wandery.it/img/sample-image.jpg'
    ],
    description: "Un workspace essenziale per organizzare attività, scadenze e priorità senza perdere il filo.",
    stack: [
      'React',
      'TypeScript',
      '.NET'
    ],
    url: "github"
  },
  {
    color: "#34ebc0", 
    nome: "Fuorisede", 
    anno: "2025", 
    images: [
      'https://www.wandery.it/img/sample-image.jpg',
       'https://www.wandery.it/img/sample-image.jpg',
        'https://www.wandery.it/img/sample-image.jpg'
      ],
    description: "Un workspace essenziale per organizzare attività, scadenze e priorità senza perdere il filo.",
    stack: [
      'React',
      'TypeScript',
      '.NET'
    ],
    url: "github"
    },
  {
    color: "#e134eb",
    nome: "Level Up", 
    anno: "2025", 
    images: [
      'https://www.wandery.it/img/sample-image.jpg',
      'https://www.wandery.it/img/sample-image.jpg', 
      'https://www.wandery.it/img/sample-image.jpg'
    ],
    description: "Un workspace essenziale per organizzare attività, scadenze e priorità senza perdere il filo.",
    stack: [
      'React',
      'TypeScript',
      '.NET'
    ],
    url: "github"
  }
];

export default function Projects() {

  const [selected, setSelected] = useState(0);

  return (
    <section
      id="projects"
      className="flex min-h-svh items-center px-6 pt-20 pb-16 bg-white"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className='grid gap-10 md:grid-cols-2'>
          <div className='flex flex-col items-start'>
            <div className='flex items-center gap-3.5 text-[#66655f] text-[11px] font-medium tracking-[0.12em]'>
              <span>
                04
              </span>
              <span className='w-12 h-px bg-[#aaa9a3]'></span>
              <span>Progetti selezionati</span>
            </div>
            <h1 className='max-w-235 text-[clamp(50px,6.25vw,70px)] font-bold tracking-[-0.07em] leading-[0.92]'>
              Alcune cose che ho <span className='text-[#6d3df5]'>costruito.</span>
            </h1>
          </div>
          <div className='flex flex-col md:items-end md:justify-end'>
            <div className='flex flex-col items-start justify-start'>
              <p className='pb-2 text-[15px] leading-[1.75] max-w-97.5 m-0'>
                Una selezione di prodotti digitali progettati e sviluppati dall'idea al rilascio
              </p>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-[#aaa9a3] mt-10"></div>
        <div className='grid md:grid-cols-[1fr_3fr] gap-10'>
          <div className='flex md:flex-col'>
            {projectsData.map((project, index) =>(
              <div className='group w-full min-h-25 p-[0px_8px_0px_2px] grid grid-cols-[34px_1fr_32px] border-b border-b-[#aaa9a3]'
                onClick={() => setSelected(index)}>
                <span className={`text-[rgb(102,102,102)] align-start pt-7 text-[9px] group-hover:translate-x-2 transition duration-300 ease-in ${selected === index ? 'translate-x-2' : ''}`}>0{index}</span>
                <span className={`flex flex-col gap-1.75 h-full justify-center group-hover:translate-x-2 transition duration-300 ease-in ${selected === index ? 'translate-x-2' : ''}`}>
                  <b>{project.nome}</b>
                  <small>{project.sottonome}</small>
                </span>
                <span className={`w-8 h-8 border border-[rgb(170,170,170)] rounded-[50%] items-center justify-center flex mt-auto mb-auto group-hover:opacity-100
                  transition duration-300 ease-in 
                  ${selected === index ? 'opacity-100 bg-(--violet)' : 'opacity-0'}`}>
                  <FaArrowRight />
                </span>
              </div>
            ))}
          </div>
          <div className='grid mt-3'>
            {projectsCards.map((card, index) => (
              <div className={`[grid-area:1/1] w-full bg-white  flex flex-col p-4 border border-black rounded-4xl ${selected === index ? 'opacity-100 transition duration-800 ease-out' : 'opacity-0 translate-y-8 invisible pointer-events-none'}`}>
                <div className='flex justify-between min-h-29 p-[25px_29px] items-start'>
                  <div>
                    <span className='text-[9px] tracking-widest text-(--muted)'>PROGETTO / 0{index}</span>
                    <h2 className='tracking-tighter mt-1.5 text-[34px] leading-none text-black'>{card.nome}</h2>
                  </div>
                  <span className='text-(--muted) text-[9px] tracking-widest'>{card.anno}</span>
                </div>
                <div className='p-[0px_29px] min-h-88.5'>
                  <ProjectCard
                  key={index}
                  project={card} 
                  className= "" 
                />
                </div>
                <div className='grid grid-cols-[minmax(180px,1.4fr)_1fr_auto] items-center gap-5 p-[24px_29px_27px]'>
                  <p className='max-w-85 text-[#33332f] text-[13px] tracking-[1.5]'>{card.description}</p>
                  <div className='flex flex-wrap gap-1.5'>
                    {card.stack.map((s) => (
                      <span className='border border-[#cecec8] rounded-[999px] p-[6px_9px] bg-white text-[9px]'>{s}</span>
                    ))}
                  </div>
                  <a className='flex items-center gap-2.25 text-[#090909] text-[11px] font-bold whitespace-nowrap' href='#'>
                    Vedi il progetto <FaArrowRight />
                  </a>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  )
}