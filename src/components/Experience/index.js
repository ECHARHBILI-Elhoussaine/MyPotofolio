import { useEffect, useState } from 'react'

import { faGithub } from '@fortawesome/free-brands-svg-icons'
import {
  faArrowUpRightFromSquare,
  faBriefcase,
  faCertificate,
  faDraftingCompass,
  faFileContract,
  faFilePdf,
  faFilePowerpoint,
  faPenRuler,
  faPlay,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import arefoLogo from '../../assets/images/companies/arefo.png'
import bouyguesLogo from '../../assets/images/companies/bouygues.svg.webp'
import devosoftLogo from '../../assets/images/companies/devosoft.svg'
import eleatLogo from '../../assets/images/companies/eleat.webp'
import jesaLogo from '../../assets/images/companies/jesa.webp'
import managemLogo from '../../assets/images/companies/managem.png'
import novelisLogo from '../../assets/images/companies/novelis.jpg'
import AnimatedLetters from '../AnimatedLetters'

import './index.scss'

// ============================================
// LIENS GITHUB
// ============================================

 const gitmanagem = 'https://github.com/ECHARHBILI-Elhoussaine/Gestion-des-Stocks-Managem.git'
 const gitdevosoft1 = 'https://github.com/ECHARHBILI-Elhoussaine/Atlantis-Devosoft.git'
 const gitdevosoft2 = 'https://github.com/ECHARHBILI-Elhoussaine/Gestion-d-entreprise-Devosoft.git'
 const gitarefo = 'https://github.com/ECHARHBILI-Elhoussaine/Backend-Raed-AREFO.git'
 const gitnovelis = 'https://github.com/ECHARHBILI-Elhoussaine/JiraTracker-Novelis.git'
 const gitjesa = 'https://github.com/ECHARHBILI-Elhoussaine/AutoNetSecure-Jesa.git'
 const gitbouygues = 'https://github.com/ECHARHBILI-Elhoussaine/Qoozy-Salesforce-Bouygues.git'
 const github = 'https://github.com/ECHARHBILI-Elhoussaine/Qoozy-Salesforce-Bouygues.git'


const demomanagem = 'https://drive.google.com/file/d/1dH6vwMmhvDwCdTM3uARXYv0shfQCcw-R/view?usp=sharing'
const demodevosoft = 'https://drive.google.com/file/d/113r-3JrSCuERjkVX8UWlyHImI8behqiO/view?usp=sharing'
const demoarefo = 'https://drive.google.com/file/d/1vB3Ty5_JXLez8ENLQXdMY8MBk0TJqv_L/view?usp=sharing'

// ============================================
// RESSOURCES DES EXPÉRIENCES PROFESSIONNELLES
// ============================================

const workExperience = [
  {
    id: 1,
    company: 'Bouygues IT Construction',
    logo: bouyguesLogo,
    position: 'Ingénieur Développement & Digitalisation',
    duration: 'Février 2026 – Août 2026',
    location: 'Casablanca, Maroc',
    domain: 'Digitalisation & Automatisation',

    achievements: [
      'Conception et implémentation d’une solution Salesforce Service Cloud pour digitaliser et automatiser la gestion des demandes et réclamations clients (Travaux et SAV).',
      'Automatisation des processus métiers à travers Salesforce Flow Builder, afin de réduire les interventions manuelles et faciliter le traitement des demandes et des anomalies.',
      'Exploration des capacités d’intelligence artificielle de Salesforce, notamment Einstein GPT et Agentforce, pour identifier des opportunités d’intégration de l’IA générative et des agents autonomes.',
      'Amélioration de la qualité des données CRM et création de plus de 9 rapports pour le suivi des demandes clients SAV.',
    ],

    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'Salesforce Service Cloud',
      'Apex',
      'SOQL',
      'LWC',
      'Flow Builder',
      'Agentforce',
    ],

    resources: {
      github: gitbouygues,
      design: '/Conception/stages/bouygues.pdf',
      report: '/Rapports/stages/bouygues.pdf',
      presentation: '/presentation/stages/bouygues.pdf',
      certificate: '/attestations/bouygues.pdf',
    },
  },

  {
    id: 2,
    company: 'JESA SA',
    logo: jesaLogo,
    position: 'Ingénieur Développement & Solutions GenIA',
    duration: 'Septembre 2025 – Octobre 2025',
    location: 'Casablanca, Maroc',
    domain: 'Intelligence Artificielle & Digitalisation',

    achievements: [
      'Conception et développement d’une solution digitale intelligente pour automatiser la planification des infrastructures réseaux et faciliter le contrôle de conformité aux exigences de cybersécurité de la DGSSI.',
      'Intégration de services d’intelligence artificielle via Gemini API pour assister la génération des architectures techniques.',
      'Mise en place de mécanismes d’exploitation et de vérification des données contribuant à atteindre un taux de précision supérieur à 90 %.',
    ],

    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'API REST',
      'MySQL',
      'Gemini API',
      'PlantUML',
      'Figma',
    ],

    resources: {
      github: gitjesa,
      design: '/Conception/stages/jesa.pdf',
      figma: '/maquettage/stages/jesa.pdf',
      certificate: '/attestations/jesa.pdf',
    },
  },

  {
    id: 3,
    company: 'Novelis',
    logo: novelisLogo,
    position: 'Ingénieur Développement & Analyste des Données',
    duration: 'Juillet 2025 – Août 2025',
    location: 'Oujda, Maroc',
    domain: 'Data Analytics & Aide à la décision',

    achievements: [
      'Conception et développement d’un système de reporting connecté à Jira pour analyser les performances de plus de 120 collaborateurs à travers des tableaux de bord interactifs et des indicateurs KPI.',
      'Collecte, transformation et structuration des données issues des API Jira pour alimenter des visualisations analytiques.',
      'Développement d’outils de visualisation facilitant le suivi des activités et l’analyse des performances.',
    ],

    technologies: [
      'Java',
      'Spring Boot',
      'Next.js',
      'PostgreSQL',
      'API REST',
      'Jira API',
      'Matplotlib',
      'Figma',
    ],

    resources: {
      github: gitnovelis,
      design: '/Conception/stages/novelis.pdf',
      figma: '/maquettage/stages/novelis.pdf',
      certificate: '/attestations/novelis.pdf',
    },
  },

  {
    id: 4,
    company: 'Académie Régionale AREFO',
    logo: arefoLogo,
    position: 'Ingénieur Développement & Intelligence Artificielle',
    duration: 'Mars 2025 – Juin 2025',
    location: 'Oujda, Maroc',
    domain: 'Intelligence Artificielle & Data',

    achievements: [
      'Conception et développement d’une plateforme Full Stack pour le suivi des projets de construction scolaire et l’analyse comparative des performances des établissements à partir de plus de 500 000 enregistrements d’élèves.',
      'Exploitation des indicateurs clés, notamment les notes et les absences, pour valoriser les données et faciliter la prise de décision.',
      'Développement d’un chatbot intelligent permettant d’interroger les données, de générer des analyses comparatives et de produire dynamiquement des visualisations.',
      'Mise en place d’une architecture RAG associée à une base de données vectorielle et à Gemini API.',
    ],

    technologies: [
      'Java',
      'Spring Boot',
      'React.js',
      'MySQL',
      'FastAPI',
      'RAG',
      'Gemini API',
      'Vector Database',
      'Figma',
    ],

    resources: {
      github: gitarefo,
      design: '/Conception/stages/arefo.pdf',
      figma: '/maquettage/stages/arefo.pdf',
      report: '/Rapports/stages/arefo.pdf',
      presentation: '/presentation/stages/arefo.pdf',
      demo: demoarefo,
      certificate: '/attestations/arefo.pdf',
    },
  },

  {
    id: 5,
    company: 'Devosoft',
    logo: devosoftLogo,
    position: 'Développeur d’Applications & Digitalisation',
    duration: 'Juin 2024 – Septembre 2024',
    location: 'Safi, Maroc',
    domain: 'Développement Web & Digitalisation',

    achievements: [
      'Conception et développement d’une application web de gestion d’entreprise visant à digitaliser les processus de gestion et le suivi des indicateurs de performance.',
      'Développement de fonctionnalités de gestion et de tableaux de bord facilitant le suivi des activités métiers.',
      'Participation à la conception d’interfaces web adaptées aux besoins fonctionnels de l’entreprise.',
    ],

    technologies: [
      'PHP',
      'Symfony',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'Figma',
    ],

    resources: {
      github: gitdevosoft2,
      design: '/Conception/stages/devosoft.pdf',
      demo: demodevosoft,
      certificate: '/attestations/devosoft.pdf',
    },
  },

  {
    id: 6,
    company: 'Devosoft',
    logo: devosoftLogo,
    position: 'Développeur Web',
    duration: 'Août 2022 – Septembre 2022',
    location: 'Safi, Maroc',
    domain: 'Développement Web',

    achievements: [
      'Initiation au développement d’applications web à travers la réalisation d’une application simple.',
      'Mise en pratique des premières notions de développement web dans le cadre d’une immersion en entreprise.',
      'Découverte de l’environnement professionnel et des étapes de réalisation d’un projet web.',
    ],

    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
    ],

    resources: {
      github: gitdevosoft1,
      certificate: '/attestations/devosoft2.pdf',
    },
  },

  {
    id: 7,
    company: 'Managem',
    logo: managemLogo,
    position: 'Développeur d’Applications .NET',
    duration: 'Août 2022',
    location: 'Ouarzazate, Maroc',
    domain: 'Développement logiciel & Gestion de stock',

    achievements: [
      'Conception et développement d’une application de gestion de stock sous Windows Forms avec C# et .NET.',
      'Développement des fonctionnalités de gestion et de suivi des stocks afin de faciliter les opérations et la gestion des articles.',
      'Participation à la digitalisation des opérations de gestion à travers une solution desktop adaptée aux besoins métier.',
    ],

    technologies: [
      'C#',
      '.NET',
      'Windows Forms',
      'SQL Server',
    ],

    resources: {
      github: gitmanagem,
      demo: demomanagem,
      certificate: '/attestations/managem.pdf',
    },
  },

  {
    id: 8,
    company: 'ELEAT Center',
    logo: eleatLogo,
    position: 'Stagiaire en Outils Bureautiques',
    duration: 'Février 2022 – Avril 2022',
    location: 'Oujda, Maroc',
    domain: 'Bureautique & Outils informatiques',

    achievements: [
      'Mise en pratique des outils bureautiques dans un environnement professionnel.',
      'Utilisation de Microsoft Office : Word, Excel, PowerPoint et Access.',
      'Initiation à la gestion des communications professionnelles avec Microsoft Outlook.',
    ],

    technologies: [
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Microsoft Access',
      'Microsoft Outlook',
    ],

    resources: {
      github: github,
      certificate: '/attestations/eleat.pdf',
    },
  },
]

