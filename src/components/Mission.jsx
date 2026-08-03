import Reveal from './Reveal'

export default function Mission() {
  return (
    <section className="sec sec-light">
      <div className="wrap">
        <div className="intro-grid">
          <Reveal className="intro-label">
            <div className="eyebrow">A missão</div>
            <h2 className="h2">
              Mais do que vender consórcios, <em>construir patrimônio.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="lede" style={{ maxWidth: '54ch' }}>
              Cada cliente possui uma realidade diferente. Alguns desejam comprar o
              primeiro carro. Outros querem conquistar a casa própria. Existem empresários
              buscando expandir seus negócios. E também investidores que utilizam o
              consórcio como ferramenta para aumentar patrimônio.
            </p>
            <ul className="mission-list">
              <li><b>Primeiro passo:</b> entender de verdade o seu objetivo.</li>
              <li><b>Segundo passo:</b> traduzir esse objetivo em uma estratégia clara.</li>
              <li><b>Compromisso:</b> encontrar, sempre, a solução mais adequada para a sua situação — independente do objetivo.</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
