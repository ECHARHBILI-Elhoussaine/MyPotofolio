
import { useEffect, useState } from 'react'

import { faGithub } from '@fortawesome/free-brands-svg-icons'
import {
  faBookOpen,
  faCertificate,
  faChalkboardTeacher,
  faChevronLeft,
  faChevronRight,
  faCode,
  faDraftingCompass,
  faExternalLinkAlt,
  faFileContract,
  faFilePdf,
  faFilePowerpoint,
  faGraduationCap,
  faHandshake,
  faLanguage,
  faLightbulb,
  faPalette,
  faPenRuler,
  faPlay,
  faTrophy,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import atcs1 from '../../assets/images/activités/atcs/1.jpg'
import atcs10 from '../../assets/images/activités/atcs/10.jpg'
import atcs11 from '../../assets/images/activités/atcs/11.jpg'
import atcs2 from '../../assets/images/activités/atcs/2.jpeg'
import atcs3 from '../../assets/images/activités/atcs/3.jpg'
import atcs4 from '../../assets/images/activités/atcs/4.jpg'
import atcs5 from '../../assets/images/activités/atcs/5.jpg'
import atcs6 from '../../assets/images/activités/atcs/6.jpg'
import atcs7 from '../../assets/images/activités/atcs/7.jpg'
import atcs8 from '../../assets/images/activités/atcs/8.jpg'
import atcs9 from '../../assets/images/activités/atcs/9.jpg'
import enactus1 from '../../assets/images/activités/enactus/1.jpg'
import enactus2 from '../../assets/images/activités/enactus/2.jpg'
import enactus3 from '../../assets/images/activités/enactus/3.jpeg'
import enactus4 from '../../assets/images/activités/enactus/4.jpeg'
import events1 from '../../assets/images/activités/events/1.jpeg'
import events10 from '../../assets/images/activités/events/10.jpg'
import events11 from '../../assets/images/activités/events/11.jpg'
import events12 from '../../assets/images/activités/events/12.jpg'
import events13 from '../../assets/images/activités/events/13.jpeg'
import events2 from '../../assets/images/activités/events/2.JPG'
import events3 from '../../assets/images/activités/events/3.jpg'
import events4 from '../../assets/images/activités/events/4.png'
import events5 from '../../assets/images/activités/events/5.jpg'
import events6 from '../../assets/images/activités/events/6.jpg'
import events7 from '../../assets/images/activités/events/7.jpg'
import events8 from '../../assets/images/activités/events/8.jpg'
import events9 from '../../assets/images/activités/events/9.jpg'
import nour1 from '../../assets/images/activités/fatihat-nour/1.jpg'
import nour2 from '../../assets/images/activités/fatihat-nour/2.jpg'
import nour3 from '../../assets/images/activités/fatihat-nour/3.jpeg'
import nour4 from '../../assets/images/activités/fatihat-nour/4.jpeg'
import gdsc1 from '../../assets/images/activités/gdsc/1.png'
import info1 from '../../assets/images/activités/genie-info/1.jpg'
import info2 from '../../assets/images/activités/genie-info/2.HEIC'
import info3 from '../../assets/images/activités/genie-info/3.jpg'
import info4 from '../../assets/images/activités/genie-info/4.jpg'
import info5 from '../../assets/images/activités/genie-info/5.jpg'
import info6 from '../../assets/images/activités/genie-info/6.jpg'
import info7 from '../../assets/images/activités/genie-info/7.jpg'
import mymedic1 from '../../assets/images/activités/mymedic/1.jpg'
import mymedic2 from '../../assets/images/activités/mymedic/2.jpg'
import mymedic3 from '../../assets/images/activités/mymedic/3.jpg'
import mymedic4 from '../../assets/images/activités/mymedic/4.jpg'
import mymedic5 from '../../assets/images/activités/mymedic/5.jpg'
import orientation1 from '../../assets/images/activités/orientation/1.jpeg'
import orientation2 from '../../assets/images/activités/orientation/2.jpeg'
import orientation3 from '../../assets/images/activités/orientation/3.jpeg'
import orientation4 from '../../assets/images/activités/orientation/4.jpeg'
import orientation5 from '../../assets/images/activités/orientation/5.jpg'
import orientation6 from '../../assets/images/activités/orientation/6.jpg'
import solidarity1 from '../../assets/images/activités/solidarity/1.jpeg'
import solidarity2 from '../../assets/images/activités/solidarity/2.jpeg'
import solidarity3 from '../../assets/images/activités/solidarity/3.jpeg'
import solidarity4 from '../../assets/images/activités/solidarity/4.jpeg'
import solidarity5 from '../../assets/images/activités/solidarity/5.jpeg'
import solidarity6 from '../../assets/images/activités/solidarity/6.jpeg'
import google from '../../assets/images/certifications/google.jpg'
import ibm1 from '../../assets/images/certifications/ibm1.jpg'
import ibm2 from '../../assets/images/certifications/ibm2.jpg'
import ibm3 from '../../assets/images/certifications/ibm3.jpg'
import meta1 from '../../assets/images/certifications/meta1.jpg'
import meta2 from '../../assets/images/certifications/meta2.jpg'
import microsoft from '../../assets/images/certifications/microsoft.jpg'
import trailhead from '../../assets/images/certifications/trailhead.png'
import AnimatedLetters from '../AnimatedLetters'

import './index.scss'

// ============================================
// FORMATION & ÉDUCATION
// ============================================

const education = [
  {
    id: 1,
    title: 'Ingénieur d’État en Génie Informatique',
    institution: 'École Nationale des Sciences Appliquées – ENSA Oujda',
    location: 'Oujda, Maroc',
    date: '2023 – 2026',
    description:
      'Formation d’ingénieur orientée vers la conception et le développement de solutions informatiques, la digitalisation des processus, l’intelligence artificielle et la valorisation des données.',
    diploma: 'Diplôme / Attestation de réussite',
    document: '/attestation-reussite-ensa.pdf',
    Program: 'https://ensao.ump.ma/fr/cycle-ingenieur-genie-informatique',
    icon: faGraduationCap,
  },
  {
    id: 2,
    title: 'Baccalauréat Sciences Physiques et Chimiques',
    institution: 'Baccalauréat SPC – Mention Très Bien',
    location: 'Ouarzazate, Maroc',
    date: '2019',
    description:
      'Formation scientifique avec une spécialisation en sciences physiques et chimiques.',
    diploma: 'Attestation du Baccalauréat',
    document: '/attestation-bac.pdf',
    Program:
      'https://www.alloschool.com/course/physique-et-chimie-2eme-bac-sciences-physiques-biof',
    icon: faBookOpen,
  },
]

// ============================================
// RESSOURCES DES PROJETS ACADÉMIQUES
// ============================================

const github = 'https://github.com/ECHARHBILI-Elhoussaine'

const conceptionandroid = '/Conception/projets/android.pdf'
const figmaandroid = '/maquettage/projets/android.pdf'

const rapportandroid = '/Rapports/projets/android.pdf'
const rapportdijkstra = '/Rapports/projets/dijkstra.pdf'
const rapportjee = '/Rapports/projets/jee.pdf'

const presentationandroid = '/presentation/projets/android.pdf'
const presentationdijkstra = '/presentation/projets/dijkstra.pdf'

const demojee = 'https://drive.google.com/file/d/1Fy8fe6QWBJKtJEy59f9OlGUAvkjoNvUY/view?usp=sharing'
const demoandroid = 'https://drive.google.com/file/d/1oAKNMYwd9oHhPEXwC8CFTUY1PKNuBgwS/view?usp=sharing'


// ============================================
// PROJETS ACADÉMIQUES
// ============================================

const academicProjects = [
  {
    id: 1,
    title: 'Gestion d’un garage de location automobile',
    category: 'Salesforce CRM',
    year: 'Projet académique',

    description:
      'Conception et configuration d’une application Salesforce en environnement Sandbox pour digitaliser la gestion d’un garage spécialisé dans la location de véhicules.',

    features: [
      'Modélisation des objets, des données et des relations métier nécessaires à la gestion du garage.',
      'Gestion des véhicules, des clients et des opérations de location à travers Salesforce.',
      'Automatisation des processus métier avec Salesforce Flow Builder et développement de fonctionnalités personnalisées.',
      'Mise en pratique des fonctionnalités avancées de Salesforce Service Cloud et de Field Service.',
    ],

    technologies: [
      'Salesforce Service Cloud',
      'Apex',
      'SOQL',
      'Triggers',
      'Flow Builder',
      'Lightning Web Components (LWC)',
      'Field Service (FSL)',
      'CRM',
      'Sandbox',
    ],

    resources: {
      github: github,
    },
  },

  {
    id: 2,
    title: 'Portfolio personnel – Développement Web',
    category: 'Application Web Front-End',
    year: '2026',

    description:
      'Conception et développement d’un portfolio personnel interactif destiné à présenter mon parcours académique, mes expériences professionnelles, mes compétences techniques et mes réalisations.',

    features: [
      'Développement d’une interface web responsive et animée avec React.js.',
      'Organisation du contenu autour de sections dédiées au profil, aux expériences, aux projets et aux compétences.',
      'Création de composants réutilisables et gestion de l’affichage dynamique des contenus.',
      'Intégration d’un formulaire de contact et d’une carte interactive.',
    ],

    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Sass',
      'React Router',
      'EmailJS',
      'React Leaflet',
      'Git',
      'GitHub',
    ],

    resources: {
      github: github,
    },
  },

  {
    id: 3,
    title: 'PetShop – Gestion d’animalerie',
    category: 'Application Java EE',
    year: 'Projet académique',

    description:
      'Développement d’une application web de gestion d’animalerie en utilisant l’architecture Java EE, avec une interface JSP permettant d’interagir avec les fonctionnalités métier et les données stockées dans MySQL.',

    features: [
      'Développement d’une application web structurée selon les principes de Java EE.',
      'Création des interfaces utilisateur avec JSP, HTML, JavaScript et Bootstrap.',
      'Gestion et persistance des données avec MySQL.',
      'Organisation des fonctionnalités métier et des interactions entre les différentes couches de l’application.',
    ],

    technologies: [
      'Java EE (JEE)',
      'JSP',
      'Servlets',
      'JDBC',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
    ],

    resources: {
      github: github,
      report: rapportjee,
      demo: demojee,
    },
  },

  {
    id: 4,
    title: 'Ticket Management – Gestion des tickets',
    category: 'Application Web Full Stack',
    year: '2025',

    description:
      'Conception et développement d’une application web de gestion des tickets permettant de centraliser les demandes, de suivre leur traitement et de faciliter leur organisation.',

    features: [
      'Création, consultation, modification et gestion des tickets.',
      'Suivi du cycle de vie des demandes et de leur état de traitement.',
      'Structuration de l’application selon l’architecture MVC de Symfony.',
      'Gestion de la persistance des données avec MySQL et Doctrine ORM.',
      'Développement des interfaces dynamiques avec le moteur de templates Twig.',
    ],

    technologies: [
      'PHP',
      'Symfony',
      'Twig',
      'MySQL',
      'Doctrine ORM',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
    ],

    resources: {
      github: github,
    },
  },

  {
    id: 5,
    title: 'Android – Gestion de classe',
    category: 'Application mobile',
    year: 'Projet académique',

    description:
      'Conception et développement d’une application mobile Android destinée à faciliter la gestion d’une classe, le suivi des apprenants et l’organisation des informations pédagogiques.',

    features: [
      'Développement d’interfaces mobiles adaptées aux usages Android.',
      'Organisation des fonctionnalités de gestion des classes et des apprenants.',
      'Structuration des données et gestion des interactions au sein de l’application.',
      'Conception des interfaces et préparation des maquettes avec Figma.',
    ],

    technologies: [
      'Android',
      'Java',
      'Android Studio',
      'XML',
      'SQLite',
      'Material Design',
      'Figma',
    ],

    resources: {
      github: github,
      design: conceptionandroid,
      figma: figmaandroid,
      report: rapportandroid,
      presentation: presentationandroid,
      demo: demoandroid,
    },
  },

  {
    id: 6,
    title: 'Algorithmes de Dijkstra et de Moore',
    category: 'Algorithmique & Théorie des graphes',
    year: 'Projet académique',

    description:
      'Étude et implémentation des algorithmes de Dijkstra et de Moore pour la recherche du plus court chemin dans un graphe, avec trois versions développées en Python, JavaScript et C++.',

    features: [
      'Implémentation de l’algorithme de Dijkstra pour déterminer les plus courts chemins dans un graphe pondéré.',
      'Implémentation de l’algorithme de Moore pour la recherche des plus courts chemins.',
      'Développement de trois versions des algorithmes en Python, JavaScript et C++.',
      'Étude et comparaison des approches algorithmiques et de leur fonctionnement.',
    ],

    technologies: [
      'Python',
      'JavaScript',
      'C++',
      'Algorithmique',
      'Théorie des graphes',
      'Structures de données',
    ],

    resources: {
      github: github,
      report: rapportdijkstra,
      presentation: presentationdijkstra,
    },
  },
]

