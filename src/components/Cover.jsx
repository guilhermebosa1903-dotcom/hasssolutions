import { motion } from 'framer-motion'
import coverImg from '../assets/arthur-cover.jpg'
import { WhatsIcon, ArrowIcon } from './Icons'

export default function Cover({ waLink }) {
  return (
    <section className="cover">
      <div className="cover-scrim" />

      <div className="wrap cover-inner">
        <div className="cover-text">
          <motion.div
            className="brandmark"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="dot" />
            HassSolutions
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cover-kicker">Consórcios &amp; Planejamento Patrimonial</div>
            <h1>
              Cada conquista <em>começa</em><br />com uma boa estratégia.
            </h1>
            <p className="cover-sub">
              Arthur ajuda pessoas e empresas a transformar objetivos em patrimônio real —
              com clareza, transparência e um plano feito sob medida para você.
            </p>
          </motion.div>

          <motion.div
            className="cover-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <WhatsIcon />
              Falar com o Arthur
            </a>
            <a href="#consorcio" className="btn btn-outline">
              Entender o consórcio
              <ArrowIcon />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="cover-photo"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={coverImg}
            alt="Arthur, consultor de consórcios da HassSolutions, em ambiente corporativo"
          />
        </motion.div>
      </div>
    </section>
  )
}
