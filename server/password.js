// Hasło administratora przechowywane jako hash scrypt (sól losowa, bez jawnego hasła).
// Format: scrypt:<N>:<r>:<p>:<sól hex>:<hash hex>  (bez znaku $, żeby Docker Compose go nie podmieniał)
import crypto from 'node:crypto'

const KEYLEN = 64
const N = 16384
const R = 8
const P = 1

function derive(password, salt, n, r, p) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, KEYLEN, { N: n, r, p, maxmem: 64 * 1024 * 1024 }, (err, key) =>
      err ? reject(err) : resolve(key),
    )
  })
}

export async function hashPassword(password) {
  const salt = crypto.randomBytes(16)
  const key = await derive(password, salt, N, R, P)
  return ['scrypt', N, R, P, salt.toString('hex'), key.toString('hex')].join(':')
}

export async function verifyPassword(password, stored) {
  const parts = String(stored || '').split(':')
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false
  const [, n, r, p, saltHex, hashHex] = parts
  const expected = Buffer.from(hashHex, 'hex')
  const key = await derive(String(password || ''), Buffer.from(saltHex, 'hex'), Number(n), Number(r), Number(p))
  return key.length === expected.length && crypto.timingSafeEqual(key, expected)
}
