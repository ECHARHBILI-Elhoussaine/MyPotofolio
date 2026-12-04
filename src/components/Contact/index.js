
import { useEffect, useRef, useState } from 'react'

import emailjs from '@emailjs/browser'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import Loader from 'react-loaders'
import { ClipLoader } from 'react-spinners'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const Contact = () => {
  const [letterClass, setLetterClass] = useState('text-animate')
  const [loading, setLoading] = useState(false)

  const form = useRef()
  const contactArray = 'Contact'.split('')

  // Coordonnées du quartier Al Moustakbal,
  // à proximité de la pharmacie El Karti.
  const location = [33.5247119, -7.6476275]

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const sendEmail = async (e) => {
  e.preventDefault()
  setLoading(true)

  const fullName = form.current.name.value.trim()
  const email = form.current.email.value.trim()

  const templateParams = {
    firstname: fullName.split(' ')[0],
    name: fullName,
    subject: form.current.subject.value.trim(),
    message: form.current.message.value.trim(),
    email,
  }

  try {
    // Vérification de la configuration
    const serviceId = process.env.REACT_APP_EMAIL_SERVICE_ID
    const templateId = process.env.REACT_APP_TEMPLATE_ID
    const publicKey = process.env.REACT_APP_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      throw new Error(
        'Configuration EmailJS manquante. Vérifiez le fichier .env.'
      )
    }

    const result = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    )

    console.log('EmailJS success:', result.status, result.text)

    toast.success('Votre message a été envoyé avec succès !', {
      position: 'bottom-center',
      autoClose: 3500,
      theme: 'dark',
    })

    form.current.reset()
  } catch (error) {
    console.error("Erreur complète EmailJS :", error)

    toast.error(
      error.text || error.message || "Impossible d'envoyer le message.",
      {
        position: 'bottom-center',
        autoClose: 6000,
        theme: 'dark',
      }
    )
  } finally {
    setLoading(false)
  }
}
  return (
    <>
      <div className="container contact-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={contactArray}
              idx={15}
            />
          </h1>

          <p>
            Vous avez un projet, une opportunité professionnelle ou une
            proposition de collaboration ?
            <br />
            Je suis ouvert aux échanges autour de la digitalisation,
            de l'intelligence artificielle et de l'automatisation
            des processus métiers.
            <br />
            N'hésitez pas à me contacter !
          </p>

          <div className="contact-form">
            <form ref={form} onSubmit={sendEmail}>
              <ul>
                <li className="half">
                  <input
                    placeholder="Votre nom complet"
                    type="text"
                    name="name"
                    required
                  />
                </li>

                <li className="half">
                  <input
                    placeholder="Votre adresse e-mail"
                    type="email"
                    name="email"
                    required
                  />
                </li>

                <li>
                  <input
                    placeholder="Objet de votre message"
                    type="text"
                    name="subject"
                    required
                  />
                </li>

                <li>
                  <textarea
                    placeholder="Votre message..."
                    name="message"
                    required
                  />
                </li>

                <li>
                  <button
                    type="submit"
                    className="flat-button"
                    disabled={loading}
                  >
                    {loading ? (
                      <ClipLoader color="#fff" size={20} />
                    ) : (
                      'ENVOYER'
                    )}
                  </button>
                </li>
              </ul>

              <ToastContainer />
            </form>
          </div>
        </div>

        <div className="map-wrap">
          <div className="info-map">
            El Houssaine ECHARHBILI
            <br />
            Sidi Maârouf, Casablanca - Maroc
            <br />
            e.echarhbili@gmail.com
            <br />
            +212 689605772
          </div>

          <MapContainer
            center={location}
            zoom={12}
            scrollWheelZoom={false}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />

            <Marker position={location}>
              <Popup>
                Casablanca – Sidi Maârouf
                <br />
                Quartier Al Moustakbal
                <br />
                À proximité de la pharmacie El Karti
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Contact
