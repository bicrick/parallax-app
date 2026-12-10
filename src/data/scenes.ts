export type SceneCategory = 'nature' | 'ocean' | 'desert' | 'summer'

export type Scene = {
  id: string
  folder: string
  layers: number[]
  name: string
  category: SceneCategory
  prefix?: string
}

export const scenes: Scene[] = [
  { id: '1', folder: '1', layers: [1, 2, 3, 4], name: 'Meadow Lake', category: 'nature' },
  { id: '2', folder: '2', layers: [1, 2], name: 'Warm Hills', category: 'nature' },
  { id: '3', folder: '3', layers: [1, 2, 3, 4, 5, 6, 7], name: 'Sunset Ridge', category: 'nature' },
  { id: '4', folder: '4', layers: [1, 2, 3, 4, 5, 6], name: 'Forest Edge', category: 'nature' },
  { id: '5', folder: '5', layers: [1, 2, 3, 4, 5, 6], name: 'Flower Field', category: 'nature' },
  { id: '6', folder: '6', layers: [1, 2, 3, 4], name: 'Night Lights', category: 'nature' },
  { id: '7', folder: '7', layers: [1, 2, 3, 4], name: 'Mist Valley', category: 'nature' },
  { id: '8', folder: '8', layers: [1, 2, 3, 4], name: 'Dawn Cliffs', category: 'nature' },

  { id: 'nature1', folder: 'nature_1', layers: [1, 2, 3, 5, 6, 7, 8], name: 'Lake Meadow', category: 'nature' },
  { id: 'nature2', folder: 'nature_2', layers: [1, 2, 3, 4], name: 'Grasslands', category: 'nature' },
  { id: 'nature3', folder: 'nature_3', layers: [1, 2, 3, 4], name: 'Mountain Pass', category: 'nature' },
  { id: 'nature4', folder: 'nature_4', layers: [1, 2, 3, 4], name: 'Forested Meadow', category: 'nature' },
  { id: 'nature5', folder: 'nature_5', layers: [1, 2, 3, 4, 5], name: 'Blossom Field', category: 'nature' },
  { id: 'nature6', folder: 'nature_6', layers: [1, 2, 3], name: 'Aurora Night', category: 'nature' },
  { id: 'nature7', folder: 'nature_7', layers: [1, 2], name: 'Quiet Grove', category: 'nature' },
  { id: 'nature8', folder: 'nature_8', layers: [1], name: 'Open Sky', category: 'nature' },

  { id: 'ocean1', folder: 'ocean background 1', layers: [1, 2, 3, 4, 5], name: 'Bright Ocean', category: 'ocean' },
  { id: 'ocean2', folder: 'ocean background 2', layers: [1, 2, 3, 4, 5], name: 'Sunset Ocean', category: 'ocean' },
  { id: 'ocean3', folder: 'ocean background 3', layers: [1, 2, 3, 4, 5, 6], name: 'Tropical Ocean', category: 'ocean' },
  { id: 'ocean4', folder: 'ocean background 4', layers: [1, 2, 3, 4], name: 'Evening Ocean', category: 'ocean' },

  {
    id: 'desert1',
    folder: 'desert background 1',
    layers: [5, 4, 3, 2, 1],
    prefix: 'Plan-',
    name: 'Golden Dunes',
    category: 'desert',
  },
  {
    id: 'desert2',
    folder: 'desert background 2',
    layers: [6, 5, 4, 3, 2, 1],
    prefix: 'Plan-',
    name: 'Mirage Ridge',
    category: 'desert',
  },
  {
    id: 'desert3',
    folder: 'desert background 3',
    layers: [6, 5, 4, 3, 2, 1],
    prefix: 'Plan-',
    name: 'Canyon Heat',
    category: 'desert',
  },
  {
    id: 'desert4',
    folder: 'desert background 4',
    layers: [6, 5, 4, 3, 2, 1],
    prefix: 'Plan-',
    name: 'Sand Horizon',
    category: 'desert',
  },

  { id: 'summer1', folder: 'summer 1', layers: [1, 2, 3, 4], name: 'Summer Shore', category: 'summer' },
  { id: 'summer2', folder: 'summer 2', layers: [1, 2, 3, 4], name: 'Beach Day', category: 'summer' },
  { id: 'summer3', folder: 'summer 3', layers: [1, 2, 3, 4], name: 'Coastal Breeze', category: 'summer' },
  { id: 'summer4', folder: 'summer 4', layers: [1, 2, 3], name: 'Island Light', category: 'summer' },
  { id: 'summer5', folder: 'summer5', layers: [1, 2, 3, 4], name: 'Palm Cove', category: 'summer' },
  { id: 'summer6', folder: 'summer6', layers: [1, 2, 3, 4, 5], name: 'Lagoon Glow', category: 'summer' },
  { id: 'summer7', folder: 'summer7', layers: [1, 2, 3, 4], name: 'Sea Cliffs', category: 'summer' },
  { id: 'summer8', folder: 'summer8', layers: [1, 2, 3, 4], name: 'Tide Pool', category: 'summer' },
]

export const SCENE_CYCLE_MS = 14000

export function getSceneById(id: string | null | undefined): Scene | null {
  if (id == null || id === '') return null
  return scenes.find((scene) => String(scene.id) === String(id)) ?? null
}

export function getRandomScene(): Scene {
  return scenes[Math.floor(Math.random() * scenes.length)]!
}