// ============================================
// CONFIGURATION DES ICÔNES DES RESSOURCES
// ORDRE : GITHUB > CAHIER > CONCEPTION > FIGMA
// > RAPPORT > PRÉSENTATION > DÉMO > ATTESTATION
// ============================================

const resourceItems = [
  {
    key: 'github',
    label: 'GitHub',
    icon: faGithub,
  },
  {
    key: 'requirements',
    label: 'Cahier des charges',
    icon: faFileContract,
  },
  {
    key: 'design',
    label: 'Conception',
    icon: faDraftingCompass,
  },
  {
    key: 'figma',
    label: 'Maquettage Figma',
    icon: faPenRuler,
  },
  {
    key: 'report',
    label: 'Rapport',
    icon: faFilePdf,
  },
  {
    key: 'presentation',
    label: 'Présentation',
    icon: faFilePowerpoint,
  },
  {
    key: 'demo',
    label: 'Démonstration vidéo',
    icon: faPlay,
  },
  {
    key: 'certificate',
    label: 'Attestation',
    icon: faCertificate,
  },
]

// ============================================
// COMPOSANT EXPERIENCE
// ============================================

const Experience = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  const experienceArray = 'Expériences'.split('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container experience-page">
        <h1 className="experience-title">
          &nbsp;&nbsp;&nbsp;<AnimatedLetters
            letterClass={letterClass}
            strArray={experienceArray}
            idx={15}
          />
        </h1>

        <div className="experience-intro">
          <p>
            Mon parcours professionnel s’articule autour de trois axes : la
            digitalisation des processus métiers, l’intégration de l’intelligence
            artificielle et l’automatisation des activités. À travers mes
            différentes expériences, j’ai contribué à la conception de solutions
            digitales, à la valorisation des données et au développement d’outils
            intelligents d’aide à la décision.
          </p>
        </div>

        <div className="experience-container">
          <div className="timeline">
            {workExperience.map((job, index) => (
              <div
                key={job.id}
                className={`timeline-item ${
                  index % 2 === 0 ? 'left' : 'right'
                }`}
              >
                <div className="timeline-marker">
                  <FontAwesomeIcon icon={faBriefcase} />
                </div>

                <div className="timeline-content">
                  <div className="job-header">
                    <span className="job-domain">{job.domain}</span>

                    <div className="company-heading">
                      <img
                        src={job.logo}
                        alt={`Logo ${job.company}`}
                        className="company-logo"
                      />

                      <h3 className="company-name">{job.company}</h3>
                    </div>

                    <h4 className="position">{job.position}</h4>

                    <div className="job-meta">
                      <span className="duration">{job.duration}</span>
                      <span className="location">{job.location}</span>
                    </div>
                  </div>

                  <ul className="achievements">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>

                  <div className="technologies">
                    {job.technologies.map((technology) => (
                      <span key={technology} className="technology-tag">
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-resources">
                    <h5>Ressources du projet</h5>

                    <div className="resource-links">
                      {resourceItems.map((resource) => {
                        const url = job.resources?.[resource.key]

                        if (!url) return null

                        return (
                          <a
                            key={resource.key}
                            href={url}
                            className="resource-button"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={resource.label}
                            title={resource.label}
                          >
                            <FontAwesomeIcon icon={resource.icon} />

                            <FontAwesomeIcon
                              icon={faArrowUpRightFromSquare}
                              className="resource-external-icon"
                            />
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Experience
