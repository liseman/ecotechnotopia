# Ecotechnotopia

You have eight builds to give everyone US-level electricity and cool Earth to 2010 temperatures. Then hold both targets through 2050, win an election and survive the people who financed your revolution.

**[Play Ecotechnotopia](https://liseman.github.io/ecotechnotopia/)** · [Beat President Cruz’s 27,892](https://liseman.github.io/ecotechnotopia/#grid-i2v013572h1a050d11b0e1607022202i181191a0403) · [Astra Games](https://astra-games.ycombinator.com/g/ecotechnotopia-1x0)

## Screenshots

![Ecotechnotopia in 3D](https://github.com/user-attachments/assets/308a899f-4be2-4e13-9d12-f9008a9743e4)

![The city from low orbit](https://github.com/user-attachments/assets/d652dd7d-611a-4954-92d9-79b309b37c16)

<table>
<tr><td><img alt="Orbital Heist and the cartel bank" src="https://github.com/user-attachments/assets/5b46bdfa-bd97-4753-8cbc-0facc443acd6"></td><td><img alt="Fault Line oil network" src="https://github.com/user-attachments/assets/9aca9f54-16c7-4220-b2c8-30ebe7eb92c1"></td></tr>
<tr><td><img alt="Margin Call crude trading" src="https://github.com/user-attachments/assets/7687c746-3d3f-45bf-91a4-9d8b0afaed2f"></td><td><img alt="Stratosphere cooling fleet" src="https://github.com/user-attachments/assets/4c492738-4d3f-4cd6-a75b-939b0fb70ba0"></td></tr>
<tr><td><img alt="Storm Surge rescue boat" src="https://github.com/user-attachments/assets/d304432c-75ed-46aa-85fe-8702c956cd84"></td><td><img alt="The ruling coalition" src="https://github.com/user-attachments/assets/f893f218-88a6-4603-8a6a-d93e96610eb6"></td></tr>
</table>

![Winning grid in 2050](https://github.com/user-attachments/assets/f2938e0f-a3e7-4022-b0d6-04024b60d337)

## One planet, sixteen builds

Drag the 3D planet to orbit. Tap **3D orbit** to fly low over the city. Use the camera buttons to zoom and the home icon or R to return. Select a project. Tap a plus or drag a card onto the planet. Gold replaces a coal plant or reuses a ruin. Each tile represents a global rollout. On a keyboard use 1–3, arrows and Enter. M toggles audio.

- **Link** different clean generators along an edge to gain 0.4 TW per pair before grid penalties. Put solar next to the city and wind on the outer ring. Connect two links at once or keep linking for three turns to trigger a surge worth 180 points and five public support.
- **Cool** with stratospheric aerosol injection (SAI) by 2029. It takes time to take effect. Fleet capacity must grow as greenhouse gases accumulate. Direct air capture cuts emissions at a steep electrical cost.
- **Finance** construction with two funds after each build, four per successful contract and optional mission payouts. One emergency loan costs 900 points. Coal pays up front and keeps polluting.
- **Govern** at four-build intervals. Popularity changes with projects and contracts. At each vote starting in 2030, lose four support per missed target year since the previous vote. At 60% support you can overrule your creditors in 2030 or seize the fleet in 2040 at a cost of 25 support. Default and you may face sanctions. Sell drilling rights and the cartel will collect.
- **Hold** at least 1.5 kW per person and +1°C ±0.05°C each year from 2030 through 2050. Both builds within each year through 2030 count together. Later builds operate from the next year through the planned date.

## Eight side missions

A run draws five different missions. The red button shows how many builds remain to play the current one. Retry to improve a result or bank it once for score and a choice of funds or public support.

| Mission | How to play |
|---|---|
| Orbital Heist | Bank three shots through orbital vaults. Hit splitters and detonate in flight. |
| Fault Line | Trigger cascades across the cartel’s oil network with four charges. |
| Black Start | Rotate damaged circuits to power three districts. |
| Margin Call | Short oil on breaking news. Decide how much to risk and when to cover. |
| The Leak | Use nearby evidence to locate four bribes before the files vanish. |
| Orbital Drop | Lead moving targets to land reactor shipments. |
| Stratosphere | Time cooling deliveries in the upper atmosphere. |
| Storm Surge | Steer a rescue boat through flood debris. Pick up rafts and avoid containers. |

Each game pays up to 1,000 points and six funds. Every 150 points earns one fund, except in Orbital Heist where each six coins earn one. A fund can become four support points instead. Orbital Heist pays ten points per coin plus four per prior hit on the same shot, up to 40 extra per hit.

## Mission analytics

First picks start equally likely. The game draws without replacement and randomizes the handoff dates. Local counts track offers, launches, finishes and voluntary rematches, once each per offer. The latest valid open v6 score per GitHub handle per mission contributes one public sample of whether that mission was offered and banked. The public sample is biased toward people who post scores. Local counters stay in your browser. Open **Mission analytics** to see counts, first-pick probabilities and reset controls.

Each weight is 0.26 + 1.7 × play rate squared + 0.6 × finish rate + 1.7 × local retry rate. Play and finish each start with three successes in six offers. Retries start at one in four finishes. A public banked mission counts as both a play and a finish. Weights are normalized among the remaining missions on each pick. A positive floor keeps all eight in rotation. A shared challenge fixes the lineup.

## Scores and replays

500 points per target year, another 4,000 for all 21, 600 per contract, 90 per surviving link, plus surges, missions, one point per 3,500 lives saved and two per species preserved. Subtract five per trillion dollars of system costs and 900 for a loan. At 50% support or more the final vote pays 1,200 points. Lose and subtract 1,200. Round once and floor at zero.

Share sends a friend your world and lineup. Finished runs also send the score to beat. The global leaderboard reads public GitHub issues. Post a prefilled issue with your GitHub handle to enter. Closing it withdraws the score but leaves a public record. Gameplay inputs in the URL allow the board to independently recompute v6 and v5 scores. Highest score per player wins, ties go to the earliest issue. Open replays can be copied. GitHub outages and rate limits affect the board and public sample.

## Climate assumptions

[UNEP’s 2026 outlook](https://www.unep.org/en/events/unep-event/insights-2026-emissions-gap-report-2026) puts current policies on a path to 2.8°C of warming this century. The game’s separate business-as-usual simulation ends in 2050. It grows electricity output 2% annually with fixed shares and no cooling. Both game scenarios use the same illustrative sustained warming triggers for reef decline and thaw. Lives saved cover heat and power-sector deaths. Species preserved measure expected extinctions avoided during the period. The model’s death rates, construction speeds, extinction estimates, tipping dates and cooling control are speculative. See **Model & sources** for assumptions.

The creator co-founded Make Sunsets. Its scenario assumes $10 billion annually per 0.50°C of commanded cooling. Purchases have no effect on gameplay.

Open index.html directly or host it as a static site. The renderer uses a perspective camera, spherical terrain, custom WebGL shaders, 3D buildings and a depth buffer. Without WebGL it projects the same meshes in software. No dependencies or build step. Run `node test.cjs` to exercise the model, campaigns, missions, audio scheduler, ranking, public samples, adaptive draws and 3D picking at phone and desktop sizes.
