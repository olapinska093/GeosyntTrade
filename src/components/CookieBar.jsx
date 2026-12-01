import { useState } from 'react'
import { Link } from 'react-router-dom'

const KEY = 'cookie-accepted'

export default function CookieBar() {
  const [visible, setVisible] = useState(() => !localStorage.getItem(KEY))

  if (!visible) return null

  return (
    <div className="cookie-bar" role="dialog" aria-label="Pliki cookie">
      <p>
        Ta strona wykorzystuje pliki cookie w celu zapewnienia jej prawidłowego działania oraz analizy ruchu. Korzystając z witryny, wyrażasz zgodę na ich użycie zgodnie z naszą{' '}
        <Link to="/polityka-prywatnosci">Polityką Prywatności</Link>.
      </p>
      <button
        type="button"
        className="btn btn-small"
        onClick={() => {
          localStorage.setItem(KEY, '1')
          setVisible(false)
        }}
      >
        Ok
      </button>
    </div>
  )
}
