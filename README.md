# Physics at Home · 在家學物理

Middle-school physics for a young learner, in English with a Traditional Chinese switch, on two tracks: NGSS-style English questions and Taiwan 會考-style Chinese questions, plus a three-level path (intro → core → challenge) with a PhysicsBowl-style timed set and an IJSO-style challenge layer (our own problems, with official IJSO past items cited by year and number).
Eleven units follow Taiwan's junior-high science curriculum (自然科學領域) and the US NGSS middle-school physical science standards.

Each unit has:
- an animated lesson in three levels, playable right on the unit page: recorded English or Chinese narration mixed with original music and sound effects into one track, with English / Chinese subtitles. Narration voices are made with Kokoro (Apache 2.0): English af_heart from Kokoro-82M v1.0, Chinese zf_001 from Kokoro-82M v1.1-zh
- Tutor time after each level: a step-by-step coach that has the learner build their own mindmap (try first, then reveal, then compare with a model; printable blank template) and then reads the concept notes with them part by part, with check questions and links to the right practice
- an interactive lab page
- concept notes, graded practice with answers, and a lab sheet (web + printable PDF)

Unit 1 (straight-line motion) and Unit 2 (forces and motion) are complete; the other units list their plan and are in progress.

Unit 2 keeps its content in `unit2/data.js` (unit page and PDFs), `unit2/scenes.js` and `unit2/timelines.js` (animation), so later units can follow the same layout: add `unitN/data.js`, load it in `index.html` and set `ready:true`.

Simulations linked here are by PhET Interactive Simulations, University of Colorado Boulder. External videos belong to their channels.
