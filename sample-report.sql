-- Reproduce the report totals from the three positions in the sample statement.
WITH holdings(symbol, currency, cost, market_value) AS (
    VALUES
        ('GCM',  'CAD',  559.00,  678.00),
        ('STAR', 'USD', 2444.00, 2725.50),
        ('TTD',  'USD', 5310.45, 6925.60)
)
SELECT
    currency,
    COUNT(*) AS holding_count,
    SUM(cost) AS total_cost,
    SUM(market_value) AS total_market_value,
    SUM(market_value - cost) AS unrealized_gain
FROM holdings
GROUP BY currency
ORDER BY currency;
