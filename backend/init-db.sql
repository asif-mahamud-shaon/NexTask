-- Create database if it doesn't exist
SELECT 'CREATE DATABASE nextask_db'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'nextask_db')\gexec

-- Connect to the database
\c nextask_db

-- Database is ready for Prisma migrations


