import { cookies } from 'next/headers'

export async function isAgeVerified(): Promise<boolean> {
  const store = await cookies()
  return store.get('age_verified')?.value === '1'
}

export async function hasWaifuversePass(): Promise<boolean> {
  const store = await cookies()
  return store.get('waifuverse_pass')?.value === '1'
}
