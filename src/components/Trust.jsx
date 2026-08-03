import Reveal from './Reveal'

const points = [
  'Atendimento personalizado',
  'Simulações transparentes',
  'Estratégia baseada no seu objetivo',
  'Acompanhamento durante todo o processo',
  'Suporte antes e depois da contemplação',
  'Explicação simples, sem linguagem complicada',
]

export default function Trust() {
  return (
    <section className="sec sec-light">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">Confiança</div>
          <h2 className="h2">Por que confiar no Arthur?</h2>
        </Reveal>

        <div className="trust-grid">
          {points.map((p, i) => (
            <Reveal key={p} delay={0.04 * i}>
              <div className="trust-card">
                <span className="trust-check">✓</span>
                <span>{p}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="quote">
            "Meu compromisso não é vender um consórcio. É ajudar você a tomar uma decisão
            financeira inteligente."
          </p>
        </Reveal>
      </div>
    </section>
  )
}
