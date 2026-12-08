import { dbConfigured } from '@/lib/db'
import { seedAskRoallaRoutePhrases, seedAskRoallaSources } from '@/lib/ask-roalla-seed'
import {
  listAskRoallaRoutePhrases,
  listAskRoallaSources,
  listAskRoallaUnresolved,
} from '@/lib/ask-roalla-store'

export async function loadAskRoallaAdminData() {
  const databaseReady = dbConfigured()
  const [sources, routes, misses] = await Promise.all([
    databaseReady ? listAskRoallaSources() : Promise.resolve(seedAskRoallaSources),
    databaseReady ? listAskRoallaRoutePhrases() : Promise.resolve(seedAskRoallaRoutePhrases),
    databaseReady ? listAskRoallaUnresolved() : Promise.resolve([]),
  ])
  return { databaseReady, sources, routes, misses }
}
