# Hivolta Batterij Calculator

Een React-applicatie voor het berekenen van de financiële voordelen van batterijopslag in combinatie met zonnepanelen voor de Belgische energiemarkt.

## Functionaliteiten

### Drie Scenario's

1. **Scenario 1: Huidige Situatie** - Alleen PV-panelen met vaste tarieven
2. **Scenario 2: Domme Batterij** - Batterij met vaste afname/injectie tarieven
3. **Scenario 3: Slimme Batterij** - Batterij met dynamische Belpex marktprijzen

### Slimme Batterij Logica

De slimme batterij implementeert een vooruitkijkend algoritme:

- **Laden**: Laadt van PV-overschot (injectie)
- **Ontladen**: Levert energie voor verbruik (afname)
- **Curtailment**: Stopt injectie bij negatieve marktprijzen
- **Arbitrage**: Verkoopt energie uit batterij wanneer:
  - Huidige prijs > toekomstige laagste injectieprijs + 2 cent
  - Er voldoende surplus is na aftrek van toekomstige energiebehoefte
  - Buffer van 5 kWh wordt aangehouden

### Data Input

- Ondersteunt Fluvius CSV-exports (kwartierwaarden)
- Separate afname- en injectiebestanden
- Automatische detectie van Actief/Reactief registers
- Data extrapolatie voor incomplete jaren

### Visualisaties

- Jaaroverzicht met maandelijkse aggregatie
- Weekgrafieken voor juli en december
- Vergelijking van alle drie scenarios
- PDF-export functionaliteit

## Installatie

```bash
# Clone repository
git clone https://github.com/[username]/batterij-calculator.git
cd batterij-calculator

# Installeer dependencies
npm install

# Start development server
npm start

# Bouw voor productie
npm run build
```

## Configuratie Parameters

| Parameter | Standaard | Beschrijving |
|-----------|-----------|--------------|
| Batterij Capaciteit | 9 kWh | Opslagcapaciteit |
| Batterij Vermogen | Capaciteit/2 | Max laad/ontlaad vermogen |
| Afname Tarief | €0.30/kWh | Vast tarief scenario 1 & 2 |
| Injectie Tarief | €0.02/kWh | Vast tarief scenario 1 & 2 |
| Afname Toeslag | €0.14/kWh | Bovenop marktprijs (scenario 3) |
| Injectie Kost | €0.0115/kWh | Af van marktprijs (scenario 3) |

## Technische Stack

- React 18
- Recharts (grafieken)
- jsPDF (PDF generatie)
- PapaParse (CSV parsing)

## Licentie

Proprietary - Hivolta

## Versie

v16 - Januari 2025
