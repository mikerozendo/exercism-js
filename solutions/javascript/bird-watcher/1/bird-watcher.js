// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Calculates the total bird count.
 *
 * @param {number[]} birdsPerDay
 * @returns {number} total bird count
 */
export function totalBirdCount(birdsPerDay) {
  let totalAmount = 0;

  for (let i = 0; i < birdsPerDay.length; i++) {
    totalAmount += birdsPerDay[i];
  }

  return totalAmount;
}

/**
 * Calculates the total number of birds seen in a specific week.
 *
 * @param {number[]} birdsPerDay
 * @param {number} week
 * @returns {number} birds counted in the given week
 */
export function birdsInWeek(birdsPerDay, week) {

  console.log(`${birdsPerDay} ${week}`)
  let isAfterFirstWeek = week > 1;

  let indexer = isAfterFirstWeek ? (week - 1) * 7 : 0;
  let delimiter = isAfterFirstWeek ? week * 7 - 1 : 6;
  
  let weekTotalAmount = 0;

  for (indexer; indexer <= delimiter; indexer++) {
    weekTotalAmount += birdsPerDay[indexer];
  }

  return weekTotalAmount;
}


/**
 * Fixes the counting mistake by increasing the bird count
 * by one for every second day.
 *
 * @param {number[]} birdsPerDay
 * @returns {void} should not return anything
 */
export function fixBirdCountLog(birdsPerDay) {
  for (let index = 0; index < birdsPerDay.length; index++) {
    if(index % 2 === 0)
      birdsPerDay[index] = birdsPerDay[index] + 1;
  }
}
