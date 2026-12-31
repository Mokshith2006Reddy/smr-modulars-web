export type RoomId =
  | 'living'
  | 'kitchen'
  | 'bedroom'
  | 'wardrobe'
  | 'dining'
  | 'tv'
  | 'apartment';

export type KitchenLayoutType = 'L-Shaped' | 'U-Shaped' | 'Parallel' | 'Island' | 'Straight';
export type WardrobeTypeOption = 'Sliding' | 'Hinged' | 'Walk-In';
export type LightingStyleOption = 'morning' | 'golden' | 'evening';

export interface ShowroomConfig {
  room: RoomId;
  wallColor: string;
  sofaFabric: string;
  floorColor: string;
  tvFinish: string;
  woodPanel: string;
  lightingStyle: LightingStyleOption;
  kitchenLayout: KitchenLayoutType;
  cabinetColor: string;
  cabinetFinish: 'Acrylic Gloss' | 'Matte Mica' | 'Satin Veneer';
  countertop: string;
  backsplash: string;
  hardwareColor: string;
  wardrobeType: WardrobeTypeOption;
  doorStyle: 'Bronze Tinted Glass' | 'Fluted Timber + Mirror' | 'Two-Tone Matte Mica';
  wardrobeFinish: string;
}

export const DEFAULT_SHOWROOM_CONFIG: ShowroomConfig = {
  room: 'living',
  wallColor: '#F3EDE2',
  sofaFabric: '#F4EFE6',
  floorColor: '#EFE9DD',
  tvFinish: '#5C4332',
  woodPanel: '#8E5D33',
  lightingStyle: 'golden',
  kitchenLayout: 'L-Shaped',
  cabinetColor: '#8E5D33',
  cabinetFinish: 'Acrylic Gloss',
  countertop: '#F9F8F5',
  backsplash: '#EDE8DC',
  hardwareColor: '#D4A853',
  wardrobeType: 'Sliding',
  doorStyle: 'Bronze Tinted Glass',
  wardrobeFinish: '#5C4332',
};
