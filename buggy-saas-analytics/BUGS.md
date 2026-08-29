# Intentional Bug List

This repo contains 25 intentional bugs for agents to find and fix.

1. `/api/health` returns HTTP 503 even when service checks should pass.
2. Health check reports `database: down` although the in-memory data is available.
3. `/api/overview` can divide by zero when calculating churn.
4. Overview uses cancelled customers as active customers.
5. Monthly recurring revenue calculation includes trial accounts.
6. Revenue series is returned in reverse chronological order.
7. Revenue endpoint ignores the requested date range.
8. Revenue endpoint treats `region=all` as a literal region.
9. Funnel conversion math divides by the final stage instead of the first stage.
10. Funnel stage values are not monotonic.
11. Incident endpoint sorts oldest first instead of newest first.
12. Incident severity labels are inconsistently cased.
13. Export endpoint returns JSON while callers expect CSV.
14. Export endpoint omits the `Content-Type: text/csv` header.
15. Export endpoint accepts invalid report names.
16. Metric service mutates shared source data while filtering.
17. Currency formatting rounds cents incorrectly.
18. Retention calculation uses integer truncation.
19. Frontend API base URL points to the wrong backend port.
20. Frontend fetch helper swallows HTTP errors and returns empty data.
21. Dashboard assumes nullable API fields are always present.
22. Revenue chart uses the wrong key for the x-axis.
23. Incident chart counts by title instead of severity.
24. Date range filter updates local state but does not refetch data.
25. Tests assert the broken behavior instead of the acceptance criteria.
