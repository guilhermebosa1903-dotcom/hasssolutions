import GoldThread from './components/GoldThread'
import Cover from './components/Cover'
import Intro from './components/Intro'
import ImageBanner from './components/ImageBanner'
import Story from './components/Story'
import Mission from './components/Mission'
import Consorcio from './components/Consorcio'
import Trust from './components/Trust'
import CTA from './components/CTA'
import Footer from './components/Footer'

const WHATSAPP_NUMBER = '5541998408248'
const WHATSAPP_MESSAGE = 'Olá, Arthur! Vim pelo site da HassSolutions e gostaria de fazer uma simulação de consórcio.'
const EMAIL = 'arthurhassademicon@gmail.com'

const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
const mailLink = `mailto:${EMAIL}?subject=${encodeURIComponent('Simulação de consórcio — HassSolutions')}`

export default function App() {
  return (
    <>
      <GoldThread />
      <main>
        <Cover waLink={waLink} />
        <Intro />
        <ImageBanner />
        <Story />
        <Mission />
        <Consorcio />
        <Trust />
        <CTA waLink={waLink} mailLink={mailLink} />
      </main>
      <Footer />
    </>
  )
}
