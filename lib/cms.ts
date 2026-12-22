import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getPortfolioContent() {
  const [profileEntry, skillEntries, experienceEntries, educationEntries, projectEntries] = await Promise.all([
    cms.getEntry('profile', 'zakaria-azirar'),
    cms.getEntries('skills'),
    cms.getEntries('experience'),
    cms.getEntries('education'),
    cms.getEntries('projects'),
  ])

  if (!profileEntry) {
    throw new Error('Le profil CMS de Zakaria est introuvable.')
  }

  return {
    profile: profileEntry.data,
    skills: skillEntries.filter((entry) => entry.data.status === 'published').sort((a, b) => a.data.order - b.data.order),
    experiences: experienceEntries.filter((entry) => entry.data.status === 'published').sort((a, b) => a.data.order - b.data.order),
    education: educationEntries.filter((entry) => entry.data.status === 'published').sort((a, b) => a.data.order - b.data.order),
    projects: projectEntries.filter((entry) => entry.data.status === 'published').sort((a, b) => a.data.order - b.data.order),
  }
}

export type PortfolioContent = Awaited<ReturnType<typeof getPortfolioContent>>
