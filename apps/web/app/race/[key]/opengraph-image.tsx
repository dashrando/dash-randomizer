import { getSeedData } from '@/lib/seed-data'
import { getErrorImage, getSeedImage } from '@/app/seed/[seed]/opengraph-image'

export const runtime = 'nodejs'

export default async function Image(props: { params: Promise<{ key: string }> }) {
  const params = await props.params
  const data = await getSeedData(params.key, true)
  if (!data) {
    return getErrorImage(params.key)
  }
  return await getSeedImage(data)
}
