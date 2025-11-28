-- Fix PostgreSQL permissions for blog_admin user
-- Run this as postgres superuser

-- Connect to blog_cms database first
\c blog_cms

-- Grant permissions to blog_admin
GRANT ALL PRIVILEGES ON SCHEMA public TO blog_admin;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO blog_admin;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO blog_admin;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO blog_admin;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO blog_admin;

-- Grant database ownership (alternative solution)
ALTER DATABASE blog_cms OWNER TO blog_admin;
