import { useEffect, useRef } from 'react'

import TagCloud from 'TagCloud'

const texts = [
  // Digitalisation
  'Digitalisation',
  'Java',
  'JEE',
  'Spring Boot',
  'React.js',
  'Next.js',
  'JavaScript',
  'PHP',
  'Symfony',
  'API REST',
  'Salesforce',
  'Service Cloud',
  'CRM',
  'ERP',

  // Intelligence Artificielle
  'Artificial Intelligence',
  'Gemini API',
  'Generative AI',
  'Machine Learning',
  'Deep Learning',
  'RAG',
  'FastAPI',

  // Automatisation
  'Automation',
  'Flow Builder',
  'Apex',
  'Triggers',
  'Agentforce',
  'LWC',
  'SOQL',
  'Process Automation',
  'API Integration',

  // Data & Decision Support
  'Python',
  'SQL',
  'MySQL',
  'PostgreSQL',
  'Oracle',
  'Power BI',
  'Data Visualization',

  // Tools & Technologies
  'Docker',
  'Kubernetes',
  'Jenkins',
  'Git',
  'GitHub',
  'Linux',
  'Jira',
  'UML',
  'Scrum',
  'CI/CD',
]

const baseOptions = {
  maxSpeed: 'fast',
  initSpeed: 'fast',
  direction: 135,
  keep: true,
}

const MIN_RADIUS = 90
const MAX_RADIUS = 300

// Le rayon de la sphère s'adapte à la largeur disponible.
// On garde ~60px de marge de chaque côté pour les mots qui dépassent.
const getRadius = (width) =>
  Math.max(MIN_RADIUS, Math.min(MAX_RADIUS, Math.floor(width / 2) - 60))

const WordCloud = () => {
  const wrapRef = useRef(null)
  const targetRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const target = targetRef.current

    if (!wrap || !target) return undefined

    let cloud = null
    let currentRadius = 0
    let resizeTimer = null

    const destroyCloud = () => {
      if (cloud && typeof cloud.destroy === 'function') {
        cloud.destroy()
      }
      cloud = null
      target.innerHTML = ''
    }

    const build = () => {
      const radius = getRadius(wrap.clientWidth)

      if (radius === currentRadius) return

      currentRadius = radius
      destroyCloud()
      cloud = TagCloud(target, texts, { ...baseOptions, radius })
    }

    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(build, 200)
    }

    build()
    window.addEventListener('resize', onResize)

    return () => {
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      destroyCloud()
    }
  }, [])

  return (
    <div className="wordcloud" ref={wrapRef}>
      <span className="wordcloud-target" ref={targetRef}></span>
    </div>
  )
}

export default WordCloud