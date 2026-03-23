import { app } from './app.js'
import { env } from '../config/env.js'

app.listen(env.PORT, () => {
  console.log(`DailyDeen backend is running on port ${env.PORT}`)
})
