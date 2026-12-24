/** Every visible word lives here, apart from captions. Lines marked (brief) are verbatim from the handoff. */
export const COPY = {
  label: 'ILLUSTRATIVE FICTIONAL COMPOSITE',
  message: 'I can’t come to work today.',                                   // (brief)
  opening: ['ONE PAY CHEQUE.', 'THE WHOLE HOUSEHOLD.'],                     // (brief)
  budget: 'Household budget', income: 'Income',
  bills: ['Mortgage', 'Childcare', 'Groceries'],                           // (brief)
  due: 'DUE',
  covers: ['Income protection', 'Life cover', 'Disability cover'],          // (brief)
  risks: ['Can’t work, covered disability', 'If the insured person dies', 'Depends on policy terms'],
  planning: 'Family plan',
  endCard: ['If one income', 'supports your family,', 'review the gap.'],   // (brief)
  cta: 'Review your family’s protection.',                                  // (brief)
} as const;
