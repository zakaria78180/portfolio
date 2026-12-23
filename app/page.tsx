import { Portfolio } from '@/components/portfolio'
import { getPortfolioContent } from '@/lib/cms'

export default async function Page() {
  const content = await getPortfolioContent()
  return <Portfolio content={content} />
}
