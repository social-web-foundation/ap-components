import { neostandard } from 'neostandard'

export default [
  { ignores: ['**/node_modules/**', 'dist/'] },
  ...neostandard({ env: ['browser', 'mocha'] })
]
