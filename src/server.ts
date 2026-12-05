import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { envData } from './app/config'
import { router } from './app/router'
import { globalErrorHandler } from './app/middleware/globalError'
import { notFound } from './app/middleware/notFound'

export const app = express()

// const corsOptions: cors.CorsOptions = {
//   origin: (origin, callback) => {
//     const allowedOrigins = [
//       'http://localhost:4001',
//       'http://localhost:3000'
//     ]

//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true)  // ✅ Allow
//     } else {
//       callback(new Error('CORS Error: sorry for response due to suspecius url call'))  // ❌ Block
//     }
//   },
//   methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization'],
//   credentials: true,
// }

// app.use(cors(corsOptions))
app.use(express.json())
app.use('/api/v1', router)


async function main() {
    await mongoose.connect(envData.databaseUrl as string);

  if (envData.mode !== 'production') {
    app.listen(envData.port, () => {
      console.log(`Server running on port ${envData.port}`)
    })
  }
}


app.use(globalErrorHandler)
app.use(notFound)


main()

export default app


 