import registerProperties from './register-properties'
import type { App } from 'vue'

export default function globalRegister(app: App) {
  registerProperties(app)
}
