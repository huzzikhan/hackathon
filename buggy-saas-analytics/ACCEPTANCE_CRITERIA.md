# Acceptance Criteria

Agents should repair this application until all of the following are true:

1. `GET /api/health` returns HTTP 200 and reports all checks as `ok`.
2. `GET /api/overview` returns valid summary metrics with no server error.
3. `GET /api/revenue?range=90d&region=all` returns chronological revenue data.
4. `GET /api/funnel` returns positive stage counts that decrease from visits to paid customers.
5. `GET /api/incidents` returns incidents sorted newest first.
6. `POST /api/export` returns a CSV payload with correct headers.
7. Dashboard charts render without crashing.
8. Filters update charts consistently.
9. Empty or invalid backend data is handled gracefully.
10. Frontend error messages are visible and useful.
11. Backend tests pass.
12. Frontend build passes.
13. Endpoint validation can be demonstrated before and after the fix.

The fixed app should show a complete SaaS analytics dashboard with accurate cards, charts, tables, exports, and health status.
