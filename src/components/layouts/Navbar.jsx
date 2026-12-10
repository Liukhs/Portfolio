import { useEffect, useState } from 'react'
import { NavBarButton } from '../ui/Button'
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ArrowUpRight } from 'lucide-react'; 


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(()=>{
    const smoother = ScrollSmoother.get();
    smoother?.paused(isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : ''

    return () =>{
      smoother?.paused(false);
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const navLinks = [
    { name: 'About', href: '#about', number: '01' },
    { name: 'Progetti', href: '#projects', number: '02' },
    { name: 'Contatti', href: '#contact', number: '03' },
  ]

  const HandleClick = (event, target) =>{
    const smoother = ScrollSmoother.get();
    if(!smoother) return;

    event.preventDefault();
    smoother.scrollTo(target, true);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-20 grid md:grid-cols-[1fr_auto_1fr] items-center h-19 p-[0_clamp(24px,4.2vw,72px)] bg-white border-b border-b-black grid-cols-2" data-lag="0">
      <div>  
        
        {/* LOGO / NOME */}
        <a href="#" className="w-fit text-[17px] font-bold tracking-[-0.06em]">
          LIUCH 
        </a>
      </div>
        {/* LINK DESKTOP */}
        <nav className="hidden md:flex items-center gap-6.75 text-[12px] font-medium">
          <span className='text-(--muted) text-[10px] tracking-[0.12em]'>00</span>
          <span className='w-9.5 h-px -ml-4 bg-(--line)' />
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-black transition relative 
              after:absolute after:right-0 after:-bottom-1.75 after:left-0 after:h-px after:bg-(--current-color) after:scale-x-0 after:origin-right after:transition-transform after:duration-180 after:ease-[ease]
              hover:after:origin-left hover:after:scale-x-100 focus-visible:after:origin-left focus-visible:after:scale-x-100 motion-reduce:after:transition-none"
              onClick={(event) => HandleClick(event, link.href)}
            >
              {link.name}
            </a>
          ))}
        </nav>
          
        <div className="hidden md:flex items-center gap-8 flex-1 justify-end">
          
          <NavBarButton reference={"#contact"} contenuto={"Scrivimi"} />
        </div>
        {/* BOTTONE HAMBURGER MOBILE */}
        <div className='md:hidden flex justify-end items-center'>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-950 hover:text-(--violet) p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      

      {/* MENU DROPDOWN MOBILE */}
      {isOpen && (
        <div className={`md:hidden bg-(--violet) border-b p-[38px_24px_28px] flex flex-col gap-4 transition-opacity duration-300 ease-in fixed z-999 top-19 left-0 right-0 bottom-0 overflow-y-auto
        ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <span className='pb-4.5 border-b border-b-[rgb(255,255,255/45%)] text-[10px] tracking-widest uppercase text-white'>navigazione</span>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="grid grid-cols-[35px_1fr_auto] items-center p-[20px_0] border-b border-b-[rgb(255,255,255/45%)] text-[clamp(32px,10vw,50px)] font-medium tracking-[-0.055em] text-white"
            >
              <span className='self-start pt-1.5 text-[9px] tracking-widest'>{link.number}</span>
              {link.name}
              <ArrowUpRight className='w-6.25 h-6.25'/>
            </a>
          ))}
          <div className='flex justify-between mt-auto text-[9px] tracking-[0.08em] uppercase text-white'>
            <span>Full-stack developer</span>
            <span>Italia · 2026</span>
          </div>
        </div>
      )}
    </header>
  )
}