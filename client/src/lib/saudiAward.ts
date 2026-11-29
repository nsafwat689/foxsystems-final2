/**
 * Saudi end-of-service award, Labor Law Articles 84 and 85.
 *
 * Kept out of the component so the band boundaries can be tested. They are the
 * part that is easy to get wrong: Article 85 gives the third for service "not
 * less than two consecutive years and not more than five years" and the two
 * thirds for service "in excess of five successive years but less than ten",
 * so five years exactly is a third, not two thirds. Reading those two bands as
 * 2-to-under-5 and 5-to-under-10 doubles the award for anyone who leaves on
 * their fifth anniversary, which is a common resignation date.
 */

/** Article 84: half a month per year for the first five, a full month after. */
export function article84Award(years: number, monthlyWage: number): number {
  const wage = Math.max(0, monthlyWage);
  const firstFive = Math.min(Math.max(0, years), 5);
  const beyond = Math.max(0, years - 5);
  return firstFive * 0.5 * wage + beyond * wage;
}

/** Article 85: the fraction of the Article 84 award a resigning worker keeps. */
export function article85Factor(years: number): number {
  if (years < 2) return 0;
  if (years <= 5) return 1 / 3;
  if (years < 10) return 2 / 3;
  return 1;
}
