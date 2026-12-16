# SalMax website draft

Standalone draft for a new salmax.de. It is not part of the MealScan app and is meant to be deployed on its own.

The folder is listed in the MealScan `.gitignore` so it does not land in MealScan commits.

## Preview

From this folder:

```bash
python3 -m http.server 8090
```

Then open http://127.0.0.1:8090

## What the draft argues

SalMax speaks to the employer. The worked example is a cost-neutral pay conversion: purchasing power before €2,232.46, after €2,397.50. The difference is the meal allowance €92.04, a phone allowance €60, and the recreation allowance €13 a month (€156 a year).

The service fee is at most €25 per employee per month. The benefit card, meal vouchers, and MealScan are included. A checks-only example is €6. Advice on benefits is included when those benefits are bought through SalMax. Support is a person on the phone, not AI.

There is no “from €0.90” price and no separate 9-euro model.

## Number sources

- Worked example: colleague review, Zusatzbeitrag 2.9%. Do not republish the older TK 1.2% net figures.
- Meal statutory values in the example stay at the 2026 rates (12 × €7.67 = €92.04) until that example is recalculated.
- The card’s own caps (internet allowance up to €50, recreation up to €416 a year) are product limits, not the sample lines.
- Company facts: salmax.de impressum
4. Name the pension partner, or leave bAV as a structure only (current draft).
5. Paper meal-voucher price, if it should be public.
6. Legal review of claims, impressum, and privacy. The privacy page is a draft, not the live salmax.de policy.
7. Replace the wordmark with the real logo. The live logo URL returned 403 during the build.
8. Connect the contact form to a real inbox or calendar. It currently opens a mailto.
9. Google Fonts is loaded from Google. Host the files locally before launch if that request should not happen.

## Pages

Home, models, benefits, prices, team calculator, process, FAQ, contact, impressum, privacy.
