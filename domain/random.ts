/** Utilitário de sorteio usado pelo domain e pela camada de aplicação. */

export function randomIntBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFloatBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}
