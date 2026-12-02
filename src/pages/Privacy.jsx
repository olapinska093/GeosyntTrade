import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

export default function Privacy() {
  return (
    <>
      <PageHero title="Polityka prywatności i plików cookies" />

    <section className="section contact-page">
      <div className="container">

        <p>
          Administratorem danych osobowych jest:<br />
          GEOSYNT-TRADE Sp. z o.o.<br />
          ul. Legionowa 10/208<br />
          15-099 Białystok<br />
          NIP: 542347293
        </p>
        <p>Serwis internetowy: https://geosynt-trade.pl</p>

        <h2>1. Informacje ogólne</h2>
        <p>Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych użytkowników korzystających ze strony internetowej https://geosynt-trade.pl.</p>
        <p>
          Kontakt w sprawach dotyczących danych osobowych:<br />
          e-mail: biuro@geosynt-trade.pl<br />
          tel.: +48 662 176 024
        </p>
        <p>Administrator dokłada szczególnej staranności w celu ochrony interesów osób, których dane dotyczą, a w szczególności zapewnia, że dane osobowe są:</p>
        <ul>
          <li>przetwarzane zgodnie z prawem,</li>
          <li>zbierane dla oznaczonych i zgodnych z prawem celów,</li>
          <li>nieprzetwarzane dalej w sposób niezgodny z tymi celami,</li>
          <li>merytorycznie poprawne i adekwatne w stosunku do celów, w jakich są przetwarzane.</li>
        </ul>

        <h2>2. Podstawa prawna przetwarzania danych</h2>
        <p>Dane osobowe przetwarzane są zgodnie z:</p>
        <ul>
          <li>Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO),</li>
          <li>ustawą o ochronie danych osobowych,</li>
          <li>ustawą o świadczeniu usług drogą elektroniczną.</li>
        </ul>

        <h2>3. Zakres zbierania danych</h2>
        <p>Użytkownik może przekazać dane osobowe poprzez formularz kontaktowy dostępny na stronie. Dane te mogą obejmować:</p>
        <ul>
          <li>imię i nazwisko</li>
          <li>adres e-mail</li>
          <li>numer telefonu</li>
          <li>treść wiadomości</li>
        </ul>
        <p>Podanie danych jest dobrowolne, jednak niezbędne do udzielenia odpowiedzi na zapytanie.</p>
        <h3>Dane zbierane automatycznie</h3>
        <p>Podczas korzystania ze strony mogą być automatycznie zapisywane dane dotyczące wizyty użytkownika, takie jak:</p>
        <ul>
          <li>adres IP</li>
          <li>typ przeglądarki</li>
          <li>system operacyjny</li>
          <li>data i czas wizyty</li>
          <li>odwiedzane podstrony</li>
        </ul>
        <p>Dane te wykorzystywane są wyłącznie do celów statystycznych i administracyjnych.</p>

        <h2>4. Cel przetwarzania danych</h2>
        <p>Dane osobowe przetwarzane są w celu:</p>
        <ul>
          <li>obsługi zapytań przesłanych przez formularz kontaktowy,</li>
          <li>kontaktu z użytkownikiem,</li>
          <li>prowadzenia korespondencji biznesowej,</li>
          <li>zapewnienia prawidłowego działania strony internetowej,</li>
          <li>poprawy funkcjonowania serwisu.</li>
        </ul>
        <p>Podstawą przetwarzania danych jest art. 6 ust. 1 lit. f RODO – uzasadniony interes administratora polegający na obsłudze zapytań użytkowników.</p>

        <h2>5. Odbiorcy danych</h2>
        <p>Dane mogą być przekazywane podmiotom wspierającym obsługę strony internetowej, w szczególności:</p>
        <ul>
          <li>firmom hostingowym,</li>
          <li>dostawcom usług IT,</li>
          <li>podmiotom obsługującym pocztę elektroniczną.</li>
        </ul>
        <p>Podmioty te przetwarzają dane wyłącznie na polecenie administratora.</p>

        <h2>6. Okres przechowywania danych</h2>
        <p>Dane osobowe będą przechowywane przez okres:</p>
        <ul>
          <li>niezbędny do udzielenia odpowiedzi na zapytanie,</li>
          <li>prowadzenia korespondencji z użytkownikiem,</li>
          <li>wynikający z przepisów prawa.</li>
        </ul>

        <h2>7. Prawa użytkownika</h2>
        <p>Każdej osobie, której dane dotyczą, przysługuje prawo do:</p>
        <ul>
          <li>dostępu do swoich danych,</li>
          <li>sprostowania danych,</li>
          <li>usunięcia danych,</li>
          <li>ograniczenia przetwarzania,</li>
          <li>wniesienia sprzeciwu wobec przetwarzania,</li>
          <li>przenoszenia danych.</li>
        </ul>
        <p>Użytkownik ma również prawo wniesienia skargi do organu nadzorczego – Prezesa Urzędu Ochrony Danych Osobowych.</p>

        <p><Link to="/">← Wróć na stronę główną</Link></p>
      </div>
    </section>
    </>
  )
}
