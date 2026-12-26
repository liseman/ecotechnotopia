# Ecotechnotopia

Your mayor is a frog. Your banker is an actual shark. You have eight builds to power the planet and cool it back to 2010, then eight more to keep it there.

**[Play now](https://liseman.github.io/ecotechnotopia/)** · [Beat Mayor Ribbit’s 25,432 points](https://liseman.github.io/ecotechnotopia/#grid-i22h1a050d11b0e1607022202i181191a0403) · [Astra Games](https://astra-games.ycombinator.com/g/ecotechnotopia-1x0)

## Screenshots

![World I2 after the winning 2050 turn](https://github.com/user-attachments/assets/a9c7e545-d844-4740-9d54-feae519e2890)

<details><summary>Meet the mayor and see the impact chart</summary>

![Mayor Ribbit proposes an economic stimulus](https://github.com/user-attachments/assets/a56fba1a-5a73-418e-80a4-a5420a333ff1)

![Yearly species outcomes compared with business as usual](https://github.com/user-attachments/assets/3deed349-92d0-42d8-a007-2b620f7dbbfe)

</details>

## How to play

The island represents the world. Each tile rolls out a project at planetary scale. Select a card and tap a plus on the map or drag a card onto a site. Hover previews the outcome. On a keyboard, choose with 1–3, use the arrows to navigate and press Enter to build. M mutes sound. Undo is free.

- Place unlike clean generators edge to edge for 0.4 TW per pair before penalties. Wind rewards coastal sites. Solar rewards proximity to the city. Nuclear packs lots of power into one tile.
- Replace coal on a gold plus to avoid pollution deaths. The old plant’s output disappears, too. New coal puts money in your pocket.
- Get stratospheric aerosol injection (SAI) online by 2029. Fleet capacity limits cooling. Shading takes time, and rising emissions make the job harder.
- Every build earns two funds. Each four-build contract pays four more if met at the deadline. Once per run, the shark can cover a shortfall for 900 points.
- Make three political deals. Choices affect the same island, including power, financing and cooling. Protect habitats, open heat clinics and run carbon removal when you have spare power.

Both builds within each year through 2030 determine that year’s outcome. Each later build applies from the next year through the planning date. Hit 1.5 continuous kW per person and +1°C ±0.05°C every year from 2030 to 2050. If you miss a year, bring the grid back and keep scoring.

## Score and challenges

Earn 500 per target year, 4,000 for all 21, 600 per completed contract, 90 per surviving link, one per 3,500 lives saved and two per species preserved. Subtract 5 per trillion dollars of system cost and 900 if you took a loan. Round once and floor at zero. The human and species totals are signed differences from business as usual over 2027–2050.

Share sends a friend the same world. A completed run also sets the score to beat. The two base-36 seed digits select one of 1,296 worlds. A full replay adds a hand index and a tile digit for each of 16 builds plus three decisions, one after builds 4, 8 and 12.

Global ranks uses public GitHub issues. Finish a game and select Post score. Publish the prefilled issue under your GitHub handle to enter. Close it to withdraw. Closing leaves a public record. The game replays valid completed v4 moves, keeps each user’s best and breaks ties by earliest issue. Older games used incompatible scoring and stay in the repository history. The board depends on GitHub availability and rate limits. Replays can be copied or optimized.

## What the numbers mean

Impact charts the year-by-year paths if you leave the current grid unchanged. Business as usual grows 2026 output 2% annually with fixed shares and no cooling. Both scenarios use the same illustrative sustained-warming triggers for reef decline and thaw. Lives saved cover heat and electricity deaths. Species preserved are expected extinctions avoided during the period. Tipping dates, build speeds, precise cooling control and mortality and extinction responses are game assumptions. See Model & sources for methods and limitations.

The creator co-founded Make Sunsets. Its cost scenario assumes $10 billion annually per 0.50°C of commanded cooling. Buying credits has no effect on gameplay.

## Run and remix

Open index.html or serve the directory as a static site. All artwork, game logic, sound effects and music are included. Only rankings and external links require connectivity. Run `node test.cjs` to check the engine, all 1,296 seeds, replay parsing, loan penalties, adjacency, tipping events, ranking and synthesized audio.