// ============================================
// ICÔNES DES RESSOURCES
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
// CERTIFICATIONS
// ============================================

const certifications = [
  {
    id: 1,
    provider: 'Trailhead',
    title: 'Salesforce Développement',
    subtitle: 'Professional Badges',
    image: trailhead,
    document: 'https://www.salesforce.com/trailblazer/echarhbili-e',
  },
  {
    id: 2,
    provider: 'Meta',
    title: 'Front-End Developer',
    subtitle: 'Professional Certificate',
    image: meta1,
    document: 'https://coursera.org/verify/professional-cert/3CPRTOEUPVEY',
  },
  {
    id: 3,
    provider: 'Meta',
    title: 'Back-End Developer',
    subtitle: 'Professional Certificate',
    image: meta2,
    document: 'https://coursera.org/verify/professional-cert/XC2VGH6PM1R0',
  },
  {
    id: 4,
    provider: 'IBM',
    title: 'Front-End Developer',
    subtitle: 'Professional Certificate',
    image: ibm1,
    document: 'https://coursera.org/verify/professional-cert/HKMWCBDVF5YZ',
  },
  {
    id: 5,
    provider: 'IBM',
    title: 'Back-End Developer',
    subtitle: 'Professional Certificate',
    image: ibm2,
    document: 'https://coursera.org/verify/professional-cert/THMC3U2K43JW',
  },
  {
    id: 6,
    provider: 'IBM',
    title: 'Applied DevOps Engineering ',
    subtitle: 'Professional Certification',
    image: ibm3,
    document: 'https://coursera.org/verify/professional-cert/UCSMDMIY7U0A',
  },
  {
    id: 7,
    provider: 'Microsoft',
    title: 'Power BI Data Analyst',
    subtitle: 'Professional Certification',
    image: microsoft,
    document: 'https://coursera.org/verify/professional-cert/ABPH2HNIZCTX',
  },
  {
    id: 8,
    provider: 'Google',
    title: 'Data Analytics',
    subtitle: 'Professional Certificate',
    image: google,
    document: 'https://coursera.org/verify/professional-cert/1EVRR4G2IAX2',
  },
]

