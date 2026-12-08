export default function DeSocialeZaak() {
  return (
    <section id="de-sociale-zaak" className="py-20 px-6 bg-bg-alt">
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow mb-3">De Sociale Zaak</p>
        <h2 className="text-3xl font-medium text-blauw leading-snug mb-10">
          Ongekend talent, samen aan het werk
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Links: het probleem */}
          <div className="space-y-4 text-grijs leading-relaxed">
            <p>
              De Nederlandse arbeidsmarkt zit op slot. Zeker in de techniek, en al helemaal in de bouw en infra. We hebben ontzettend veel handen nodig om het werk dat er ligt te kunnen maken, en nog veel meer om de grote opgaven van de toekomst aan te kunnen. Regeldruk maakt het ook niet makkelijker.
            </p>
            <p>
              Tegelijk staan er veel mensen langs de kant. We noemen dat "mensen met een afstand tot de arbeidsmarkt". Liever zeg ik: mensen zonder werk, of ongekend talent. Soms hebben ze een duwtje nodig om aan de slag te gaan. Eenmaal aan het werk kunnen dit jouw medewerkers van de toekomst zijn.
            </p>

            <div className="border-l-4 border-magenta pl-5 !mt-8">
              <h3 className="font-semibold text-magenta mb-3">Samen, met gedeeld eigenaarschap</h3>
              <p>
                Met De Sociale Zaak lossen we dit deel van de arbeidsmarktproblematiek op. Het doel is samenwerken, bijvoorbeeld met een paar ketenpartners. Binnen die samenwerking maak je een construct, zoals een stichting, en daarin neem je mensen aan: het ongekend talent. Omdat je dit samen doet, heb je gedeeld eigenaarschap en sta je er niet alleen voor. Dat maakt het een stuk makkelijker.
              </p>
            </div>
          </div>

          {/* Rechts: de oplossing */}
          <div className="space-y-8 text-grijs leading-relaxed">
            <div className="border-l-4 border-magenta pl-5">
              <h3 className="font-semibold text-magenta mb-3">De leermeester is de sleutel</h3>
              <p>
                Met alleen nieuwe mensen ben je er niet. Zeker deze doelgroep heeft veel begeleiding nodig, en juist daar gaat instroom vaak mis. De mensen die moeten begeleiden heb je immers het hardst nodig op je projecten, en verletkosten kun je nergens kwijt. In De Sociale Zaak neem je daarom ook de leermeesters aan. Dat kunnen mensen zijn die anders met pensioen zouden gaan, of die in de WIA zitten omdat ze hun leven lang hard hebben gewerkt. Zij kunnen nog veel zinvol werk doen door jonge mensen te begeleiden.
              </p>
            </div>

            <div className="border-l-4 border-magenta pl-5">
              <h3 className="font-semibold text-magenta mb-3">En wie betaalt dat?</h3>
              <p>
                Iedereen die voor de overheid werkt, heeft te maken met Social Return. Een groot deel van de kosten die je in De Sociale Zaak maakt, kun je verrekenen met je Social Return verplichting. Dat verlaagt de drempel. De rest van de kosten deel je met de ketenpartners met wie je dit samen doet.
              </p>
            </div>
          </div>
        </div>

        <p className="text-blauw font-semibold text-base border-l-4 border-magenta pl-4 py-1 mt-12 max-w-3xl">
          Zo heb je een slim construct waarmee je je Social Return verplichting invult en tegelijk lokaal de arbeidsmarktproblematiek oplost.
        </p>

        {/* Praatplaat */}
        <figure className="mt-14">
          <a href="/de-sociale-zaak-praatplaat.webp" target="_blank" rel="noopener noreferrer" className="block group">
            <img
              src="/de-sociale-zaak-praatplaat.webp"
              alt="Praatplaat De Sociale Zaak: van de bank aan het werk, in je eigen wijk. Woningcorporatie en onderhoudsbedrijven organiseren samen de instroom van bewoners, met leermeesters en Social Return."
              loading="lazy"
              width={2560}
              height={1940}
              className="w-full h-auto rounded-2xl border border-lijn shadow-sm group-hover:shadow-md transition-shadow"
            />
          </a>
          <figcaption className="text-sm text-grijs mt-3">
            Voorbeeld: De Sociale Zaak voor woningcorporaties en hun onderhoudsbedrijven. Klik op de plaat om hem groot te bekijken.{' '}
            <a href="#contact" className="text-magenta hover:underline font-medium">Samen sparren over jouw keten?</a>
          </figcaption>
        </figure>

        {/* Presentatie */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 bg-white border border-lijn rounded-2xl p-6">
          <div className="flex-1">
            <p className="font-semibold text-blauw mb-1">Waarom de arbeidsmarkt vastloopt, en hoe De Sociale Zaak dat doorbreekt</p>
            <p className="text-sm text-grijs">Presentatie van Uri Breman MSc, 7 slides.</p>
          </div>
          <a
            href="/de-sociale-zaak-presentatie.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-magenta hover:bg-[#a8005a] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
            </svg>
            Bekijk de presentatie (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
