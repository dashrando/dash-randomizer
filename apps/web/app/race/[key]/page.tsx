import { getSeedData, saveSeedData } from '@/lib/seed-data';
import { hashToParams } from '@/lib/settings';
import { encodeSeed } from 'core';
import { generateSeed } from 'core/data';
import { redirect } from 'next/navigation'

export async function generateMetadata(props: { params : Promise<{ key: string }>}) {
  const params = await props.params;
  return {
    title: `DASH Randomizer Race`,
    description: params.key
  }
}

export default async function RaceSeedPage(props: { params: Promise<{ key: string }> }) {
  const params = await props.params;
  const data = await getSeedData(params.key, false)
  if (data === null) {
    const legacyData = await getSeedData(params.key, true)
    if (legacyData === null) {
      return <>Could not find race seed: {params.key}</>
    }
    const seedParams = hashToParams(legacyData.hash)
    const graph = generateSeed(seedParams.seed, seedParams.settings, seedParams.options)
    const encoded = encodeSeed(seedParams, graph)
    await saveSeedData(params.key, encoded, legacyData.mystery, true, false, false);
  }
  redirect(`/seed/${params.key}`);
  return <></>
}