// ============================================
// LANGUES
// ============================================

const languages = [
  {
    id: 1,
    name: 'Français',
    symbol: 'FR',
    level: 'B2',
    native: false,
    description: 'Intermédiaire avancé',
    document: '/tcf.pdf',
  },
  {
    id: 2,
    name: 'Anglais',
    symbol: 'EN',
    level: 'Intermédiaire',
    native: false,
    description: 'Communication et compréhension',
  },
  {
    id: 3,
    name: 'Arabe',
    symbol: 'ع',
    level: 'Maternelle',
    native: true,
    description: 'Langue maternelle',
  },
  {
    id: 4,
    name: 'Amazigh',
    symbol: 'ⵣ',
    level: 'Maternelle',
    native: true,
    description: 'Langue maternelle',
  },
]

// ============================================
// ACTIVITÉS PARASCOLAIRES
// ============================================

const activities = [
  {
    id: 1,
    title: 'Club Génie Informatique',
    organization: 'ENSA Oujda',
    role: 'Responsable Media Design & Organisateur d’événements',
    category: 'Informatique • Communication • Événementiel',
    icon: faCode,
    description:
      'Engagement actif au sein du club à travers la conception graphique et la communication visuelle. Participation à l’organisation de la Journée Informatique et de la Problem Solving Competition, ainsi qu’à l’animation de formations et d’ateliers autour des technologies et du développement informatique.',
    photos: [
      info1,
      info2,
      info3,
      info4,
      info5,
      info6,
      info7,
    ],
  },
  {
    id: 2,
    title: 'ENSAO Solidarity',
    organization: 'Club ENSAO Solidarity – ENSA Oujda',
    role: 'Responsable de la cellule Rédaction & Membre de la cellule Sponsoring',
    category: 'Solidarité • Communication • Événementiel',
    icon: faHandshake,
    description:
      'Contribution à la communication du club, à la rédaction de contenus et aux actions de sponsoring. Participation à la conception des supports Media Design et à l’organisation d’événements et d’initiatives solidaires, notamment le Smile Challenge.',
    photos: [
      solidarity1,
      solidarity2,
      solidarity3,
      solidarity4,
      solidarity5,
      solidarity6,
    ],
  },
  {
    id: 3,
    title: 'ENACTUS ENSAO',
    organization: 'ENACTUS – ENSA Oujda',
    role: 'Membre de la cellule Media Design',
    category: 'Entrepreneuriat • Innovation • Intelligence Artificielle',
    icon: faLightbulb,
    description:
      'Participation à la communication visuelle et à la valorisation des projets entrepreneuriaux du club. Engagement dans les formations et les initiatives liées à l’entrepreneuriat, avec une participation à des compétitions en Intelligence Artificielle et Robotique organisées au sein de l’ENSAO.',
    photos: [
      enactus1,
      enactus2,
      enactus3,
      enactus4,
    ],
  },
  {
    id: 4,
    title: 'MyMedic Smart PillBox',
    organization: 'Compétition IA & Robotics – ENSA Oujda',
    role: 'Lauréat – Premier prix',
    category: 'Innovation • IA • Robotique',
    icon: faTrophy,
    description:
      'Conception et présentation du projet MyMedic Smart PillBox, une boîte intelligente destinée à faciliter la gestion et le suivi de la prise des médicaments. Projet récompensé par le premier prix lors d’une compétition dédiée à l’Intelligence Artificielle et à la Robotique.',
    photos: [
      mymedic1,
      mymedic2,
      mymedic3,
      mymedic4,
      mymedic5,
    ],
  },
  {
    id: 5,
    title: 'Association Timjichte – ATCS',
    organization: 'Association Timjichte pour la Culture et le Sport',
    role: 'Conseiller & Responsable Media Design',
    category: 'Engagement associatif • Sport • Culture',
    icon: faPalette,
    description:
      'Accompagnement des activités associatives en tant que conseiller et responsable Media Design. Conception de supports de communication et participation à l’organisation d’événements sportifs et culturels dans ma région d’origine.',
    photos: [
      atcs1,
      atcs2,
      atcs3,
      atcs4,
      atcs5,
      atcs6,
      atcs7,
      atcs8,
      atcs9,
      atcs10,
      atcs11,
    ],
  },
  {
    id: 6,
    title: 'Orientation & Accompagnement scolaire',
    organization: 'Initiatives bénévoles – Maroc',
    role: 'Bénévole & Accompagnateur pédagogique',
    category: 'Éducation • Orientation • Bénévolat',
    icon: faChalkboardTeacher,
    description:
      'Animation de séances bénévoles d’orientation post-Bac au profit des lycéens afin de les accompagner dans leurs choix d’études supérieures. Participation également à des heures de soutien scolaire pour des collégiens.',
    photos: [
      orientation1,
      orientation2,
      orientation3,
      orientation4,
      orientation5,
      orientation6,
    ],
  },
  {
    id: 7,
    title: 'Google Developer Student Clubs',
    organization: 'GDSC – ENSA Oujda',
    role: 'Président & Organisateur d’événements',
    category: 'Technologie • Leadership • Communauté',
    icon: faUsers,
    description:
      'Pilotage de la communauté étudiante autour des technologies et du développement. Coordination des activités du club, organisation d’événements, rencontres et initiatives visant à encourager le partage de connaissances et l’apprentissage collaboratif.',
    photos: [
      gdsc1,
    ],
  },
  {
    id: 8,
    title: 'Autres événements & formations',
    organization: 'ENSA Oujda & Communautés technologiques',
    role: 'Participant & Créateur de supports Media Design',
    category: 'Formation • Networking • Créativité',
    icon: faBookOpen,
    description:
      'Participation à différents séminaires, conférences et formations dans les domaines du numérique, de l’innovation et du développement personnel. Exploration de nouvelles compétences en communication visuelle, créativité et conception de supports graphiques.',
    photos: [
      events1,
      events2,
      events3,
      events4,
      events5,
      events6,
      events7,
      events8,
      events9,
      events10,
      events11,
      events12,
      events13,
    ],
  },
  {
    id: 9,
    title: 'Initiative Fatihat Nour',
    organization: 'Fatihat Nour – Initiative culturelle et pédagogique',
    role: 'Formateur bénévole',
    category: 'Transmission • Éducation • Bénévolat',
    icon: faChalkboardTeacher,
    description:
      'Contribution à une initiative pédagogique bénévole à travers la transmission de connaissances en algèbre et en architecture des ordinateurs, avec une volonté de rendre les notions scientifiques et informatiques accessibles aux apprenants.',
    photos: [
      nour1,
      nour2,
      nour3,
      nour4,
    ],
  },
]

