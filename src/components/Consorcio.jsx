import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import imgImoveis from '../assets/solution-imoveis.png'
import imgVeiculos from '../assets/solution-veiculos.png'
import imgMaquinas from '../assets/solution-maquinas.png'
import imgInvestimentos from '../assets/solution-investimentos.png'
import imgEmpresas from '../assets/solution-empresas.png'

const solutions = [
  {
    img: imgImoveis,
    name: 'Imóveis',
    text: 'Casa própria, apartamento ou terreno — construa a carta de crédito ideal para o imóvel que você quer conquistar, sem juros de financiamento.',
  },
  {
    img: imgVeiculos,
    name: 'Veículos',
    text: 'Carro novo, usado ou moto: uma forma planejada de trocar de veículo sem comprometer o orçamento com parcelas de financiamento tradicional.',
  },
  {
    img: imgMaquinas,
    name: 'Máquinas',
    text: 'Equipamentos e maquinário para produção rural, indústria ou construção civil, com crédito dimensionado para o seu negócio.',
  },
  {
    img: imgInvestimentos,
    name: 'Investimentos',
    text: 'Uma alternativa para quem busca diversificar patrimônio, usando a carta de crédito como ferramenta estratégica de investimento.',
  },
  {
    img: imgEmpresas,
    name: 'Empresas',
    text: 'Expansão, novos equipamentos ou capital para crescer: soluções em consórcio pensadas para o momento da sua empresa.',
  },
]

export default function Consorcio() {
  const [active, setActive] = useState(0)

  return (
    <section className="sec sec-dark" id="consorcio">
      <div className="wrap">
        <div className="explainer">
          <Reveal>
            <div className="eyebrow">O produto</div>
            <h2 className="h2">O que é um consórcio?</h2>
            <p className="lede" style={{ marginTop: '1.1rem' }}>
              O consórcio é uma forma inteligente de adquirir bens ou investir em
              patrimônio sem pagar juros como acontece em financiamentos tradicionais.
              Em vez disso, você participa de um grupo administrado por uma empresa
              autorizada, contribuindo mensalmente até ser contemplado — e então utiliza
              sua carta de crédito.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>Onde ele se aplica</div>
            <div className="solution-grid">
              {solutions.map((s, i) => {
                const isActive = active === i
                return (
                  <button
                    key={s.name}
                    className={`solution-card${isActive ? ' active' : ''}`}
                    onClick={() => setActive(isActive ? -1 : i)}
                    aria-expanded={isActive}
                  >
                    <span className="solution-icon">
                      <img src={s.img} alt={s.name} loading="lazy" />
                    </span>
                    <span className="solution-name">
                      {s.name}
                      <span className="chevron">+</span>
                    </span>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          className="solution-detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="solution-detail-inner">{s.text}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
