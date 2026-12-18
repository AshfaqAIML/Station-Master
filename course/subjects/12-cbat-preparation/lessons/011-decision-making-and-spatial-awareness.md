# Chapter 109 – Decision-Making and Spatial Awareness

**Course:** RRB Station Master – Complete Study Course  
**Subject:** 12 – Computer Based Aptitude Test (CBAT) Preparation  
**Lesson:** 011 of 012  
**Chapter:** 109  
**Status:** Supplementary learning material

**PDF:** [Download the illustrated 15-page PDF](011-decision-making-and-spatial-awareness.pdf)  
**Answer key:** [Open the separate explained answer key](../answer-keys/011-decision-making-and-spatial-awareness-answer-key.md)

## Learning purpose

Spatial awareness is the ability to understand positions, directions, distances, routes and the way objects are arranged. It includes reading a map, tracking your own movement, comparing routes and imagining how a shape changes when rotated. Decision-making is the disciplined process of selecting an action that meets the stated rules and constraints.

This chapter includes original map, route, direction, rotation and decision exercises. The exercises are **supplementary practice**, not a claim that RDSO has a separately named official “Decision-Making and Spatial Awareness” test.

## What the official reference says

RDSO's published Assistant Station Master guidance illustrates a five-test battery that includes a **Spatial Scanning Test** and an **Information Ordering Test**. In its spatial-scanning sample, candidates find the shortest route between letter-labelled stations on a map. The guide describes dark lines as streets, circles as barriers that cannot be crossed, and numbered squares as houses; the house number passed on the shortest route is the response. RDSO also cautions that the displayed test names are indicative and may change, and says each test has its own time limit. Use the current RRB notice, e-call letter and on-screen instructions for the actual assessment. [RDSO Assistant Station Master Guidelines](https://rdso.indianrailways.gov.in/works/uploads/File/ASM_guidline.pdf)

The current Station Master recruitment communication for CEN 08/2026 is published through the Ministry of Railways' Press Information Bureau. Candidates should rely on official RRB communications for current recruitment details and instructions. [PIB: Indian Railways Station Master recruitment, 27 October 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329071)

## Learning outcomes

By the end of this chapter, you should be able to:
- Read compass directions and interpret left and right relative to a person's facing direction.
- Plot simple positions using rows, columns and coordinates.
- Calculate grid distance and compare possible routes.
- Identify a shortest valid route while respecting barriers and closed links.
- Recognise route markers and numbered landmarks.
- Mentally rotate simple arrows and shapes while preserving a reference point.
- Make a reasoned choice using explicit constraints, priority rules and reliable information.

## Spatial awareness: the basic ideas

