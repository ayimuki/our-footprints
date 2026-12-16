# Multi-trip database projection

In the existing private Apps Script project, add all-trip-projection.gs as a new script file. Run installAllTripProjection once. It replaces the prior projection trigger but keeps the original doPost, State and family key untouched. Requires existing DB_ID and readState. Do not deploy a new public endpoint. Check SyncLog for PROJECTED and verify each trip_id. This is a derived index; the full State snapshot remains authoritative. The script has not been installed or run against the real spreadsheet from GitHub.
