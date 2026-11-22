import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.join(process.cwd(), '.env') })

export const envData = {
    databaseUrl: process.env.DATABASE_URL,
    port : process.env.PORT,
    secretKey : process.env.SECRET_KEY,
    mode : process.env.NODE_ENV,
    email : process.env.EMAIL,
    emailPassword : process.env.EMAIL_PASSWORD
}