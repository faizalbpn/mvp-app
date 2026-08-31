-- rollback for initial migration
DROP TRIGGER IF EXISTS set_geom ON reports;
DROP FUNCTION IF EXISTS reports_geom_trigger();
DROP TABLE IF EXISTS reports;
DROP TABLE IF EXISTS users;
-- extension kept intentionally; remove if desired
-- DROP EXTENSION IF EXISTS postgis;