Spatial thinking can involve navigation through an environment or mentally transforming an object. The MIT Press Open Encyclopedia of Cognitive Science describes spatial cognition as thinking about positions in an environment and shapes of objects; it distinguishes navigation-relevant thinking from object-focused thinking such as mental rotation. This chapter gives practice in both. [Newcombe, “Spatial Cognition” (2024)](https://oecs.mit.edu/pub/or750iar/)

### Compass directions

The four main compass directions are north, east, south and west. The four intermediate directions are north-east, south-east, south-west and north-west.

- North is opposite south.
- East is opposite west.
- North-east is opposite south-west.
- North-west is opposite south-east.

A person’s left and right depend on the direction they are facing. When facing north, right is east. When facing south, right is west. Do not use the page edge as a compass unless the map explicitly defines that orientation.

### Turns and facing direction

A quarter-turn is 90 degrees. A half-turn is 180 degrees. A full turn is 360 degrees.

| Starting direction | Turn right 90° | Turn left 90° |
|---|---|---|
| North | East | West |
| East | South | North |
| South | West | East |
| West | North | South |

For a sequence of turns, update the facing direction after every turn. Avoid trying to remember the whole sequence without tracking the intermediate direction.

### Coordinates and grid movement

In this chapter, use this convention:
- East increases the x-coordinate.
- West decreases the x-coordinate.
- North increases the y-coordinate.
- South decreases the y-coordinate.

A point written as (3,2) means 3 units east and 2 units north of the origin (0,0). Always read the order as x first, y second.

For movement restricted to horizontal and vertical grid lines, the distance between (x₁,y₁) and (x₂,y₂) is:

**Grid distance = |x₂ − x₁| + |y₂ − y₁|**

This is sometimes called Manhattan distance. It gives the shortest grid distance when there are no barriers and diagonal movement is not allowed. If a barrier blocks a route, the actual shortest valid path may be longer.

### Routes, barriers and numbered landmarks

A route problem can be represented as a network:
- Lettered points are stations or intersections.
- Lines are available links or streets.
- A number may identify a building or landmark.
- A barrier or CLOSED label means that the route cannot use that link or point.
- A route's length may be measured in steps, grid squares, or stated link distances.

First identify the start and destination. Then mark unavailable links, compare valid alternatives, and add the distance of each route. Only after finding the shortest valid route should you identify the number of a landmark passed along it.

**Important:** A path that looks shorter is not acceptable when it crosses a stated barrier. A route's validity comes before its speed or distance.

### Mental rotation

Mental rotation means imagining an object turned without physically moving it. Track one reference feature, such as an arrowhead, dot or coloured corner.

- A 90-degree clockwise turn moves an upward arrow to the right.
- A 90-degree counter-clockwise turn moves an upward arrow to the left.
- A 180-degree turn moves each corner to its opposite corner.
- Rotation is not the same as reflection. A mirror image reverses left and right rather than turning the object.

### Decision-making with constraints

A good decision is not simply the fastest or most convenient choice. It must satisfy the conditions in the task.

Use this sequence:

1. **Define the decision.** What must be chosen or completed?
2. **List the rules.** Identify mandatory conditions, restrictions and exceptions.
3. **Remove invalid options.** Exclude blocked, closed, unsafe or disallowed choices.
4. **Compare valid options.** Use the stated criteria such as shortest distance, fewest turns, earliest time or lowest cost.
5. **Apply a tie-break rule.** If options are equal, use only a tie-breaker that the task provides.
6. **Check the result.** Confirm that the selected option satisfies every requirement.

In safety-related situations, follow the authorised operating and reporting procedure. These educational examples do not provide real railway operating instructions.

## A careful route-solving method

For each map question:

- Read the legend and compass symbol first.
- Locate the exact start and destination.
- Mark barriers and closed paths before tracing a route.
- Use a consistent method: count grid steps, add link distances, or compare route lengths.
- Check whether a shorter path is actually available.
- Check any tie-break instruction.
- Only then read the required landmark, building or answer label.

If the route is a network rather than a grid, write each possible route as a sequence of connected points. Do not jump between points unless the map shows a link.

## Worked examples

### Example 1
**Problem:** You start at point (0,0), facing north. Move north 3 units, east 2 units, then south 1 unit. Where do you finish and what is your net direction from the start?

**Answer:** At (2,2), which is 2 units east and 2 units north of the start.

**Explanation:** North raises y from 0 to 3; east raises x to 2; south lowers y to 2. Net displacement is 2 east and 2 north.

### Example 2
**Problem:** You are facing west. You turn right once. Which direction are you facing?

**Answer:** North.

**Explanation:** When facing west, your right-hand side points north. A right turn changes the facing direction by 90 degrees clockwise.

### Example 3
**Problem:** You face south. A building is on your left. In which compass direction is the building?

**Answer:** East.

**Explanation:** When a person faces south, left is east. Left and right depend on the direction the person faces.

### Example 4
**Problem:** What is the opposite compass direction of north-east?

**Answer:** South-west.

**Explanation:** Opposite directions are 180 degrees apart. Reverse both parts of north-east to get south-west.

### Example 5
**Problem:** On a coordinate map, A is at (1,1) and B is at (4,3). If east increases x and north increases y, describe the displacement from A to B.

**Answer:** 3 units east and 2 units north.

**Explanation:** Subtract coordinates: x change = 4−1=3; y change = 3−1=2.

### Example 6
**Problem:** On a square street grid, start S=(0,0) and finish T=(3,2). You may move only north or east. Intersections (1,0) and (1,1) are blocked. What is the shortest route length? Give one valid route.

**Answer:** 5 steps: north, north, east, east, east.

**Explanation:** The Manhattan lower bound is 3 east + 2 north = 5. N,N,E,E,E avoids both blocked intersections and reaches T.

### Example 7
**Problem:** A route network has links P-Q=2, Q-R=2, R-T=3, P-S=4, S-T=4, Q-S=3 and P-T=10. Find the shortest route from P to T.

**Answer:** P-Q-R-T, total distance 7.

**Explanation:** Add route segments: 2+2+3=7. P-S-T is 8, P-Q-S-T is 9, and the direct link is 10.

### Example 8
**Problem:** In the network from the previous example, a numbered house 8 stands at R. Which house number is passed on the shortest route P to T?

**Answer:** House 8.

**Explanation:** The shortest route is P-Q-R-T, and it passes through R, where house 8 is located.

### Example 9
**Problem:** Two routes from A to B are available. Route 1 is 6 units and Route 2 is 9 units. Both are open and have no other restrictions. Which route is shorter, and by how much?

**Answer:** Route 1, by 3 units.

**Explanation:** Subtract 6 from 9. When all other conditions are equal, the shorter valid route is preferred.

### Example 10
**Problem:** Point M is 2 blocks north of N. Point P is 3 blocks east of M. From N, in what general direction is P?

**Answer:** North-east.

**Explanation:** From N to P, the combined displacement is 3 east and 2 north.

### Example 11
**Problem:** An arrow points up. It is rotated 90 degrees clockwise. Which way does it point?

**Answer:** Right.

**Explanation:** A clockwise quarter-turn moves up to right. Track the arrow itself rather than changing your viewpoint.

### Example 12
**Problem:** A square has a dot in its top-left corner. The square is rotated 180 degrees. Where does the dot move?

**Answer:** Bottom-right corner.

**Explanation:** A half-turn moves every corner to its opposite corner: top-left becomes bottom-right.

### Example 13
**Problem:** A map scale says 1 grid square represents 200 metres. A route covers 7 grid squares. What is the real distance?

**Answer:** 1,400 metres, or 1.4 kilometres.

**Explanation:** Multiply 7 squares by 200 metres per square: 7×200=1,400 metres.

### Example 14
**Problem:** A route planner shows Route A as 5 minutes but one segment is marked CLOSED. Route B is 7 minutes and every segment is open. Which route is valid?

**Answer:** Route B.

**Explanation:** A route marked closed is not valid. Choose the shortest route among routes that satisfy all constraints.

### Example 15
**Problem:** You have to choose between a routine report due tomorrow and an unresolved safety warning that must be reported immediately under the stated procedure. What takes priority?

**Answer:** Follow the authorised procedure for the safety warning first, then complete the report as soon as possible.

**Explanation:** The instruction makes the warning immediate and safety-related. Do not improvise operational actions; use the authorised reporting process.

### Example 16
**Problem:** A decision depends on a missing measurement. The rule says not to estimate. What is the best action?

**Answer:** Do not guess. Obtain the measurement from an authorised source or use the defined missing-information process.

**Explanation:** A decision cannot be made reliably from a value that is absent when estimation is prohibited.

### Example 17
**Problem:** Three tasks are available: A is required before B; B has a deadline today; C is optional. What order should you choose?

**Answer:** Complete A, then B, and do C only if time remains.

**Explanation:** A is a prerequisite for B. B is required and time-bound. C is optional.

### Example 18
**Problem:** Two valid routes have equal distance. The task says to choose the route with fewer turns. Route X has 4 turns; Route Y has 2 turns. Which route is selected?

**Answer:** Route Y.

**Explanation:** The stated tie-break rule decides between equal-distance routes. Y has fewer turns.

### Example 19
**Problem:** You read a map with north at the top. The page is physically rotated on your desk, but the compass symbol remains part of the map. How should you interpret north?

**Answer:** Use the compass symbol, not the physical top edge of the rotated page.

**Explanation:** The map's own orientation reference controls direction. Do not assume page-up is north after rotation.

### Example 20
**Problem:** Integrated task: Start at A. The network has A-B=2, B-C=2, C-D=2, A-E=3, E-D=4, and B-D=7. Link B-C is blocked. Find the shortest valid route from A to D.

**Answer:** A-E-D, total distance 7.

**Explanation:** A-B-C-D is unavailable because B-C is blocked. A-E-D totals 3+4=7; A-B-D totals 2+7=9.

## Practice Set A

Attempt each question before checking the separate answer key.

1. You face east and turn left. Which direction are you facing?

2. Start at (2,1). Move west 1 unit and south 2 units. What is the final coordinate?

3. A route is 4 blocks north and 3 blocks east, with no barriers. What is its grid distance?

4. A is west of B. C is north of B. In which direction is C from A?

5. An arrow points right. Rotate it 90 degrees counter-clockwise. Which way does it point?

6. A map scale is 1 cm = 500 metres. Two points are 3.2 cm apart on the map. What is the represented distance?

7. A route has 8 steps east and 5 steps west. What is the net horizontal displacement?

8. Route A takes 4 minutes but is blocked. Route B takes 6 minutes and is open. Which can be used?

9. Choose the nearest open exit. Exit P is 100 m but closed; Exit Q is 150 m and open; Exit R is 200 m and open. Which is selected?

10. A and B are equally short routes. The instruction says to choose the one passing fewer junctions. A passes 5 junctions; B passes 3. Which is selected?

## Practice Set B

Attempt each question before checking the separate answer key.

1. You face north and turn left twice. Which direction are you facing?

2. Point K is at (5,4). Move 2 units west and 3 units north. What is the new point?

3. A route moves 6 blocks south and 2 blocks north. What is the net displacement?

4. R is east of S. T is south of R. Relative to S, where is T?

5. A triangle points upward. Rotate the triangle 180 degrees. Which direction does its point face?

6. A scale says 2 cm represents 1 km. A route on the map is 5 cm. What is the real distance?

7. From (1,2) to (4,6), how many grid steps are needed using only horizontal and vertical moves?

8. The shortest path crosses a node marked CLOSED. A longer path is fully open. Which path is valid?

9. Choose the earliest available appointment after 10:00: 09:50, 10:00, 10:20 and 10:45. Which is selected?

10. Two options meet all requirements. Choose the lowest cost: X costs 90 and Y costs 75. Which is chosen?

## Chapter-end test

Choose one answer for each question. Each question has four options.

1. Which direction is opposite to south-east?
   A. North-east
   B. South-west
   C. North-west
   D. South

2. You face north and turn right. Which direction do you face?
   A. West
   B. East
   C. South
   D. North-west

3. On a coordinate grid, east usually increases which value?
   A. x
   B. y
   C. Both x and y
   D. Neither

4. What is the grid distance from (1,1) to (4,3) using only horizontal and vertical moves?
   A. 4
   B. 5
   C. 6
   D. 7

5. A route has total distance 8. Another valid route has distance 11. How much shorter is the first route?
   A. 2
   B. 3
   C. 4
   D. 19

6. What should be checked before choosing the shortest route?
   A. Only the route colour
   B. Whether the route is allowed and free of barriers
   C. Only the start label
   D. The number of letters in the destination

7. In RDSO's illustrative spatial-scanning task, what is the basic challenge described?
   A. Calculate train arrival times
   B. Find the shortest route between marked stations on a map with barriers
   C. Memorise station names
   D. Choose a personality statement

8. A map scale is 1 square = 250 m. A route is 8 squares long. What is its distance?
   A. 1 km
   B. 1.5 km
   C. 2 km
   D. 2.5 km

9. An arrow points down. It is rotated 90 degrees clockwise. Which way does it point?
   A. Left
   B. Right
   C. Up
   D. Down

10. If two routes have equal distance and the instruction says fewer turns, what should decide?
   A. Which route is drawn first
   B. The number of turns
   C. The colour of the route
   D. The number of letters in the route name

11. Which is a sound decision when a required fact is missing and guessing is prohibited?
   A. Estimate it
   B. Copy a number from an unrelated case
   C. Seek the authorised source or missing-data process
   D. Ignore the requirement

12. Which priority is most appropriate when a stated safety reporting requirement conflicts with routine optional work?
   A. Do optional work first
   B. Follow the authorised safety reporting procedure
   C. Ignore both tasks
   D. Guess what a supervisor would prefer

13. A point is 2 units east and 2 units north of your position. In which general direction is it?
   A. South-east
   B. North-west
   C. North-east
   D. South-west

14. Which action helps reduce mistakes in mental rotation tasks?
   A. Change your viewpoint randomly
   B. Track one marked corner or arrow as the object turns
   C. Assume every rotation is a mirror image
   D. Ignore the direction of rotation

15. RDSO's illustrative guide says the names of the listed tests:
   A. Are guaranteed never to change
   B. Are only indicative and may change
   C. Apply to every recruitment post unchanged
   D. Are chosen by candidates

## Visual learning guides

The original diagrams below illustrate compass orientation, coordinates, route planning, barriers, landmarks, mental rotation and structured decisions. They are study illustrations, not official RRB or RDSO test screens.

![Diagram 1: Compass directions](../images/001-compass-directions.svg)

![Diagram 2: Turns relative to facing direction](../images/002-relative-turns.svg)

![Diagram 3: Coordinate grid](../images/003-coordinate-grid.svg)

![Diagram 4: Route-planning method](../images/004-route-planning.svg)

![Diagram 5: Blocked routes and shortest path](../images/005-barriers-shortest-path.svg)

![Diagram 6: Numbered landmarks](../images/006-numbered-landmarks.svg)

![Diagram 7: Mental rotation](../images/007-mental-rotation.svg)

![Diagram 8: Rotation and reflection](../images/008-mirror-orientation.svg)

![Diagram 9: Comparing network paths](../images/009-network-paths.svg)

![Diagram 10: Decision criteria](../images/010-decision-criteria.svg)

![Diagram 11: Decision tree](../images/011-decision-tree.svg)

![Diagram 12: Review and accuracy](../images/012-review-accuracy.svg)

## Common errors to avoid

- Confusing the map's north direction with the physical top of a rotated page.
- Treating left and right as fixed compass directions.
- Reversing x and y when reading coordinates.
- Counting a diagonal move as one grid step when only horizontal and vertical movement is allowed.
- Choosing a short path before checking barriers.
- Forgetting to include every link when adding route distance.
- Rotating a shape when the task asks for a mirror image.
- Applying an invented tie-break rule.
- Making a decision from missing or unverified information.
- Treating supplementary practice as an official description of the live test.

## Personal review checklist

After every exercise, ask:
1. Did I read the map legend and orientation?
2. Did I locate the correct starting point and destination?
3. Did I track directions and coordinates consistently?
4. Did I remove blocked paths before comparing routes?
5. Did I use the exact decision rule given in the question?
6. Did I verify the chosen route or option?

Record the error type: **direction error**, **coordinate error**, **distance error**, **barrier missed**, **rotation error**, **constraint missed** or **unsupported assumption**. Practise the error type you made rather than repeating random questions.

## Important reminder

This chapter teaches general spatial reasoning and structured decision-making. It is not a complete reproduction of any RDSO test booklet, a prediction of the live test, or a substitute for official instructions. RDSO notes that its illustrative test names can change. Follow the current recruitment notice and the instructions provided during the actual assessment.

## References

- Research Designs and Standards Organisation (RDSO), *Assistant Station Master – Guidelines*, including illustrative Spatial Scanning and Information Ordering test references: https://rdso.indianrailways.gov.in/works/uploads/File/ASM_guidline.pdf
- Ministry of Railways / Press Information Bureau, *Indian Railways to Recruit 1,265 Station Masters Nationwide*, 27 October 2026: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2329071
- Newcombe, N. S. (2024), *Spatial Cognition*, Open Encyclopedia of Cognitive Science, MIT Press: https://oecs.mit.edu/pub/or750iar/


## PDF and answer key

- [Illustrated 15-page PDF](011-decision-making-and-spatial-awareness.pdf)
- [Separate explained answer key](../answer-keys/011-decision-making-and-spatial-awareness-answer-key.md)

---

**Next lesson:** Chapter 110 – Speed, Accuracy and Performance Review (Lesson 012 of 012).
