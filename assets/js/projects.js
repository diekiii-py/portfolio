(function() {
	var projects = [
		{
			slug: 'delphi',
			title: 'Project DELPHI',
			category: 'Interaction design · Search and rescue',
			summary: 'A smart-buoy and thermal-drone concept with a real-time dispatcher dashboard for maritime search and rescue.',
			previewClass: 'project-preview--delphi',
			role: 'Lead UX Researcher & Visual Systems Designer',
			context: 'EIT Summer School multidisciplinary innovation project.',
			methods: 'Stakeholder interviews, journey mapping, Figma, STM32U5, thermal and motion sensors',
			brief: 'Explore how a connected buoy network and dispatcher interface could help identify and verify distress incidents involving vessels without transponders.',
			problem: 'Small vessels can be difficult to detect in open water, and reports may arrive late or lack enough detail to guide a response.',
			insight: 'The concept should not depend on people in distress sending a signal. Dispatchers also need prioritized, changing information and a way to verify an alert before directing response resources.',
			design: 'Developed a three-tier detection concept combining reports, buoy sensor signals, and checkpoint alerts. The dashboard presents alert levels, drift projections, and a proposed thermal-drone verification flow.',
			outcome: 'Built a laboratory proof of concept with microcontrollers, sensors, and a web dashboard, then demonstrated a simulated detection and verification sequence.'
		},
		{
			slug: 'grolsch',
			title: 'Grolsch Connect',
			category: 'UX research · B2B web usability',
			summary: 'Eye-tracking and usability testing exposed ordering friction in a wholesale portal.',
			previewClass: 'project-preview--grolsch',
			role: 'Lead UX Researcher & Usability Analyst',
			context: 'University of Twente BMS Lab usability project for Royal Grolsch N.V.; 9 participants.',
			methods: 'Tobii Pro Fusion eye-tracking, think-aloud testing, System Usability Scale',
			brief: 'Evaluate the tank-beer ordering journey in Grolsch Connect and identify ways to support hospitality customers moving from phone orders to self-service.',
			problem: 'Participants had trouble finding previous orders and some missed the minimum order quantity, which was presented in a hover tooltip.',
			insight: 'Important transaction information should be visible without hover, and frequently used ordering tasks should not be buried in account navigation.',
			design: 'Proposed a simpler ordering path, inline minimum-order information, clearer price and delivery details, and more direct access to saved orders.',
			outcome: 'Testing with nine participants found that 6/9 missed the minimum order quantity and 5/9 encountered pathing errors. The study produced a focused redesign framework.'
		},
		{
			slug: 'dancehub',
			title: 'DanceHub',
			category: 'Product design · Rehearsal learning',
			summary: 'A dance-practice concept shaped by dancer surveys, diary studies, and interviews.',
			previewClass: 'project-preview--dancehub',
			role: 'Project Lead & Lead UX Designer',
			context: 'University of Twente and Aalto University project for independent dancers.',
			methods: 'Survey (N=16), two-week diary study (N=5), interviews (N=3), Figma, usability evaluation',
			brief: 'Make at-home choreography practice more guided, from learning individual movements to planning group formations.',
			problem: 'General video platforms lack the playback and learning tools dancers need to review difficult steps, practise at a manageable pace, and plan formations.',
			insight: 'Dancers switch between active physical practice and lower-energy preparation, while piecing together separate tools for mirroring, looping, and formation planning.',
			design: 'Designed a high-fidelity practice prototype with mirrored video, adjustable looping and speed, a Technique Mode overlay, and split-screen formation planning.',
			outcome: 'Usability evaluation informed an integrated set of rehearsal features for solo and group practice.'
		},
		{
			slug: 'carl',
			title: 'Carl the Hospital Chameleon',
			category: 'Human-robot interaction · Paediatric care',
			summary: 'A non-verbal social robot concept for distraction and comfort during hospital procedures.',
			previewClass: 'project-preview--carl',
			role: 'Interaction Designer & Hardware Prototyper',
			context: 'University of Twente Human-Robot Interaction project.',
			methods: 'HRI literature review, Wizard-of-Oz testing, 3D printing, Arduino/ESP32, LED matrices',
			brief: 'Explore how a child-friendly social robot could offer distraction without relying on speech during medical procedures.',
			problem: 'A humanoid robot can imply conversational abilities it does not have, while a basic toy may not sustain a child’s attention.',
			insight: 'An animal-like form and non-verbal signals can communicate warmth without setting expectations of human conversation.',
			design: 'Prototyped a chameleon with expressive LED eyes, head tracking, soft tactile surfaces, semantic-free sounds, and a simple touch interaction.',
			outcome: 'Created a physical interaction prototype demonstrating a non-verbal approach to engagement and distraction.'
		},
		{
			slug: 'adhdino',
			title: 'ADHDino',
			category: 'Accessible learning · Web development',
			summary: 'A block-based coding editor concept with structured learning support for teens with ADHD.',
			previewClass: 'project-preview--adhdino',
			role: 'UX Researcher & Educational UI Designer',
			context: 'TU Eindhoven course project for high-school students learning with Blockly and Arduino.',
			methods: 'Accessibility research, Google Blockly, JavaScript, Arduino prototyping',
			brief: 'Adapt a visual programming workspace to make introductory coding more manageable for students with ADHD.',
			problem: 'Large sets of blocks and open-ended tasks can make it difficult to decide where to begin and keep track of progress.',
			insight: 'Breaking a task into a few visible steps and providing timely feedback can reduce the amount of information learners must manage at once.',
			design: 'Designed a guided sidebar with short steps, progress feedback, a supportive mascot, focus-and-break prompts, and physical Arduino activities.',
			outcome: 'Built a block-based learning concept that pairs step-by-step guidance with hands-on coding activities.'
		},
		{
			slug: 'parental-support',
			title: 'Parental Workplace Support',
			category: 'UX research · Workplace service',
			summary: 'A digital service concept for finding and using workplace lactation facilities.',
			previewClass: 'project-preview--parental',
			role: 'Lead UX Researcher & UI Designer',
			context: 'University of Twente human-centered design project.',
			methods: 'Semi-structured interviews, think-aloud sessions, journey mapping, Figma',
			brief: 'Investigate workplace pumping experiences and design a service concept to make facilities and support easier to access.',
			problem: 'Unclear room availability, awkward access processes, and limited information about facilities can make pumping at work stressful.',
			insight: 'Employees need practical information about rooms as well as a private, low-friction way to find and use them.',
			design: 'Proposed a floor-plan availability map, room booking, amenity information, reviews, and an optional peer-support forum.',
			outcome: 'Developed a digital workplace-support prototype informed by interviews and journey mapping.'
		},
		{
			slug: 'flowering',
			title: 'Flowering, Not Withering',
			category: 'Health and wellbeing · Inclusive interaction',
			summary: 'A nature-inspired concept for encouraging everyday movement among older women with limited mobility.',
			role: 'Lead UX Researcher & System Designer',
			context: 'University of Twente health and wellbeing design project.',
			methods: 'Literature review, cross-cultural interviews, co-design workshop, paper prototyping',
			brief: 'Explore a dignified, low-effort way to support regular movement in older women with limited mobility.',
			problem: 'Fitness tools can feel clinical, demanding, or disconnected from the everyday routines and abilities of their intended users.',
			insight: 'Movement is often part of domestic life, and progress should reflect personal capacity rather than compare users against a single target.',
			design: 'Designed a digital picture frame where a plant grows with daily movement, with adaptable goals and decorative sensors for mobility aids.',
			outcome: 'Produced a nature-based digital-physical concept and an evaluation approach using paper prototypes and participatory feedback.'
		},
		{
			slug: 'hooked',
			title: 'Hooked!',
			category: 'Game design · Unity',
			summary: 'A 2D platform game where a fishing rod gives players several ways to move through a level.',
			role: 'Lead Game Designer & Mechanics Prototyper',
			context: 'University of Twente game design team project, Fishy Business.',
			methods: 'Unity 2D, C# physics, pixel art, MDA framework, Self-Determination Theory',
			brief: 'Create a distinctive platforming experience around a fishing rod used for swinging, pulling, and vaulting.',
			problem: 'A precision platformer needs challenging movement that remains understandable and rewarding rather than frustrating.',
			insight: 'Players benefit from learning mechanics progressively and having more than one way to overcome obstacles.',
			design: 'Developed three grapple movement modes and paired them with custom pixel art, varied environments, and humorous character dialogue.',
			outcome: 'Produced a playable Unity demonstrator combining physics-based movement with a light narrative.'
		},
		{
			slug: 'adhd-warehouse-game',
			title: 'ADHD Asymmetric Co-op Warehouse Game',
			category: 'Game design · Neurodiversity',
			summary: 'A two-player game concept using asymmetric roles to encourage communication and shared problem solving.',
			role: 'Game Designer',
			context: 'University game design essay and concept project.',
			methods: 'Game-mechanics research, role and interface design, scenario prototyping',
			brief: 'Explore how cooperative play could help players practise communication and task coordination.',
			problem: 'Planning and sequencing multi-step tasks can be difficult, while conventional learning tools may feel overly clinical.',
			insight: 'Giving players different information and responsibilities creates a reason to communicate and ask for help.',
			design: 'Designed Manager and Floor Worker roles with separate dashboards, shared objectives, timed interruptions, and role switching.',
			outcome: 'Developed a theoretical game concept that frames executive-function challenges as collaborative play.'
		},
		{
			slug: 'mystic-garden',
			title: 'Mystic Garden',
			category: 'Spatial interaction · Research through Design',
			summary: 'An interactive room installation exploring tangible interaction and physical wayfinding.',
			role: 'Lead Spatial Designer & Interaction Prototyper',
			context: 'University of Twente Research through Design project.',
			methods: 'Iterative spatial prototyping, OpenCV, Python, paper craft, lighting and sound',
			brief: 'Create an immersive physical-digital garden where visitors can discover interactions through the space itself.',
			problem: 'Complex instructions and crowded layouts can distract from the experience and make it unclear how to participate.',
			insight: 'Clear spatial cues and tangible props can invite exploration more naturally than a screen full of directions.',
			design: 'Combined a softly lit room, handcrafted flowers and butterfly props, and computer-vision-triggered projections.',
			outcome: 'Iterated from restrictive tables to a more open floor layout with clearer paths and tangible interaction points.'
		},
		{
			slug: 'hex2o',
			title: 'Hex2O',
			category: 'Product design · Sustainable IoT',
			summary: 'A shower water-monitoring prototype pairing a compact device with a mobile companion concept.',
			role: 'Hardware Engineer & Mobile UI Designer',
			context: 'TU Eindhoven course 4WBB0 final hardware project.',
			methods: 'Arduino Nano, flow and temperature sensors, Bluetooth, 3D printing, mobile UI design',
			brief: 'Design an affordable, easy-to-install device that makes shower water use more visible.',
			problem: 'Water and energy use during showering is difficult to notice in the moment, while existing meters may be costly or cumbersome.',
			insight: 'Immediate feedback and simple installation can make resource use easier to understand without interrupting the activity.',
			design: 'Built a prototype with an inline flow sensor, temperature sensor, buzzer, and companion app concept for usage history and limits.',
			outcome: 'Assembled a prototype under the project’s €50 target and calibrated its flow measurement in lab testing.'
		},
		{
			slug: 'padel-anc',
			title: 'Mobile Padel Court Active Noise Control',
			category: 'Acoustic engineering · Simulation',
			summary: 'A study of speaker arrays as a possible way to reduce low-frequency noise from mobile padel courts.',
			role: 'Acoustic Modeler & Research Analyst',
			context: 'TU Eindhoven course 7SAX0 acoustic engineering project.',
			methods: 'Bose Modeler, MATLAB acoustic tools, noise sensors, loudspeaker-array modelling',
			brief: 'Investigate whether active noise control could reduce noise from temporary padel courts near homes.',
			problem: 'Impact sounds from rackets and glass walls can disturb nearby residents, and low-frequency sound is challenging to block.',
			insight: 'A potential active-noise-control setup needs to account for impact locations, sensor placement, and where sound is measured.',
			design: 'Modelled reference microphones and perimeter speakers intended to produce phase-inverted sound near court boundaries.',
			outcome: 'Produced a simulation-based feasibility study and a proposed array configuration for further testing.'
		},
		{
			slug: 'notifications-sart',
			title: 'Mobile Phone Notifications & Sustained Attention',
			category: 'Human-technology interaction · Quantitative research',
			summary: 'A controlled study examining unattended phone notifications during a sustained-attention task.',
			role: 'Researcher & Analyst',
			context: 'University research project; 48 university student participants.',
			methods: 'Sustained Attention to Response Task, controlled notification conditions, statistical analysis',
			brief: 'Examine whether receiving a phone notification can affect attention even when the phone is not actively used.',
			problem: 'The effect of unattended notification sounds or vibrations on performance is less obvious than the distraction caused by checking a phone.',
			insight: 'Notification cues may interrupt attention without requiring a person to pick up or interact with a device.',
			design: 'Compared a baseline task condition with a condition that included notification stimuli during the attention task.',
			outcome: 'Analysed task performance across conditions to inform discussion of notifications and digital wellbeing.'
		},
		{
			slug: 'instagram-life-satisfaction',
			title: 'Instagram, Life Satisfaction & Social Comparison',
			category: 'UX research · Qualitative diary study',
			summary: 'A diary study of how everyday Instagram use relates to young adults’ mood and social comparison.',
			role: 'Lead Qualitative Researcher & Analyst',
			context: 'University of Twente qualitative research project.',
			methods: 'Three-day morning and evening diary protocol, thematic analysis',
			brief: 'Understand how the Instagram content people see relates to their daily mood, self-perception, and motivation.',
			problem: 'Broad claims about social media’s effects can miss how everyday experiences differ by content and context.',
			insight: 'Diary entries described boredom as a common reason for opening the app, while emotional responses varied with the content viewed.',
			design: 'Created a structured diary protocol capturing usage, content, mood, and reflections at two points each day.',
			outcome: 'Thematic analysis highlighted both social comparison and positive inspiration as parts of participants’ reported experiences.'
		},
		{
			slug: 'robot-cuteness',
			title: 'Robot Cuteness, Scenario Framing & Empathy',
			category: 'Human-robot interaction · Bachelor thesis',
			summary: 'A quantitative study of robot appearance, narrative framing, and empathy after a robot error.',
			role: 'Lead Researcher & Thesis Author',
			context: 'TU Eindhoven Bachelor End Project; 241 participants recruited via Prolific.',
			methods: 'Factorial online study, empathy and mind-perception measures, ANOVA and regression',
			brief: 'Study how robot appearance and scenario framing relate to empathy for a robot and the person affected by its mistake.',
			problem: 'Designers need to understand whether cues such as cuteness influence how people judge robots after errors.',
			insight: 'The reported analysis found that perceived cuteness related to empathy for the robot without reducing empathy for the human victim.',
			design: 'Compared robot images and four narrative framing conditions using structured scenarios and established survey measures.',
			outcome: 'Produced findings on how appearance and framing may shape responses to robot mistakes, with implications for HRI design.'
		},
		{
			slug: 'slumbering-mystic-garden',
			title: 'The Slumbering Mystic Garden',
			category: 'Experiential design · Interactive installation',
			summary: 'A multisensory amusement-park installation concept for drawing, scanning, and animating butterflies.',
			role: 'Lead Interaction Designer & Creative Technologist',
			context: 'Experiential spatial design project for a theme-park transition space.',
			methods: 'OpenCV, MediaPipe, Python, physical craft, visitor testing',
			brief: 'Create a calmer, playful transition experience between high-energy amusement-park attractions.',
			problem: 'A busy park offers few moments for visitors to pause, and complicated interaction rules can discourage participation.',
			insight: 'Visitors responded to clear, embodied interactions; drawing a butterfly and moving arms to make it fly offered a legible shared activity.',
			design: 'Combined a softly lit garden, a paper-butterfly scanner, a central digital canopy, and body-tracked movement.',
			outcome: 'Refined the concept around a simple draw-scan-flap loop that invites individual and group participation.'
		},
		{
			slug: 'crossing-the-road',
			title: 'Crossing the Road',
			category: 'Assistive technology · Wearable interaction',
			summary: 'A wearable radar and haptic-aid concept for visually impaired pedestrians crossing roads.',
			role: 'Researcher & System Designer',
			context: 'TU Eindhoven Control Systems Technology project PRE2024_3_Group18.',
			methods: 'User interviews and surveys, radar sensing, MATLAB signal processing, haptic prototyping',
			brief: 'Explore a hands-free system that could provide information about approaching traffic at uncontrolled crossings.',
			problem: 'Judging vehicle speed and distance can be difficult when traffic is quiet, noisy, or moving quickly, and hands may already be occupied.',
			insight: 'A wearable system should preserve hands-free use and communicate through a discreet channel that is not masked by traffic noise.',
			design: 'Designed a concept using shoulder-mounted radar sensors, signal processing, and a wrist-worn vibration interface.',
			outcome: 'Developed and tested system components, including a wearable prototype and radar simulation, as a proof of concept.',
			images: {
				hero: {
					src: 'images/Physical_Protoype_Group_18_(worn).jpg',
					alt: 'Wearable road-crossing prototype shown on a person.',
					caption: 'Wearable prototype exploring shoulder-mounted sensors.'
				},
				design: {
					src: 'images/Wristband2.png',
					alt: 'Haptic feedback wristband prototype.',
					caption: 'Wristband concept for communicating crossing status through vibration.'
				},
				outcome: {
					src: 'images/Radar_simulation.gif',
					alt: 'Animation of a radar target-detection simulation.',
					caption: 'Radar simulation for detecting and tracking approaching traffic.'
				}
			}
		}
	];

	var caseStudies = {
		delphi: [
			['Project overview', 'Project DELPHI explores an autonomous buoy network and dispatcher dashboard for detecting and verifying distress incidents involving vessels that may be invisible to conventional tracking.'],
			['Exploration / Discovery', 'Interviews with search-and-rescue coordinators highlighted delayed alerts as a critical risk. Detection needs to work passively, while dispatchers need clear alert priorities that avoid fatigue from false alarms.'],
			['UX design process', 'A three-tier verification flow combines external reports, buoy sensor anomalies, and drone checks. High-contrast alert cards and live drift-vector overlays make urgency and projected vessel locations easier to scan.'],
			['Final design', 'The concept pairs a dispatcher telemetry dashboard with STM32U5 sensor nodes using thermal infrared sensors and accelerometers. The dashboard proposes 60-second drift updates and a thermal-drone verification flow.'],
			['Impact', 'Laboratory proof-of-concept testing demonstrated a simulated detection-to-verification sequence in under two minutes, with staged verification intended to reduce false deployments.'],
			['Learnings', 'Crisis interfaces depend on clear urgency cues and actionable information. Sensor data becomes useful to people only when translated into understandable decisions.']
		],
		'slumbering-mystic-garden': [
			['Project overview', 'The Slumbering Mystic Garden is an embodied mixed-reality installation where visitors draw paper butterflies, bring them to life on a spatial display, and guide them with body movement.'],
			['Exploration / Discovery', 'Observation of visitors moving between high-energy attractions showed that text-heavy mini-games interrupted immersion. Iterations pointed to arm-flapping as an intuitive, joyful gesture for making a butterfly fly.'],
			['UX design process', 'A softly lit room, moss mats, glowing tables, and a clear path guide visitors toward a butterfly-scanning station. OpenCV detects the drawings, while MediaPipe maps arm movement to butterfly flight.'],
			['Final design', 'Visitors color and scan a paper butterfly, then use their arms to control it on a large display. Synchronized movement can trigger a shared rainbow light effect.'],
			['Impact', 'Trial visitors spontaneously coordinated their movements without verbal instructions, and could keep their paper drawings as souvenirs connecting the physical and digital experience.'],
			['Learnings', 'Physical-first interactions can create stronger emotional resonance than complex on-screen instructions. The room itself can communicate where to go and what to do.']
		],
		'mystic-garden': [
			['Project overview', 'This Research through Design study used the Mystic Garden installation to investigate how room layout, props, and spatial affordances influence visitor agency and immersion.'],
			['Exploration / Discovery', 'Early versions included multiple stamp tables, wands, and instruction posters. These competing cues confused visitors and created bottlenecks, revealing the value of testing the physical environment as part of the interface.'],
			['UX design process', 'Across three iterative redesign cycles, redundant props were removed, a floor-based interaction mat was introduced, and directional light paths clarified movement. Video observation tracked visitor routes, dwell time, and interaction.'],
			['Final design', 'The streamlined layout centers on one scanning workstation, a floor interaction mat, and an unobstructed projection, with ambient lighting drawing attention to key activity areas.'],
			['Impact', 'The study reported doubled visitor dwell time after simplifying the room and used the iterations to formulate spatial design guidance for physical-digital installations.'],
			['Learnings', 'A physical environment is part of the user interface. Removing props and interactions can improve agency more than adding new features.']
		],
		carl: [
			['Project overview', 'Carl is a chameleon-shaped social robot designed to offer hospitalized children non-verbal distraction and comfort during medical procedures.'],
			['Exploration / Discovery', 'HRI literature informed a zoomorphic design that can feel warm without implying human-level conversation. Expressive lights and semantic-free sounds offer ways to communicate affect without speech.'],
			['UX design process', 'A 3D-printed internal frame supports a servo-driven neck, face tracking, and LED eye expressions. Tactile back panels add a simple color-matching game for distraction.'],
			['Final design', 'The prototype combines a soft plush exterior, face-tracking head movement, expressive LED eyes, chirp audio, and an interactive game on its back.'],
			['Impact', 'Live demonstrations showed children approaching, petting, and engaging in non-verbal play with the robot, supporting further exploration of the comforting form and interaction.'],
			['Learnings', 'Setting realistic expectations is important in social-robot design. Combining tactile, visual, and audio cues creates a richer presence without requiring natural-language interaction.']
		],
		'robot-cuteness': [
			['Project overview', 'This bachelor thesis examined how robot appearance and scenario framing influence empathy toward a robot and a person affected by a robot error.'],
			['Exploration / Discovery', 'The study drew on cuteness, mind-perception, and empathy research to ask whether visual cuteness softens judgments of robot mistakes at the expense of empathy for a human victim.'],
			['UX design process', 'A 2×4 factorial study compared cute and non-cute robot images across four narrative framings. Standardized privacy-violation scenarios and established cuteness and empathy measures were used with 241 participants.'],
			['Final design', 'The research produced a quantitative framework relating visual features and scenario framing to empathy and blame judgments, analyzed using ANOVA and regression.'],
			['Impact', 'Results indicated that perceived cuteness increased empathy for a robot without reducing empathy for the human victim. Socio-emotional framing increased forgiveness, while combining it with high cuteness could overload cues.'],
			['Learnings', 'Visual design can shape responses to robot failures, making careful measurement and ethical consideration essential when designing social robots.']
		],
		hex2o: [
			['Project overview', 'Hex2O is an affordable shower-monitoring concept pairing a self-installable water and temperature meter with a mobile app for tracking consumption.'],
			['Exploration / Discovery', 'Existing smart meters can be costly or difficult to install. Students and renters need an inexpensive device that installs quickly and encourages conservation without abruptly shutting off water.'],
			['UX design process', 'A waterproof 3D-printed enclosure houses an Arduino Nano, flow and temperature sensors, buzzer, and Bluetooth. The app concept supports personal limits and historical consumption views.'],
			['Final design', 'The hexagonal device provides gentle audio feedback when a chosen limit is reached, while the companion app presents shower metrics, cost estimates, and conservation badges.'],
			['Impact', 'Lab testing reported a flow-measurement error below 3.5% at 10 L. The prototype cost €43.94, with an estimated potential saving of up to 7,700 L of water per user annually.'],
			['Learnings', 'Gentle, timely feedback can support habit change without punitive controls. Calibration and careful component choices help keep a useful prototype affordable.']
		],
		flowering: [
			['Project overview', 'Flowering is a domestic digital-physical concept that encourages everyday movement among older women with limited mobility through a calm, nature-based metaphor.'],
			['Exploration / Discovery', 'Literature review, interviews, and co-design sessions highlighted that rigid targets and medicalized devices can feel stigmatizing. Participants’ movement is often connected to daily routines and social visits.'],
			['UX design process', 'The interface was shaped like a framed watercolor, decorative botanical sensor clips were designed for mobility aids, and personal goals were scaled to each person’s capacity.'],
			['Final design', 'Movement gradually blooms a digital flower on a home display; when activity drops, the plant rests rather than dying. An optional private community garden supports sharing with friends.'],
			['Impact', 'The project developed a design framework for a dignified, non-clinical activity intervention that values personal progress over universal step counts.'],
			['Learnings', 'Health technology should protect dignity and fit the home. Progress indicators should reflect individual ability instead of comparing people against a single standard.']
		],
		'crossing-the-road': [
			['Project overview', 'Crossing the Road explores a hands-free radar and haptic aid to help visually impaired pedestrians judge approaching traffic at uncontrolled crossings.'],
			['Exploration / Discovery', 'Interviews and surveys with 17 people highlighted the need to keep hands free, avoid audio cues masked by traffic, and place sensors somewhere stable rather than on a moving cane.'],
			['UX design process', 'The team calculated an 82.44 m detection requirement for a defined road-crossing scenario, developed MATLAB MFSK processing to filter unwanted targets, and designed distinct wrist vibration patterns.'],
			['Final design', 'A shoulder-mounted radar harness provides a stable view of traffic, while a wristband communicates standby, safe-to-cross, and approaching-hazard states through haptics.'],
			['Impact', 'MATLAB simulations demonstrated range and velocity tracking beyond 82.4 m under free-space conditions. The work established a proof of concept rather than a validated safety product.'],
			['Learnings', 'Sensor placement is as important as signal processing. In safety-critical settings, clear and dependable feedback is essential to user confidence.']
		],
		adhdino: [
			['Project overview', 'ADHDino is a guided visual programming environment designed to make introductory coding more manageable for teens with ADHD.'],
			['Exploration / Discovery', 'Research on working memory and executive function informed the need to reduce the number of choices visible at once and break larger programming tasks into short, achievable steps.'],
			['UX design process', 'A guided sidebar limits instructions to at most three blocks at a time. Progress feedback, an animated mascot, a Pomodoro rest cycle, and hands-on Arduino tutorials support focus.'],
			['Final design', 'The web IDE combines a simplified Blockly workspace with micro-step guidance and physical projects such as LED Tic-Tac-Toe and Simon Says.'],
			['Impact', 'The project delivered a functional learning platform and reported successful hardware execution by neurodiverse testers using the guided activities.'],
			['Learnings', 'Reducing choice overload and making progress visible can support a wide range of learners. Gamified feedback works best when it reinforces meaningful progress.']
		],
		'parental-support': [
			['Project overview', 'This workplace support platform helps returning mothers locate, reserve, and learn about workplace lactation rooms while providing optional peer support.'],
			['Exploration / Discovery', 'Interviews and journey mapping surfaced stress caused by unclear room locations, key handoffs, limited privacy, and social isolation. Employees need transparent availability and practical facility information.'],
			['UX design process', 'The concept combines an interactive floor plan with available, occupied, and reserved states; lightweight booking; anonymous check-in; room amenity details; and a peer forum.'],
			['Final design', 'A responsive web prototype brings together room discovery, reservations, amenity verification, reviews, and an employee community board.'],
			['Impact', 'Think-aloud evaluations with three participants indicated that visible room status and simpler booking could reduce access friction and uncertainty.'],
			['Learnings', 'Privacy and anonymity matter when designing workplace tools for personal health routines. Clear operational status can prevent unnecessary coordination and embarrassment.']
		],
		'adhd-warehouse-game': [
			['Project overview', 'This two-player cooperative game concept explores executive-function strategies through an asymmetric warehouse-management challenge.'],
			['Exploration / Discovery', 'The design mapped different planning and execution challenges to complementary player roles, asking how play could make communication and cognitive strategies tangible.'],
			['UX design process', 'The Manager plans schedules but cannot see aisle obstacles; the Floor Worker navigates the warehouse but cannot see order priorities. Mandatory role swaps expose both players to each perspective.'],
			['Final design', 'The game blueprint includes separate planning and navigation interfaces, conveyor-jam events, shared objectives, and communication reward loops.'],
			['Impact', 'The project produced a game-design framework in which information asymmetry creates a practical reason to communicate, coordinate, and delegate.'],
			['Learnings', 'Game mechanics can make abstract cognitive challenges discussable. Asymmetric roles need balanced information so that cooperation remains meaningful.']
		],
		grolsch: [
			['Project overview', 'This study evaluated Grolsch Connect, Royal Grolsch’s B2B ordering portal, to understand why hospitality businesses continued to place tank-beer orders by phone.'],
			['Exploration / Discovery', 'Nine participants completed eye-tracking and think-aloud sessions. Six missed the minimum order quantity hidden in a hover tooltip, and five struggled to find previous orders in nested account navigation.'],
			['UX design process', 'The redesign recommendations create a linear select–verify–confirm flow, make minimum-order requirements visible beside quantity controls, and promote saved orders to the dashboard.'],
			['Final design', 'The study delivered a low-clutter ordering framework that prioritizes visible constraints, immediate price and delivery information, and direct access to repeat orders.'],
			['Impact', 'The research gave Royal Grolsch an actionable redesign blueprint grounded in observed usability and eye-tracking evidence.'],
			['Learnings', 'Critical transaction information should never depend on hover. B2B users need speed and transparency more than promotional visual content.']
		],
		'notifications-sart': [
			['Project overview', 'This controlled study investigated whether unattended phone notifications affect sustained attention when participants do not interact with their phones.'],
			['Exploration / Discovery', 'The research extended prior work on phone notifications by separating passive alert exposure from active phone use and examining its effect during a cognitive task.'],
			['UX design process', 'Forty-eight students completed a Sustained Attention to Response Task. The protocol compared a baseline block with a block where the experimental group received notification sounds or vibrations.'],
			['Final design', 'The study analyzed reaction times, commission errors, and omission errors using statistical comparisons of the task conditions.'],
			['Impact', 'The results reported a significant increase in commission errors following unattended notification cues, suggesting that passive alerts can disrupt sustained attention.'],
			['Learnings', 'Notification design should support batching and focus modes. A controlled baseline is necessary to isolate the effect of a specific interruption.']
		],
		'padel-anc': [
			['Project overview', 'This acoustic engineering study explored an active noise-control system intended to reduce low-frequency noise from mobile padel courts near residential areas.'],
			['Exploration / Discovery', 'Analysis focused on how low-frequency impact sounds travel beyond courts and how destructive phase interference could potentially reduce sound at selected locations.'],
			['UX design process', 'Bose Modeler simulations informed reference microphone placement near impact walls and secondary speakers around court perimeters.'],
			['Final design', 'The proposed system combines impact sensing, real-time phase inversion, and directional anti-noise speakers positioned around a temporary court.'],
			['Impact', 'Simulation work produced a feasibility framework and array layout for further measurement; it did not establish real-world noise reduction.'],
			['Learnings', 'Acoustic experience affects the surrounding community as well as players. Field testing and careful sensor placement are essential for validating active noise-control concepts.']
		],
		dancehub: [
			['Project overview', 'DanceHub is a choreography learning and rehearsal platform that brings video practice, technique guidance, and formation planning together.'],
			['Exploration / Discovery', 'Research included surveys with 16 dancers, a two-week diary study with five dancers across 14 practice sessions, and three interviews. Participants patched together separate tools for mirroring, looping, and formations.'],
			['UX design process', 'The prototype integrates mirrored playback, adjustable speed and A–B loops, Technique Mode with step breakdowns, and desktop formation planning paired with mobile controls.'],
			['Final design', 'A high-fidelity Figma prototype supports individual rehearsal, step-by-step learning, song discovery, and group formation maps.'],
			['Impact', 'Task-based usability evaluations informed a connected set of rehearsal features intended to help dancers practise with greater focus and motivation.'],
			['Learnings', 'Everyday workarounds reveal unmet needs. Supporting both physical practice and lower-energy mental preparation creates a more complete learning experience.']
		],
		'instagram-life-satisfaction': [
			['Project overview', 'This qualitative study explored how everyday Instagram use relates to young adults’ life satisfaction, mood, motivation, and social comparison.'],
			['Exploration / Discovery', 'Participants completed morning and evening diaries over three days, recording usage, content, and emotional shifts. Reflexive thematic analysis identified boredom and procrastination as common triggers.'],
			['UX design process', 'Diary entries were coded to compare experiences across content types and identify both positive inspiration and negative comparison patterns.'],
			['Final design', 'The study produced a thematic framework connecting content, emotional trajectories, and reported behavior to inform digital-wellbeing design.'],
			['Impact', 'Participants often described positive responses to friends’ updates and creative content, challenging the assumption that social comparison is uniformly negative.'],
			['Learnings', 'Qualitative evidence can complicate popular narratives about technology. Short, in-the-moment diaries capture emotional context that retrospective accounts may miss.']
		],
		hooked: [
			['Project overview', 'Hooked! is a 2D Unity platformer in which a fisherman uses a versatile fishing rod to navigate hazardous levels.'],
			['Exploration / Discovery', 'The design applied Mechanics–Dynamics–Aesthetics and Self-Determination Theory to balance competence through gradual learning, autonomy through route choice, and relatedness through humorous dialogue.'],
			['UX design process', 'Custom C# physics in Unity’s FixedUpdate loop supports three grapple modes: swinging to build momentum, pulling toward targets, and vaulting over obstacles.'],
			['Final design', 'The playable PC game features four biomes, hazards, dialogue cutscenes, a speedrun timer, and responsive visual and audio feedback.'],
			['Impact', 'The team delivered a functional Unity game that combines deterministic movement mechanics with a light narrative and distinct environments.'],
			['Learnings', 'Precise movement relies on consistent physics. Strong visual and audio feedback helps difficult mechanics feel responsive and rewarding.']
		]
	};

	var projectCards = {
		delphi: { type: 'Dashboard · IoT', filters: ['hardware-systems', 'ux-research'] },
		'slumbering-mystic-garden': { type: 'Mixed reality', filters: ['xr-spatial', 'games-interactive'] },
		'mystic-garden': { type: 'Spatial experience', filters: ['xr-spatial', 'ux-research'] },
		carl: { type: 'Social robot', filters: ['hardware-systems', 'health-accessibility', 'ux-research'] },
		'robot-cuteness': { type: 'HRI research', filters: ['ux-research'] },
		hex2o: { type: 'IoT app', filters: ['ui-apps', 'hardware-systems'] },
		flowering: { type: 'Health concept', filters: ['health-accessibility', 'ui-apps', 'ux-research'] },
		'crossing-the-road': { type: 'Assistive wearable', filters: ['health-accessibility', 'hardware-systems', 'ux-research'] },
		adhdino: { type: 'Learning app', filters: ['ui-apps', 'games-interactive', 'health-accessibility'] },
		'parental-support': { type: 'Service design', filters: ['ui-apps', 'health-accessibility', 'ux-research'] },
		'adhd-warehouse-game': { type: 'Game concept', filters: ['games-interactive', 'health-accessibility'] },
		grolsch: { type: 'B2B web UI', filters: ['ui-apps', 'ux-research'] },
		'notifications-sart': { type: 'UX research', filters: ['ux-research', 'digital-wellbeing'] },
		'padel-anc': { type: 'Acoustic system', filters: ['hardware-systems'] },
		dancehub: { type: 'Dance app', filters: ['ui-apps', 'ux-research'] },
		'instagram-life-satisfaction': { type: 'UX research', filters: ['ux-research', 'digital-wellbeing'] },
		hooked: { type: 'Video game', filters: ['games-interactive'] }
	};

	projects.forEach(function(project) {
		project.sections = caseStudies[project.slug];
		if (!project.sections) {
			throw new Error('Missing case-study content for project "' + project.slug + '".');
		}
		var cardDetails = projectCards[project.slug];
		if (!cardDetails) {
			throw new Error('Missing project card categories for project "' + project.slug + '".');
		}
		project.type = cardDetails.type;
		project.filters = cardDetails.filters;
	});

	if (window.location.pathname.toLowerCase().endsWith('/project.html')) {
		window.location.replace('projects.html' + window.location.search);
		return;
	}

	var track = document.getElementById('projects-track');
	if (!track) {
		return;
	}

	function createCard(project) {
		var card = document.createElement('figure');
		card.className = 'project-card creative-work';
		card.dataset.filters = project.filters.join(' ');
		card.dataset.search = [
			project.title, project.type, project.category, project.summary, project.role,
			project.context, project.methods, project.filters.join(' ').replace(/-/g, ' ')
		].join(' ').toLowerCase();

		var link = document.createElement('a');
		link.className = 'project-card__hit-area';
		link.href = 'projects.html?project=' + encodeURIComponent(project.slug);
		link.setAttribute('aria-label', 'View ' + project.title + ' case study');
		card.appendChild(link);

		var badge = document.createElement('span');
		badge.className = 'project-card__badge';
		badge.dataset.focus = project.filters[0];
		badge.textContent = project.type;
		card.appendChild(badge);

		var caption = document.createElement('figcaption');
		var type = document.createElement('span');
		type.className = 'project-card__type';
		type.textContent = project.category;
		caption.appendChild(type);

		var title = document.createElement('h3');
		title.textContent = project.title;
		caption.appendChild(title);

		var summary = document.createElement('p');
		summary.textContent = project.summary;
		caption.appendChild(summary);
		card.appendChild(caption);

		return card;
	}

	projects.forEach(function(project) {
		track.appendChild(createCard(project));
	});

	var filterButtons = Array.from(document.querySelectorAll('.project-filter'));
	var search = document.getElementById('project-search');
	var results = document.getElementById('project-results');
	var cards = Array.from(track.querySelectorAll('.project-card'));
	var selectedFilters = new Set();

	function updateProjects() {
		var query = search.value.trim().toLowerCase();
		var visibleCount = 0;
		cards.forEach(function(card) {
			var categories = card.dataset.filters.split(' ');
			var matchesCategory = selectedFilters.size === 0 || categories.some(function(category) {
				return selectedFilters.has(category);
			});
			card.hidden = !matchesCategory || !card.dataset.search.includes(query);
			if (!card.hidden) {
				visibleCount++;
			}
		});
		filterButtons.forEach(function(button) {
			var active = button.dataset.filter === 'all' ? selectedFilters.size === 0 : selectedFilters.has(button.dataset.filter);
			button.classList.toggle('is-active', active);
			button.setAttribute('aria-pressed', String(active));
		});
		results.textContent = visibleCount === 0 ? 'No projects found. Try a different search or category.' :
			visibleCount + (visibleCount === 1 ? ' project' : ' projects') + ' found.';
	}

	filterButtons.forEach(function(button) {
		button.addEventListener('click', function() {
			var filter = button.dataset.filter;
			if (filter === 'all') {
				selectedFilters.clear();
			} else {
				selectedFilters.clear();
				selectedFilters.add(filter);
			}
			updateProjects();
		});
	});
	search.addEventListener('input', updateProjects);
	updateProjects();

	var projectSlug = new URLSearchParams(window.location.search).get('project');
	if (!projectSlug) {
		return;
	}

	var overview = document.getElementById('projects-overview');
	var projectView = document.getElementById('project-view');
	if (!overview || !projectView) {
		throw new Error('Project detail page is missing its overview or project view container.');
	}

	var projectIndex = projects.findIndex(function(project) {
		return project.slug === projectSlug;
	});

	overview.classList.add('is-hidden');
	projectView.classList.remove('is-hidden');

	if (projectIndex === -1) {
		document.title = 'Project not found — Jada van der Heijden';
		document.getElementById('project-category').textContent = 'Selected work';
		document.getElementById('project-title').textContent = 'Project not found';
		document.getElementById('project-summary').textContent = 'That project is not available. Browse all projects to find another one.';
		document.querySelector('.project-snapshot').classList.add('is-hidden');
		return;
	}

	var project = projects[projectIndex];
	document.title = project.title + ' — Jada van der Heijden';
	document.getElementById('project-category').textContent = project.category;
	document.getElementById('project-title').textContent = project.title;
	document.getElementById('project-summary').textContent = project.summary;
	document.getElementById('project-role').textContent = project.role;
	document.getElementById('project-context').textContent = project.context;
	document.getElementById('project-methods').textContent = project.methods;

	var images = project.images || {};

	function createSlot(key, extraClass) {
		var item = images[key];
		if (!item) {
			return null;
		}

		var figure = document.createElement('figure');
		figure.className = 'project-image ' + (extraClass || '');
		figure.dataset.slot = key;

		var frame = document.createElement('div');
		frame.className = 'project-image__frame';

		var image = document.createElement('img');
		image.src = item.src;
		image.alt = item.alt || '';
		image.loading = 'lazy';
		frame.appendChild(image);
		figure.appendChild(frame);

		if (item.caption) {
			var caption = document.createElement('figcaption');
			caption.textContent = item.caption;
			figure.appendChild(caption);
		}
		return figure;
	}

	var heroSlot = createSlot('hero', 'project-image--hero');
	if (heroSlot) {
		var heroWrapper = document.getElementById('project-hero-section');
		heroWrapper.style.backgroundImage = 'url(' + heroSlot.querySelector('img').src + ')';
		heroWrapper.style.backgroundSize = 'cover';
		heroWrapper.style.backgroundPosition = 'center';
	}

	var story = document.getElementById('project-story');
	var bgColors = ['#fff', '#f3eef5', '#fff', '#f3eef5', '#fff', '#f3eef5'];
	project.sections.forEach(function(section, index) {
		var sectionElement = document.createElement('section');
		sectionElement.className = 'wrapper project-section project-story-section';
		sectionElement.style.backgroundColor = bgColors[index % bgColors.length];

		var imageKey = section[0] === 'Final design' && images.design ? 'design' : section[0] === 'Impact' && images.outcome ? 'outcome' : '';
		var row = document.createElement('div');
		row.className = 'project-story-section__row' + (index % 2 === 1 ? ' is-reversed' : '');

		var text = document.createElement('div');
		text.className = 'project-story-section__text';
		var heading = document.createElement('h2');
		heading.textContent = section[0];
		var paragraph = document.createElement('p');
		paragraph.textContent = section[1];
		text.appendChild(heading);
		text.appendChild(paragraph);

		row.appendChild(text);
		var imageSlot = createSlot(imageKey);
		if (imageSlot) {
			row.appendChild(imageSlot);
		} else {
			row.classList.add('is-text-only');
		}
		sectionElement.appendChild(row);
		story.appendChild(sectionElement);
	});

})();
