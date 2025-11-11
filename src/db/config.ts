import sql from 'mssql'
import dotenv from 'dotenv'
import assert from 'assert'

dotenv.config() // Load environment variables

// Destructure environment variables
const {
  SQL_USER,
  SQL_PASSWORD,
  SQL_SERVER,
  SQL_PORT,
  SQL_DB,
  NODE_ENV,
} = process.env

// Validate environment variables
assert(SQL_USER, '❌ SQL_USER is not defined in environment variables')
assert(SQL_PASSWORD, '❌ SQL_PASSWORD is not defined in environment variables')
assert(SQL_SERVER, '❌ SQL_SERVER is not defined in environment variables')
assert(SQL_PORT, '❌ SQL_PORT is not defined in environment variables')
assert(SQL_DB, '❌ SQL_DB is not defined in environment variables')

// ------------------ ⚙️ Database Configuration ------------------

export const Config = {
  // Local SQL Server (for development)
  localConfig: {
    user: SQL_USER,
    password: SQL_PASSWORD,
    server: SQL_SERVER,
    database: SQL_DB,
    port: parseInt(SQL_PORT || '1433'),
    connectionTimeout: 15000,
    requestTimeout: 15000,
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },
    options: {
      encrypt: false,
      trustServerCertificate: true,
      enableArithAbort: true,
    },
  },

  // Azure SQL Server (for production)
  azureConfig: {
    user: SQL_USER,
    password: SQL_PASSWORD,
    server: SQL_SERVER,
    database: SQL_DB,
    port: parseInt(SQL_PORT || '1433'),
    connectionTimeout: 30000,
    requestTimeout: 30000,
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },
    options: {
      encrypt: true,
      trustServerCertificate: false,
      enableArithAbort: true,
    },
  },
}

// ------------------ 🧩 Connection Pool Logic ------------------

let globalPool: sql.ConnectionPool | null = null

/**
 * Initialize and return a shared database connection pool.
 * Chooses Azure in production, local SQL Server in development.
 */
const initDatabaseConnection = async (): Promise<sql.ConnectionPool> => {
  if (globalPool && globalPool.connected) {
    console.log('🔄 Using existing database connection')
    return globalPool
  }

  try {
    const isProduction = NODE_ENV === 'production'
    const config = isProduction ? Config.azureConfig : Config.localConfig

    console.log(`🧠 Connecting to database server: ${config.server}`)
    console.log(`🌍 Environment: ${isProduction ? 'Production (Azure)' : 'Development (Local)'}`)

    globalPool = await sql.connect(config)
    console.log('✅ Connected to SQL Server successfully!')

    return globalPool
  } catch (error) {
    console.error('❌ Database connection failed!')
    console.error(error)

    console.error('\n--- Debug Info ---')
    console.error(`SQL_SERVER: ${SQL_SERVER}`)
    console.error(`SQL_DB: ${SQL_DB}`)
    console.error(`SQL_USER: ${SQL_USER}`)
    console.error(`NODE_ENV: ${NODE_ENV}`)
    console.error('-------------------\n')

    throw error
  }
}

/**
 * Return the active connection pool if initialized.
 */
export const getDbPool = (): sql.ConnectionPool => {
  if (!globalPool || !globalPool.connected) {
    throw new Error('❌ Database not connected. Call initDatabaseConnection() first.')
  }
  return globalPool
}

export default initDatabaseConnection
