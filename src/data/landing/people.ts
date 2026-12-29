import { image } from './assets';
import type { Who } from './types';

const wall = (a: string, b: string, c: string) => `linear-gradient(90deg,${a},${b} 40%,${c})`;

export interface PersonStage {
  src: string;
  /** The studio wall behind this photo, so the photo edge disappears into it. */
  wall: string;
  /** Height of the soft edge used while this layer is being revealed. */
  feather: number;
}

export interface Person {
  /** Photo width / height. */
  ratio: number;
  /** Where the face sits across the photo, 0–1. */
  centre: number;
  alt: string;
  stages: PersonStage[];
}

export const PEOPLE: Record<Who, Person> = {
  him: {
    ratio: 1400 / 788,
    centre: 0.495,
    alt: 'A man in a dark T-shirt, then with a new haircut, beard, glasses and outfit',
    stages: [
      { src: image('male-style-before.webp'), wall: wall('#5e728d', '#6e829b', '#627691'), feather: 0.2 },
      { src: image('stages/male-01-hair.webp'), wall: wall('#6b7c99', '#7788a4', '#6c7d9b'), feather: 0.2 },
      { src: image('stages/male-02-beard.webp'), wall: wall('#7285a5', '#7a8dab', '#6b7f9e'), feather: 0.2 },
      { src: image('stages/male-03-glasses.webp'), wall: wall('#7283a1', '#7c8fa9', '#7384a2'), feather: 0.2 },
      { src: image('stages/male-04-outfit.webp'), wall: wall('#577089', '#697f97', '#5c718c'), feather: 0.2 },
      { src: image('male-style-after.webp'), wall: wall('#53677e', '#647a91', '#576b84'), feather: 0.2 },
    ],
  },
  her: {
    ratio: 960 / 620,
    centre: 0.575,
    alt: 'A woman in a black T-shirt, then in white linen with sunglasses',
    stages: [
      { src: image('hero-film-before.webp'), wall: wall('#5b7486', '#6a8295', '#6d8598'), feather: 0.2 },
      { src: image('stages/female-01-hair.webp'), wall: wall('#678194', '#718b9f', '#738fa3'), feather: 0.2 },
      { src: image('stages/female-02-glasses.webp'), wall: wall('#6b87a0', '#768fa8', '#718ba3'), feather: 0.2 },
      { src: image('stages/female-03-outfit.webp'), wall: wall('#587388', '#688299', '#6a859a'), feather: 0.02 },
      { src: image('hero-film-after.webp'), wall: wall('#4d657a', '#607b8c', '#627e8f'), feather: 0.2 },
    ],
  },
};

export const HERO_FILM = image('hero-before-after.mp4');
