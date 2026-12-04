/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react'

import {
  faDocker,
  faGitAlt,
  faGolang,
  faJava,
  faJsSquare,
  faPython,
  faReact,
  faSalesforce,
} from '@fortawesome/free-brands-svg-icons'
import { faLeaf } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const About = () => {
  const aboutArray = 'À propos de moi'.split('')

  const [letterClass, setLetterClass] = useState('text-animate')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container about-page">
        <div className="text-zone">
          <h1>
            &nbsp;&nbsp;<AnimatedLetters
              letterClass={letterClass}
              strArray={aboutArray}
              idx={15}
            />
          </h1>

            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Je suis Ingénieur d’État en Génie Informatique diplômé de l’ENSA Oujda,
              spécialisé dans le développement Full Stack, l’intelligence artificielle
              et l’automatisation des processus métiers. À travers mes expériences
              professionnelles chez Bouygues IT Construction, JESA, Novelis, l’AREFO, Devosoft et Managem,
              j’ai contribué à la conception et au développement de solutions digitales,
              d’applications intelligentes et de workflows automatisés, en utilisant
              des technologies telles que Java, Spring Boot, React.js, Salesforce
              et les API d’intelligence artificielle.
            </p>

            <p>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Passionné par l’innovation technologique et la résolution de problématiques
              concrètes, j’aime concevoir des solutions qui simplifient les processus,
              optimisent les activités métiers et transforment les données en informations
              exploitables. Du développement d’applications web évolutives à l’intégration
              de l’IA générative et à l’exploration de l’automatisation intelligente,
              je suis constamment motivé par l’apprentissage, l’innovation et la création
              de solutions à forte valeur ajoutée.
            </p>

        </div>

        
        <div className="stage-cube-cont">
          <div className="cubespinner">
            <div className="face1">
              <FontAwesomeIcon icon={faJava} color="#1e5d76" />
            </div>

            <div className="face2">
              <FontAwesomeIcon icon={faLeaf} color="#6DB33F" />
            </div>

            <div className="face3">
              <FontAwesomeIcon icon={faReact} color="#61DAFB" />
            </div>

            <div className="face4">
              <FontAwesomeIcon icon={faSalesforce} color="#00A1E0" />
            </div>

            <div className="face5">
              <FontAwesomeIcon icon={faGitAlt} color="#ffaa33" />
            </div>

            <div className="face6">
              <FontAwesomeIcon icon={faDocker} color="#2496ED" />
            </div>
          </div>
        </div>

      </div>
      <Loader type="pacman" />
    </>
  )
}

export default About
