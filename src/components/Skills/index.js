
import { useEffect, useState } from 'react'

import Loader from 'react-loaders'

import WordCloud from './wordcloud'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const Skills = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  const skillsArray = 'Compétences'.split('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container skills-page">
        <div className="text-zone">
          <h1>
            &nbsp;&nbsp;<AnimatedLetters
              letterClass={letterClass}
              strArray={skillsArray}
              idx={15}
            />
          </h1>
          <p>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mon expertise repose sur trois piliers complémentaires :
            la digitalisation, l'intelligence artificielle et l'automatisation
            des processus, que je combine pour concevoir des solutions innovantes,
            optimiser les activités métiers et valoriser les données.
          </p>

          <p>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong>Digitalisation :</strong> Je conçois des solutions digitales
            pour moderniser les processus métiers, centraliser les informations
            et améliorer la gestion des activités. Mon expérience couvre le
            développement Full Stack avec Java, Spring Boot et React.js, ainsi
            que l'intégration de solutions CRM et ERP, notamment Salesforce
            Service Cloud.
          </p>

          <p>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong>Intelligence Artificielle :</strong> J'intègre l'IA générative
            aux applications métiers pour faciliter l'exploitation des données
            et la prise de décision. J'ai travaillé avec Gemini API, les
            architectures RAG, les bases vectorielles et les chatbots intelligents,
            ainsi qu'en Machine Learning et NLP.
          </p>

          <p>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong>Automatisation des processus :</strong> Je développe des
            mécanismes pour réduire les tâches manuelles, fluidifier les workflows
            et optimiser les opérations métiers. Mes compétences incluent
            Salesforce Flow Builder, Apex, Triggers, Agentforce et les API REST,
            pour automatiser les traitements, le suivi des demandes et le reporting.
          </p>
        </div>

        <div className="tagcloud-wrap">
          <WordCloud />
        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Skills