// ============================================
// CARTE DES ACTIVITÉS
// ============================================

const ActivityCard = ({ activity }) => {
  const [currentPhoto, setCurrentPhoto] = useState(0)

  const photos = activity.photos || []

  useEffect(() => {
    if (photos.length <= 1) return undefined

    const interval = setInterval(() => {
      setCurrentPhoto((previous) => (previous + 1) % photos.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [photos.length])

  const previousPhoto = () => {
    setCurrentPhoto((previous) =>
      (previous - 1 + photos.length) % photos.length
    )
  }

  const nextPhoto = () => {
    setCurrentPhoto((previous) =>
      (previous + 1) % photos.length
    )
  }

  return (
    <article className="activity-card">
      <div className="activity-image">
        {photos.length > 0 ? (
          <img
            key={photos[currentPhoto]}
            src={photos[currentPhoto]}
            alt={`${activity.title} – photo ${currentPhoto + 1}`}
            loading="lazy"
          />
        ) : (
          <div className="activity-no-image">
            <FontAwesomeIcon icon={activity.icon} />
            <span>Photos à ajouter</span>
          </div>
        )}

        <span className="activity-category">
          {activity.category}
        </span>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              className="gallery-arrow gallery-previous"
              onClick={previousPhoto}
              aria-label="Photo précédente"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>

            <button
              type="button"
              className="gallery-arrow gallery-next"
              onClick={nextPhoto}
              aria-label="Photo suivante"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>

            <div className="gallery-pagination">
              {photos.map((photo, index) => (
                <button
                  type="button"
                  key={photo}
                  className={index === currentPhoto ? 'active' : ''}
                  onClick={() => setCurrentPhoto(index)}
                  aria-label={`Afficher la photo ${index + 1}`}
                />
              ))}
            </div>

            <span className="gallery-counter">
              {String(currentPhoto + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
          </>
        )}
      </div>

      <div className="activity-content">
        <div className="activity-icon">
          <FontAwesomeIcon icon={activity.icon} />
        </div>

        <span className="activity-role">{activity.role}</span>

        <h3>{activity.title}</h3>
        <h4>{activity.organization}</h4>
        <p>{activity.description}</p>
      </div>
    </article>
  )
}

// ============================================
// PAGE PARCOURS ACADÉMIQUE
// ============================================

const Projects = () => {
  const pageArray = 'Parcours Académique'.split('')
  const [letterClass, setLetterClass] = useState('text-animate')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container projects-page parcours-page">
        <h1 className="parcours-title">
          &nbsp;&nbsp;&nbsp;<AnimatedLetters
            letterClass={letterClass}
            strArray={pageArray}
            idx={15}
          />
        </h1>

        <div className="parcours-intro">
          <p>
            Découvrez mon parcours académique, mes projets universitaires, mes
            certifications et mes engagements associatifs. Un parcours construit
            autour du développement informatique, de la digitalisation, de
            l’intelligence artificielle et du partage de connaissances.
          </p>

          <div className="parcours-summary">
            <div className="summary-item">
              <FontAwesomeIcon icon={faGraduationCap} />
              <span>Formation d’ingénieur</span>
            </div>

            <div className="summary-item">
              <FontAwesomeIcon icon={faCode} />
              <span>Projets académiques</span>
            </div>

            <div className="summary-item">
              <FontAwesomeIcon icon={faUsers} />
              <span>Engagement étudiant</span>
            </div>
          </div>
        </div>

        <div className="parcours-container">

          {/* FORMATION & ÉDUCATION */}
          <section className="parcours-section" id="formation">
            <h2 className="section-title">
              <FontAwesomeIcon icon={faGraduationCap} />
              Formation & Éducation
            </h2>

            <div className="education-timeline">
              {education.map((item) => (
                <article className="education-card" key={item.id}>
                  <div className="timeline-marker">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>

                  <div className="education-content">
                    <div className="education-meta">
                      <span className="education-date">{item.date}</span>
                      <span className="education-location">
                        {item.location}
                      </span>
                    </div>

                    <h3>{item.title}</h3>
                    <h4>{item.institution}</h4>
                    <p>{item.description}</p>

                    <a
                      className="document-link"
                      href={item.document}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FontAwesomeIcon icon={faExternalLinkAlt} />
                      {item.diploma}
                    </a>

                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

                    <a
                      className="program-link"
                      href={item.Program}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FontAwesomeIcon icon={faExternalLinkAlt} />
                      Programme
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PROJETS ACADÉMIQUES */}
          <section className="parcours-section" id="projets-academiques">
            <h2 className="section-title">
              <FontAwesomeIcon icon={faCode} />
              Projets académiques
            </h2>

            <p className="section-intro">
              Des réalisations universitaires illustrant mes compétences
              en développement logiciel, applications web et mobiles,
              plateformes métiers et algorithmique.
            </p>

            <div className="academic-projects">
              {academicProjects.map((project, index) => (
                <article className="academic-project-card" key={project.id}>
                  <div className="academic-project-top">
                    <span className="project-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="project-category">
                      {project.category}
                    </span>

                    <span className="project-year">{project.year}</span>
                  </div>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-achievements">
                    <h4>Réalisations</h4>

                    <ul>
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  {/* RESSOURCES DU PROJET */}
                  <div className="project-resources">
                    <h5>Ressources du projet</h5>

                    <div className="resource-links">
                      {resourceItems.map((resource) => {
                        const url = project.resources?.[resource.key]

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
                              icon={faExternalLinkAlt}
                              className="resource-external-icon"
                            />
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* CERTIFICATIONS */}
          <section className="parcours-section" id="certifications">
            <h2 className="section-title">
              <FontAwesomeIcon icon={faCertificate} />
              Certifications
            </h2>

            <p className="section-intro">
              Des certifications complémentaires en développement web,
              développement logiciel et analyse des données.
            </p>

            <div className="certifications-carousel">
              &nbsp;&nbsp;
              {certifications.map((certification) => (
                <a
                  className="certification-card"
                  key={certification.id}
                  href={certification.document}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Consulter ${certification.provider} – ${certification.title}`}
                >
                  <div className="certification-image">
                    <img
                      src={certification.image}
                      alt={`Certificat ${certification.provider}`}
                      loading="lazy"
                    />
                  </div>

                  <div className="certification-info">
                    <span className="certification-provider">
                      {certification.provider}
                    </span>

                    <h3>{certification.title}</h3>
                    <p>{certification.subtitle}</p>

                    <span className="certification-view">
                      Consulter <FontAwesomeIcon icon={faExternalLinkAlt} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* LANGUES */}
          <section className="parcours-section" id="langues">
            <h2 className="section-title">
              <FontAwesomeIcon icon={faLanguage} />
              Langues
            </h2>

            <div className="languages-grid">
              {languages.map((language) => (
                <article className="language-card" key={language.id}>
                  <div className="language-card-top">
                    <div className="language-symbol">
                      {language.symbol}
                    </div>

                    <div className="language-identity">
                      <h3>{language.name}</h3>
                      <span>
                        {language.native
                          ? 'Langue maternelle'
                          : 'Langue étrangère'}
                      </span>
                    </div>

                    <div className="language-level-badge">
                      {language.level}
                    </div>
                  </div>

                  <div className="language-card-footer">
                    <span className="language-description">
                      {language.description}
                    </span>

                    {language.document && (
                      <a
                        href={language.document}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="language-document"
                      >
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                        Certificat TCF
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ACTIVITÉS PARASCOLAIRES */}
          <section className="parcours-section" id="activites">
            <h2 className="section-title">
              <FontAwesomeIcon icon={faUsers} />
              Engagements & Vie associative
            </h2>

            <p className="section-intro">
              Un parcours marqué par l'engagement associatif, la créativité,
              le partage de connaissances et la participation à des projets
              collectifs et événements étudiants.
            </p>

            <div className="activities-gallery">
              {activities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                />
              ))}
            </div>
          </section>

        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Projects
