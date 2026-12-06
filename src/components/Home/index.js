import { useEffect, useState } from 'react'

import Loader from 'react-loaders'
import { Link } from 'react-router-dom'

import Logo from './Logo'
import AnimatedLetters from '../AnimatedLetters'

import './index.scss'

const Home = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  const nameArray = 'El Houssaine'.split('')
  const jobArray = 'Software Engineer'.split('')
  const interestArray = 'Digitalisation | IA | Automatisation'.split('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 4000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container home-page">
        {/* 1) Texte */}
        <div className="home-text">
          <h1>
            <span className={letterClass}>B</span>
            <span className={`${letterClass} _12`}>onjour,</span>
            <br />

            <span className={`${letterClass} _13`}>je suis</span>
            <br />

            <AnimatedLetters
              letterClass={letterClass}
              strArray={nameArray}
              idx={15}
            />

            <br />

            <AnimatedLetters
              letterClass={letterClass}
              strArray={jobArray}
              idx={22}
            />

            <br />
          
            <AnimatedLetters
              letterClass={letterClass}
              strArray={interestArray}
              idx={22}
            />
          </h1>

          <h2>
            Ingénieur Logiciel Junior | Développeur Full Stack Java |
            Salesforce Consultant
          </h2>

          <div className="home-buttons">
            <Link to="/contact" className="flat-button contact-button">
              ME CONTACTER
            </Link>

            <a
              href="/CV_CDI_ECHARHBILI_Elhoussaine.pdf"
              className="flat-button download-button"
              download
            >
              <i className="fa fa-download"></i>
              TÉLÉCHARGER MON CV
            </a>
          </div>
        </div>

        {/* 2) Logo : à droite sur desktop, en dessous sur tablette / mobile */}
        <div className="logo-section">
          <Logo />
        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Home