const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up database...\n');

// Check if PostgreSQL is available
try {
  execSync('psql --version', { stdio: 'ignore' });
  console.log('✅ PostgreSQL found\n');
} catch (error) {
  console.log('⚠️  PostgreSQL not found in PATH');
  console.log('Please ensure PostgreSQL is installed and running.\n');
  process.exit(1);
}

// Create .env if it doesn't exist
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  const envContent = `DATABASE_URL="postgresql://postgres:1234@localhost:5432/nextask_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-in-production-$(Date.now())"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production-$(Date.now())"
PORT=5000
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env file\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Try to create database
try {
  console.log('📦 Creating database...');
  execSync('psql -U postgres -c "CREATE DATABASE nextask_db"', { stdio: 'ignore' });
  console.log('✅ Database created\n');
} catch (error) {
  // Database might already exist, which is fine
  try {
    execSync('psql -U postgres -d nextask_db -c "SELECT 1"', { stdio: 'ignore' });
    console.log('✅ Database already exists\n');
  } catch (err) {
    console.log('⚠️  Could not create or access database');
    console.log('Please create the database manually:');
    console.log('  psql -U postgres -c "CREATE DATABASE nextask_db"\n');
  }
}

console.log('✅ Database setup complete!');
console.log('Next: Run "npm run setup" in the backend directory\n');


