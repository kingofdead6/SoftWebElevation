import React from 'react'
import ProjectsOverview from '../../components/Projects/ProjectsOverview'
import ProjectsShowcase from '../../components/Projects/ProjectsShowcase'
import CallToAction from '../../components/Home/CallToAction'
import { useLang } from '../../components/context/useLang'
import { usePageTitle } from '../../components/ui/usePageTitle'

const ProjectsPage = () => {
  const { t } = useLang()
  usePageTitle(t.navbar.projects)

  return (
    <>
      <ProjectsOverview />
      <ProjectsShowcase />
      <CallToAction />
    </>
  )
}

export default ProjectsPage
