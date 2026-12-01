import { PrismaMariaDb } from '@prisma/adapter-mariadb';

// Cria o adapter MariaDB/MySQL a partir da DATABASE_URL.
// Bancos gerenciados (TiDB Cloud, Aiven) exigem TLS: com DATABASE_SSL=true a conexão
// é aberta com SSL e validação do certificado. Sem a variável, o comportamento local não muda.
export function createMariaDbAdapter(databaseUrl: string): PrismaMariaDb {
  if (process.env.DATABASE_SSL !== 'true') {
    return new PrismaMariaDb(databaseUrl);
  }
  const url = new URL(databaseUrl);
  return new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ''),
    ssl: { rejectUnauthorized: true },
  });
}
