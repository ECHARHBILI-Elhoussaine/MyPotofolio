
import { useEffect } from 'react'

import TagCloud from 'TagCloud'

const WordCloud = () => {
  const container = '.content'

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

  const options = {
    radius: 300,
    maxSpeed: 'fast',
    initSpeed: 'fast',
    direction: 135,
    keep: true,
  }

  useEffect(() => {
    TagCloud(container, texts, options)
  }, [])

  return (
    <div className="main">
      <span className="content"></span>
    </div>
  )
}

export default WordCloud
