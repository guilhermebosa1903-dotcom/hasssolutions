import Reveal from './Reveal'

export default function Story() {
  return (
    <section className="sec sec-dark">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">A história</div>
        </Reveal>

        <div className="story" style={{ marginTop: '1.2rem' }}>
          <Reveal delay={0.05}>
            <p>
              Existem profissionais que vendem apenas contratos. <em>Arthur decidiu seguir
              um caminho diferente.</em>
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="dim">
              Desde o início da sua trajetória no mercado financeiro, sempre acreditou que
              o verdadeiro trabalho de um consultor é orientar pessoas a tomar decisões
              inteligentes para o futuro.
            </p>
          </Reveal>

          <Reveal delay={0.19}>
            <p className="dim">
              Ao longo da experiência, percebeu que muitas pessoas deixavam de conquistar
              seus objetivos por falta de planejamento — ou por simplesmente desconhecerem
              alternativas mais econômicas ao financiamento tradicional.
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="dim">
              Foi justamente essa percepção que fez do consórcio a sua principal
              especialidade.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
