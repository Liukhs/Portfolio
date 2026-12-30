import { cn } from '../../lib/utils'
import CardsCarousel from '../ui/CardsCarousel'

export default function ProjectCard({ project, className }) {
  return (
    <article
      className={cn(
        'flex h-full flex-col rounded-xl border border-neutral-200 w-full',
        className
      )}
    >
      <CardsCarousel classname="h-full">
        {project.images.map((src) =>(
          <div className='mx-auto w-full scroll-px-6 h-full bg-cover bg-center'
            style={{ backgroundImage: `url(${src})`}}
            >
            
          </div>
        ))}
      </CardsCarousel>
    </article>
  )
}