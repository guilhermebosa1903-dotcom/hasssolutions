import Reveal from './Reveal'

export default function Intro() {
  return (
    <section className="sec sec-light" id="sobre">
      <div className="wrap">
        <div className="intro-grid">
          <Reveal className="intro-label">
            <div className="eyebrow">Quem é o Arthur</div>
            <h2 className="h2">
              Estratégia antes <em>do</em> contrato.
            </h2>
            <div className="stat-row">
              <div className="stat">
                <b>Imóveis</b>
                <span>Veículos · Investimentos</span>
              </div>
              <div className="stat">
                <b>PF &amp; PJ</b>
                <span>Pessoas e empresas</span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal className="qa-block" delay={0.05}>
              <p style={{ marginTop: 0 }}>
                Arthur é consultor especializado em consórcios e planejamento patrimonial.
                Acredita que cada conquista começa com uma boa estratégia, e sua missão é
                simples: ajudar pessoas a realizarem seus objetivos com segurança,
                transparência e confiança.
              </p>
            </Reveal>

            <Reveal className="qa-block" delay={0.1}>
              <div className="h3">O que ele faz</div>
              <p>
                Atua auxiliando pessoas e empresas na escolha da melhor solução em
                consórcios para imóveis, veículos, investimentos e expansão de negócios —
                sempre com um atendimento personalizado e transparente, do primeiro
                contato até a contemplação.
              </p>
            </Reveal>

            <Reveal className="qa-block" delay={0.15}>
              <div className="h3">Como ele pode ajudar</div>
              <p>
                Antes de apresentar qualquer solução, Arthur busca entender os objetivos
                de cada cliente. Assim, oferece um planejamento alinhado às necessidades
                de cada pessoa, tornando a conquista do patrimônio mais segura e
                inteligente.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="quote">
            "Acredito que planejamento financeiro não precisa ser complicado. Meu trabalho
            é explicar cada etapa de forma clara para que você tome decisões com
            segurança."
          </p>
        </Reveal>
      </div>
    </section>
  )
}
