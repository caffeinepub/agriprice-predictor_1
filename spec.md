# AgriPrice Predictor

## Current State
New project with empty backend and no frontend.

## Requested Changes (Diff)

### Add
- Commodity price data store (historical prices for 10+ agri-horticultural commodities)
- Price prediction engine using moving average + linear regression trend in Motoko
- Market sentiment analysis based on price momentum
- Watchlist management (add/remove commodities)
- Model performance metrics (MAPE, R², RMSE computed from historical data)
- Market drivers data (weather impact, supply, demand indicators)
- Frontend dashboard: hero section, commodity filter chips, main price trend chart, forecast overlay
- Stat tiles: current price, 7-day forecast, prediction confidence, market sentiment
- Watchlist sidebar, commodity news feed, upcoming trends bar charts
- Model accuracy metrics panel with gauge visualization

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Define commodity types with historical price series (last 30 days)
2. Backend: Implement simple linear regression + moving average for 7-day price prediction
3. Backend: Compute confidence score from R² of regression fit
4. Backend: Return market sentiment (bullish/bearish/neutral) based on price slope
5. Backend: Watchlist per anonymous session (store commodity IDs)
6. Backend: Return model performance metrics (MAPE, RMSE, R²)
7. Frontend: Dashboard layout with nav, hero, filter chips, main commodity card
8. Frontend: Recharts-based candlestick/line chart with forecast band overlay
9. Frontend: Stat tiles, watchlist sidebar, market drivers, upcoming trends
10. Frontend: Model performance metrics panel with semicircle gauge
