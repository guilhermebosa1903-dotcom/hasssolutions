import Reveal from './Reveal'
import { WhatsIcon, MailIcon } from './Icons'

export default function CTA({ waLink, mailLink }) {
  return (
    <section className="sec cta" id="contato">
      <div className="wrap cta-inner">
        <Reveal>
          <div className="eyebrow">Vamos conversar?</div>
          <h2 className="h2">
            Cada objetivo merece <em>um planejamento diferente.</em>
          </h2>
          <p className="lede" style={{ margin: '1.2rem auto 0', color: 'var(--ink-muted)' }}>
            Clique no botão abaixo e faça uma simulação sem compromisso.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="cta-actions">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <WhatsIcon />
              Conversar no WhatsApp
            </a>
            <a href={mailLink} className="btn btn-gold">
              <MailIcon />
              Enviar um e-mail
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="cta-note">+55 41 99840-8248 · arthurhassademicon@gmail.com</p>
        </Reveal>
      </div>
    </section>
  )
}
