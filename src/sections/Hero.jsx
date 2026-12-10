import { LuGithub } from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(useGSAP);

const links = [
    {nome: "GitHub", href: "https://github.com/Liukhs", icon: LuGithub },
    {nome: "Linkedin", href: "https://www.linkedin.com/in/luca-soldi-142923206/", icon: FaLinkedinIn }
]

export default function Hero(){

    const container = useRef(null);

    const HandleClick = (event, target) =>{
        const smoother = ScrollSmoother.get();
        if(!smoother) return;

        event.preventDefault();
        smoother.scrollTo(target, true)
    }

    useGSAP(()=>{
        gsap.from('.hero-item', {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
        })
    }, {scope: container})

    return(
        <section
            id="hero"
            className="flex min-h-svh items-center px-6 pt-20 pb-16 bg-white"
            ref={container}>
                <div className="mx-auto w-full max-w-5xl">
                    <div className="grid gap-10 md:grid-cols-2">
                        <div className="flex flex-col items-start">
                            <div className="flex items-center gap-3.5 text-[#66655f] text-[11px] font-medium tracking-[0.12em]">
                                <span>
                                    01
                                </span>
                                <span className="w-12 h-px bg-[#aaa9a3]"></span>
                                <span>Introduzione</span>
                            </div>
                            <h1 className="max-w-235 text-[clamp(50px,6.25vw,70px)] font-bold tracking-[-0.07em] leading-[0.92]">
                                Sviluppo prodotti digitali <span className="text-[#6d3df5]">completi</span>.
                            </h1>
                        </div>
                        <div className="flex flex-col md:items-end md:justify-end">
                            <div className="flex flex-col items-start justify-start">
                                <p className="pb-2 text-[15px] leading-[1.75] max-w-97.5 m-0">
                                    Dal primo componente all'ultima API. Progetto e sviluppo esperienze digitali chiare, solide e pronte a crescere.
                                </p>
                                <span className="block mt-7.5 text-[#69686d] text-[10px] tracking-[0.08em] uppercase mr-auto">full-stack developer · Italia</span>
                            </div>
                        </div>

                    </div>
                    <div className="w-full h-px bg-[#aaa9a3] mt-10"></div>
                    <div className="grid gap-10 md:grid-cols-2 mt-5">
                        <div className="flex flex-col items-start">
                            <div className="flex flex-col justify-between min-h-60 p-[8px_0_12px]">
                                <p className="text-[clamp(29px,2.45vw,43px)] font-medium tracking-[-0.055em] leading-[1.08]">
                                    Un solo sviluppatore, <span className="text-[#69686d]">tutto il prodotto.</span>
                                </p>
                                <div className="flex items-center gap-2.25 text-[10px] tracking-[0.065em] uppercase">
                                    <span className="w-1.75 h-1.75 rounded-[50%] bg-[#23b26d] shadow-[0_0_0_4px_rgb(35_178_109_/10%)]"></span>
                                    disponibile per nuove opportunità
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col md:items-end justify-start mt-2 sm:items-center">
                                <aside className="relative grid grid-rows-[auto_1fr_auto]
                            min-h-67.5 overflow-hidden 
                            border border-[#c7c6c2] rounded-[18px]
                          bg-[#efefed]">
                                <div className="flex justify-between 
                                p-[17px_20px_14px] border-b border-b-(--line) 
                                text-(--muted) text-[9px] tracking-[0.08em] uppercase">
                                    <span>Profilo / 2026</span>
                                    <span>LT-01</span>
                                </div>
                                <div className="absolute top-13 right-0 w-23.75 h-23.75 text-white bg-(--violet)">
                                    <span>FS</span>
                                    <i className="absolute right-3.75 bottom-4.25 w-7 h-7 border-r border-r-white border-b border-b-white"/>
                                </div>
                                <div className="flex flex-col justify-between gap-7 p-[28px_110px_20px_20px]">
                                    <div>
                                        <span className="block mb-2.5 text-(--muted) text-[9px] tracking-[0.08em] uppercase">specializzazione</span>
                                        <strong className="text-[clamp(16px,1.35vw,21px)] font-medium tracking-[-0.04em] leading-[1.2]">
                                            Frontend, backend <br />
                                            e tutto ciò che li unisce.
                                        </strong>
                                    </div>
                                    <div className="flex flex-wrap gap-1.25">
                                        <span className="stack-list-item">React</span>
                                        <span className="stack-list-item">Typescript</span>
                                        <span className="stack-list-item">.NET</span>
                                        <span className="stack-list-item">Node.js</span>
                                    </div>
                                </div>
                                <a href="" className="flex items-center justify-between 
                                p-[15px_20px] border-t border-t-(--line)
                                text-[11px] font-semibold
                                transition-colors duration-180 ease-in w-full
                                hover:bg-black hover:text-[white]" download>
                                    <span>Scarica il CV</span>
                                    <FaDownload />
                                </a>

                            </aside>
                        </div>
                    </div>
                    <div className="items-end flex justify-between mt-[clamp(30px,4vh,52px)] w-full" id="contatti">
                            <div className="flex items-center gap-5.5 text-[11px]">
                                <span className="mr-2 text-(--muted) text-[9px] tracking-[0.08em] uppercase">Seguimi</span>
                                {links.map((link) =>(
                                    <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-black">{link.nome} <ArrowUpRight height={18}/></a>
                                ))}
                            </div>
                            <a href="#projects" className="flex items-center gap-3.5 text-[10px] tracking-[0.08em] uppercase"
                            onClick={(event) => HandleClick(event, '#projects')}>
                                <span>Scopri i progetti</span>
                                <i className="relative block w-9 h-9 border border-(--line) rounded-[50%]
                                before:absolute before:content-[''] before:top-2.5 before:left-4.25 before:w-px before:h-3.25 before:bg-(--ink)
                                after:absolute after:content-[''] after:top-4 after:left-3.5 after:w-1.75 after:h-1.75 after:border-r after:border-r-(--ink) after:border-b after:border-b-(--ink) after:rotate-45"/>
                            </a>
                        </div>
                    
                </div>
        </section>
    )
}