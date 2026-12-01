# SiivousVuoro Demo

## Suomeksi

**SiivousVuoro** on siivousyrityksen työvuorosuunnittelun dashboard-prototyyppi, joka on rakennettu Reactilla, TypeScriptillä, Vitellä ja Tailwind CSS:llä.

Projektin tarkoituksena on havainnollistaa, kuinka yksinkertainen työkalu voi auttaa siivousyrityksen työnjohtajaa järjestämään työntekijöiden vuoroja, seuraamaan työtunteja ja havaitsemaan mahdollisia aikatauluristiriitoja.

**Live-demo:** [https://siivous-vuorot.vercel.app/](https://siivous-vuorot.vercel.app/)

### Demotunnukset

Kirjaudu dashboardiin näillä tunnuksilla:

- **Käyttäjätunnus:** `admin`
- **Salasana:** `siivous123`

Demotunnukset on kovakoodattu `src/App.tsx`-tiedostoon `handleLogin`-funktioon.

**Tärkeää:** Kirjautuminen on tarkoitettu vain demoon. Se ei käytä palvelinta, tietokantaa tai turvallista tunnistautumista. Tunnukset näkyvät käyttöliittymän lähdekoodissa, eikä niitä pidä käyttää oikeilla käyttäjätileillä tai arkaluonteisilla tiedoilla.

### Keskeiset ominaisuudet

#### 1. Kirjautuminen

- Yksinkertainen kirjautumisnäkymä.
- Tarkistaa käyttäjätunnuksen ja salasanan.
- Näyttää dashboardin onnistuneen kirjautumisen jälkeen.
- Sisältää uloskirjautumispainikkeen.

#### 2. Työvuorojen suunnittelu

- Näyttää viikon työvuorokalenterin.
- Näyttää työntekijöiden nimet, työajat ja työkohteet.
- Sallii uusien vuorojen lisäämisen.
- Sallii olemassa olevien vuorojen poistamisen.

#### 3. Työvuorojen tarkistukset

- Tarkistaa saman työntekijän päällekkäiset vuorot.
- Tarkistaa, jääkö peräkkäisten vuorojen välinen lepoaika alle 11 tunnin.
- Näyttää varoitukset, kun mahdollisia aikatauluongelmia havaitaan.

Tarkistukset ovat yksinkertaistettuja esimerkkejä, eivätkä ne takaa työaikalainsäädännön tai työehtosopimusten noudattamista.

#### 4. Työntekijöiden työtunnit

- Laskee työtunnit työntekijälle merkittyjen vuorojen perusteella.
- Vertaa laskettuja tunteja työntekijän sopimustunteihin.
- Näyttää tuntikertymän edistymispalkkina.
- Korostaa sopimustuntien ylitykset.

#### 5. Ehdotukset vuoron siirtämiseen

- Ehdottaa muita työntekijöitä, joille vuoro voidaan siirtää.
- Tarkistaa päällekkäiset vuorot ja liian lyhyen vuorokausilevon ennen ehdotuksen näyttämistä.
- Sallii vuoron siirtämisen toiselle työntekijälle.

Ehdotuslogiikka on yksinkertaistettu, eikä se huomioi kaikkia tosielämän työvuorosuunnittelun vaatimuksia.

### Demon ominaisuudet ja rajoitukset

Osa käyttöliittymästä on visuaalisia paikkamerkkejä, eikä niissä ole vielä kaikkia toimintoja.

- **Sivupalkin navigointi:** Dashboard, Työvuorot, Työntekijät, Poikkeamat ja Asetukset ovat tällä hetkellä visuaalisia navigointielementtejä. Ne eivät avaa erillisiä sivuja.
- **Dashboard-navigointi:** Dashboard-painike ei tee erillistä navigointia.
- **Työntekijöiden hallinta:** Työntekijöitä ei voi lisätä, muokata tai poistaa.
- **Asetukset:** Asetukset-kohta on visuaalinen paikkamerkki.
- **Viikkolevon tarkistus:** 35 tunnin viikkolevon vaatimusta ei ole vielä toteutettu.
- **Kalenteri:** Kalenterissa näytetään kiinteä demoviikko (30.11.–4.12.2026). Tämän ajanjakson ulkopuoliset vuorot eivät näy kalenterissa.
- **Työtuntien laskenta:** Laskenta summaa kaikki tallennetut vuorot eikä rajaa niitä valittuun viikkoon.
- **Tunnistautuminen:** Kirjautuminen on vain käyttöliittymädemo, eikä se tarjoa todellista tietoturvaa.

Sovelluksessa käytetään kuvitteellisia työntekijätietoja. Projekti on tarkoitettu oppimis- ja portfolioprojektiksi.

### Tekninen toteutus

- **React** – Käyttöliittymän rakentaminen komponenteista.
- **TypeScript** – Tyyppiturvallisuuden lisääminen.
- **Vite** – Kehitysympäristö ja koontityökalu.
- **Tailwind CSS** – Käyttöliittymän tyylittely.
- **Lucide React** – Käyttöliittymän kuvakkeet.
- **LocalStorage** – Työvuorojen tallentaminen selaimeen, jotta ne säilyvät sivun päivityksen jälkeen.
- **Vercel** – Live-demon hosting.

### Sovelluksen rakenne

Sovelluksen pääosa sijaitsee tiedostossa `src/App.tsx`. `App`-komponentti yhdistää sovelluksen eri osat ja hallitsee:

- kirjautumistilaa ja käyttäjän syötteitä
- työvuorotietoja ja niiden päivityksiä
- vuorolomakkeen avaamista ja sulkemista
- vuorojen lisäämistä ja poistamista
- vuoron siirtämistä toiselle työntekijälle
- työvuorojen tallentamista LocalStorageen
- työtuntien laskentaa
- työvuorojen tarkistuksia
- dashboardin ja sen komponenttien näyttämistä

Työvuorojen laskentalogiikka on erotettu omiin tiedostoihinsa:

- `src/logic/workHours.ts` – Laskee työntekijöiden työtunnit.
- `src/logic/shiftValidation.ts` – Tarkistaa päällekkäiset vuorot ja vuorokausilevon.
- `src/logic/shiftSuggestion.ts` – Etsii sopivia työntekijöitä vuoron siirtämiseen.

Käyttöliittymä on jaettu uudelleenkäytettäviin komponentteihin `src/components/`-kansiossa.

### Mahdollisia jatkokehityskohteita

- Oikea tunnistautuminen ja käyttäjätilit.
- Tietokannan käyttöönotto.
- Työntekijöiden hallinta.
- Kalenterin dynaaminen viikkonäkymä.
- Viikkolevon tarkistus.
- Kattavammat työvuorosuunnittelun säännöt.
- Työntekijöiden saatavuus- ja poissaolotiedot.
- Edistyneempi työvuorojen optimointi.
- Ilmoitukset ja raportointi.

### Projektin tila

SiivousVuoro on oppimis- ja portfolioprototyyppi. Se havainnollistaa työvuorosuunnittelusovelluksen keskeisiä ideoita, mutta osa ominaisuuksista on yksinkertaistettu tai vasta suunnitteilla.

## English

**SiivousVuoro** is a cleaning company shift scheduling dashboard prototype built with React, TypeScript, Vite and Tailwind CSS.

The purpose of the project is to demonstrate how a simple tool could help a cleaning company manager organize employee shifts, monitor working hours and identify potential scheduling conflicts.

**Live demo:** [https://siivous-vuorot.vercel.app/](https://siivous-vuorot.vercel.app/)

### Demo login

Use the following credentials to access the dashboard:

- **Username:** `admin`
- **Password:** `siivous123`

The demo credentials are hardcoded in `src/App.tsx`, inside the `handleLogin` function.

**Important:** This is a demonstration-only login system. It does not use a backend, database or secure authentication. The credentials are visible in the frontend source code and should not be used for real accounts or sensitive information.

### Main features

#### 1. Login

- A simple login screen.
- Checks the username and password.
- Displays the dashboard after successful login.
- Includes a logout button.

#### 2. Shift scheduling

- Displays a weekly shift calendar.
- Shows employee names, shift times and work locations.
- Allows the manager to add new shifts.
- Allows existing shifts to be deleted.

#### 3. Shift validation

- Checks for overlapping shifts assigned to the same employee.
- Checks whether the rest period between consecutive shifts is shorter than 11 hours.
- Displays warnings when potential scheduling problems are found.

These checks are simplified demonstrations and do not guarantee compliance with employment legislation or collective agreements.

#### 4. Employee work hours

- Calculates working hours based on assigned shifts.
- Compares calculated hours with employee contract hours.
- Displays a progress bar.
- Highlights when calculated hours exceed contract hours.

#### 5. Shift reassignment suggestions

- Suggests other employees who may be able to take a shift.
- Checks for overlapping shifts and insufficient daily rest before suggesting an employee.
- Allows the manager to reassign a shift.

The suggestion logic is simplified and does not consider all real-world scheduling requirements.

### Demo elements and limitations

Some parts of the interface are visual placeholders and do not have full functionality yet.

- **Sidebar navigation:** Dashboard, Shifts, Employees, Exceptions and Settings are currently visual navigation items. They do not open separate pages.
- **Dashboard navigation:** The dashboard button does not perform a separate navigation action.
- **Employee management:** There is no functionality to add, edit or remove employees.
- **Settings:** The settings item is a visual placeholder.
- **Weekly rest validation:** The 35-hour weekly rest requirement is not currently implemented.
- **Calendar:** The calendar displays a fixed demo week (30 November–4 December 2026). Shifts outside this date range will not appear in the calendar.
- **Work hour calculations:** The current calculation sums all shifts in the stored data rather than filtering by a selected week.
- **Authentication:** Login is only a frontend demonstration and does not provide real security.

The application uses fictional employee information and is intended as a portfolio and learning project.

### Technical implementation

- **React** – Builds the user interface using components.
- **TypeScript** – Adds type safety to the application.
- **Vite** – Development environment and build tool.
- **Tailwind CSS** – Styling and responsive layout.
- **Lucide React** – Interface icons.
- **LocalStorage** – Saves shift data in the browser so that shifts remain available after refreshing the page.
- **Vercel** – Hosts the live demo.

### Main application logic

The main application is located in `src/App.tsx`. The `App` function is the main component that connects the different parts of the application.

It manages:

- login state and user input
- shift data and updates
- opening and closing the add-shift form
- adding and deleting shifts
- reassigning shifts to other employees
- saving shift data to LocalStorage
- calculating working hours
- running shift validation
- displaying the dashboard and its components

The scheduling calculations are separated into logic files:

- `src/logic/workHours.ts` – Calculates employee working hours.
- `src/logic/shiftValidation.ts` – Checks shift overlaps and daily rest periods.
- `src/logic/shiftSuggestion.ts` – Finds possible employees for reassigned shifts.

The interface is divided into reusable components inside `src/components/`.

### Future improvements

- Real authentication and user accounts.
- Database integration.
- Employee management.
- Dynamic calendar navigation.
- Weekly rest period validation.
- More comprehensive scheduling rules.
- Employee availability and absence management.
- More advanced shift optimization.
- Notifications and reporting.

### Project status

SiivousVuoro is a learning and portfolio prototype. It demonstrates the main ideas of a shift scheduling application, while some features remain simplified or planned for future development.
