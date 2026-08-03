import Reveal from './Reveal'
import boat from '../assets/arthur-boat.jpg'
import nyc from '../assets/arthur-nyc.jpg'
import office from '../assets/arthur-office.jpg'

const items = [
  { src: office, alt: 'Arthur em atendimento, estudando uma simulação de consórcio', cap: 'No atendimento' },
  { src: nyc, alt: 'Arthur observando o horizonte, refletindo sobre planejamento de longo prazo', cap: 'Visão de longo prazo' },
  { src: boat, alt: 'Arthur em um momento de descanso, resultado de um planejamento bem feito', cap: 'O resultado do planejamento' },
]

export default function ImageBanner() {
  return (
    <div className="banner-strip">
      <div className="wrap" style={{ padding: 0 }}>
        <Reveal>
          <div className="banner-track">
            {items.map((it) => (
              <div className="banner-item" key={it.cap}>
                <img src={it.src} alt={it.alt} loading="lazy" />
                <span className="banner-cap">{it.cap}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
