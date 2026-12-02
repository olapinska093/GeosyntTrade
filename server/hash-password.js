// Generuje hash hasła administratora.
// Użycie (PowerShell):  node server/hash-password.js
// Program poprosi o hasło i wypisze wartość do wpisania w ADMIN_PASSWORD_HASH (plik .env).
import readline from 'node:readline/promises'
import { stdin, stdout } from 'node:process'
import { hashPassword } from './password.js'

const rl = readline.createInterface({ input: stdin, output: stdout })
const password = await rl.question('Nowe hasło do panelu: ')
rl.close()

if (password.length < 12) {
  console.error('Hasło musi mieć co najmniej 12 znaków.')
  process.exit(1)
}

console.log('\nWpisz to w pliku .env jako ADMIN_PASSWORD_HASH:\n')
console.log(await hashPassword(password))
