const K = 32;
const DEFAULT_RATING = 1200;

export function expectedScore(ratingA: number, ratingB: number): number {
  return 1 / (1 + Math.pow(10, (ratingB - ratingA) / 400));
}

export function calculateNewRatings(
  winnerRating: number,
  loserRating: number
): { newWinnerRating: number; newLoserRating: number } {
  const expectedWin = expectedScore(winnerRating, loserRating);
  const expectedLose = expectedScore(loserRating, winnerRating);

  return {
    newWinnerRating: Math.round(winnerRating + K * (1 - expectedWin)),
    newLoserRating: Math.round(loserRating + K * (0 - expectedLose)),
  };
}

export { DEFAULT_RATING };
