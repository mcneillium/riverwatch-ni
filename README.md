# Riverwatch NI

River levels and an experimental 24 hour outlook for nine Northern Ireland rivers, as a phone app that installs from the browser and works offline.

**Open the app:** https://mcneillium.github.io/riverwatch-ni/
**Case study:** https://mcneillium.github.io/riverwatch-ni/case-study.html

## What it does
- Shows each river's current level against its own high marks, and the likely range 1, 3, 6, 12 and 24 hours ahead.
- Explains how reliable the outlook was on each river in an honest test (trained before January 2024, scored on 2024 to 2026 using the rain forecast issued the day before).

## How it works
Gradient-boosted quantile models (scikit-learn) and an LSTM (PyTorch), averaged, using recent levels, upstream gauges, past rain, a wetness index and Met Office and ECMWF rain forecasts blended 50/50. On the test it removed 45 to 55% of the error of assuming the river stays where it is, 24 hours ahead. Full write-up in the case study.

This repository holds the published app only. The site is refreshed by hand a few times a day.

## Not a flood warning
An experimental outlook. Readings are provisional. For flooding, call the Flooding Incident Line on 0300 2000 100.

## Credits
Contains DfI Rivers data, Open Government Licence v3.0. Weather data by Open-Meteo.com (CC BY 4.0), from Met Office and ECMWF models.
