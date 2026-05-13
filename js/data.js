export const creatures = [
    {
        id: 'whale',
        name: 'WHALE',
        subtitle: 'THE OCEAN GUARDIAN',
        biome: 'Open Ocean',
        sector: 'Ocean Sector 07',
        description: 'Whales are the gentle giants of our oceans, playing a vital role in marine ecosystems. Their migrations connect vast seas, and their songs echo through the blue depths for thousands of miles.',
        tags: [
            { icon: '🌊', label: 'MIGRATORY', value: 'Global Routes' },
            { icon: '📏', label: 'DEEP DIVE', value: '1,000m+' },
            { icon: '🐋', label: 'POD SIZE', value: '4 - 12' }
        ],
        anatomy: [
            { label: 'Dorsal Fin', desc: 'Stabilizes while swimming', x: 70, y: 18 },
            { label: 'Blowhole', desc: 'Breathes at surface', x: 50, y: 8 },
            { label: 'Flukes', desc: 'Powerful tail propulsion', x: 85, y: 75 }
        ],
        stats: {
            size: '25 - 30 m',
            habitat: 'Open Ocean',
            diet: 'Krill, Plankton',
            lifespan: '70 - 90 yrs',
            speed: '5 - 10 knots',
            status: 'Vulnerable'
        },
        missions: [
            { icon: '🌐', title: 'MIGRATION TRACK', desc: 'Follow real-time migration patterns across oceans.' },
            { icon: '📡', title: 'SONAR MAP', desc: 'Listen to whale songs and visualize their acoustic world.' },
            { icon: '🐋', title: 'BREACH STUDY', desc: 'Analyze breaching behavior and environmental factors.' }
        ],
        image: 'whale.svg',
        color: '#00bcd4',
        sceneColor: 0x0a6e8a,
        expeditionLog: { current: 24, total: 42 },
        modelPath: '3d model/blue_whale_-_textured.glb',
        modelScale: 1.0,
        modelPosition: [0, 0, 0],
        modelRotation: [0, -Math.PI / 2, 0]
    },
    {
        id: 'dolphin',
        name: 'DOLPHIN',
        subtitle: 'THE PLAYFUL VOYAGER',
        biome: 'Open Ocean',
        sector: 'Ocean Sector 04',
        description: 'Dolphins are highly intelligent, social mammals known for their curiosity, communication, and remarkable agility in the ocean\'s blue playground.',
        tags: [
            { icon: '🐬', label: 'SOCIAL PODS', value: '5 - 20+ members' },
            { icon: '📡', label: 'ECHOLOCATION', value: 'Active Sonar' },
            { icon: '⚡', label: 'TOP SPEED', value: '35 km/h' }
        ],
        anatomy: [
            { label: 'Dorsal Fin', desc: 'Species-unique markings', x: 62, y: 20 },
            { label: 'Beak', desc: 'Echolocation emitter', x: 30, y: 35 },
            { label: 'Flukes', desc: 'Propulsion & steering', x: 85, y: 72 }
        ],
        stats: {
            size: '2.0 - 3.8 m',
            habitat: 'Open Ocean',
            diet: 'Fish, Squid',
            lifespan: '25 - 40 yrs',
            speed: 'Up to 35 km/h',
            status: 'Least Concern'
        },
        missions: [
            { icon: '📡', title: 'SONAR MAP', desc: 'Visualize underwater terrain using echolocation data.' },
            { icon: '🐬', title: 'POD TRACKING', desc: 'Track dolphin pods and study their movement patterns.' },
            { icon: '🏝️', title: 'REEF PATROL', desc: 'Help monitor reef health and remove debris.' }
        ],
        image: 'dolphin.svg',
        color: '#00e5ff',
        sceneColor: 0x0a8a9e,
        expeditionLog: { current: 18, total: 36 },
        modelPath: '3d model/dolphin.glb',
        modelScale: 1.0,
        modelPosition: [0, -1, 0],
        modelRotation: [0, Math.PI / 2, 0]
    },
    {
        id: 'seahorse',
        name: 'SEAHORSE',
        subtitle: 'THE TINY MYSTIQUE',
        biome: 'Seagrass Beds',
        sector: 'Coastal Sector 02',
        description: 'Masters of disguise and devotion, seahorses drift through seagrass meadows. Small in size yet enigmatic in nature, they captivate with their delicate beauty.',
        tags: [
            { icon: '🎨', label: 'CAMOUFLAGE', value: 'Adaptive color shifts' },
            { icon: '🌿', label: 'SEAGRASS HABITAT', value: 'Sheltered & essential' },
            { icon: '🥚', label: 'MALE BROOD', value: 'Unique parenting role' }
        ],
        anatomy: [
            { label: 'Snout', desc: 'Tube-like for suction feeding', x: 25, y: 28 },
            { label: 'Prehensile Tail', desc: 'Anchors to seagrass', x: 80, y: 65 },
            { label: 'Dorsal Fin', desc: 'Propels slowly forward', x: 50, y: 15 }
        ],
        stats: {
            size: '5 - 15 cm',
            habitat: 'Seagrass Beds',
            diet: 'Zooplankton',
            lifespan: '3 - 5 yrs',
            speed: '~0.03 m/s',
            status: 'Vulnerable'
        },
        missions: [
            { icon: '🌿', title: 'SEAGRASS SURVEY', desc: 'Map and monitor seagrass meadows and health.' },
            { icon: '👁️', title: 'CAMOUFLAGE SCAN', desc: 'Observe color adaptation in dynamic environments.' },
            { icon: '🥚', title: 'BROOD WATCH', desc: 'Document male brood pouch cycles and hatchlings.' }
        ],
        image: 'seahorse.svg',
        color: '#ffeb3b',
        sceneColor: 0x8a9a0a,
        expeditionLog: { current: 12, total: 28 },
        modelPath: '3d model/seahorse_sf.glb',
        modelScale: 1.0,
        modelPosition: [0, -2, 0],
        modelRotation: [0, 0, 0]
    },
    {
        id: 'octopus',
        name: 'OCTOPUS',
        subtitle: 'THE OCEAN GENIUS',
        biome: 'Reef & Deep Sea',
        sector: 'Deep Sector 09',
        description: 'The octopus is a master of camouflage, problem-solving, and escape. With three hearts, blue blood, and a distributed brain, it is one of the most intelligent invertebrates.',
        tags: [
            { icon: '🧠', label: 'INTELLIGENCE', value: 'Tool user, puzzle solver' },
            { icon: '🎨', label: 'CAMOUFLAGE', value: 'Instant skin pattern shift' },
            { icon: '🫀', label: '3 HEARTS', value: '2 branchial + 1 systemic' }
        ],
        anatomy: [
            { label: 'Arms', desc: 'Two-thirds of neurons reside here', x: 25, y: 55 },
            { label: 'Mantle', desc: 'Contains vital organs & beak', x: 50, y: 30 },
            { label: 'Siphon', desc: 'Jet propulsion & ink expulsion', x: 65, y: 20 }
        ],
        stats: {
            size: '0.5 - 6 m',
            habitat: 'Reef & Deep Sea',
            diet: 'Crustaceans, Fish',
            lifespan: '1 - 5 yrs',
            speed: 'Up to 40 km/h (jet)',
            status: 'Least Concern'
        },
        missions: [
            { icon: '🧩', title: 'ESCAPE STUDY', desc: 'Document problem-solving and escape techniques.' },
            { icon: '🎨', title: 'PATTERN RECOG', desc: 'Analyze rapid camouflage pattern generation.' },
            { icon: '🔬', title: 'NEURAL MAP', desc: 'Map distributed neural network across arms.' }
        ],
        image: 'octopus.svg',
        color: '#e91e63',
        sceneColor: 0x8a0a3a,
        expeditionLog: { current: 30, total: 50 },
        modelPath: '3d model/octopus sketchfab2.glb',
        modelScale: 1.0,
        modelPosition: [0, -2, 0],
        modelRotation: [0, 0, 0]
    },
    {
        id: 'mantaray',
        name: 'MANTA RAY',
        subtitle: 'THE GENTLE GLIDER',
        biome: 'Open Ocean',
        sector: 'Ocean Sector 03',
        description: 'Manta rays are graceful filter-feeders that soar through the water with wings spanning up to 7 meters. Their intelligence and curiosity make them a favorite among divers.',
        tags: [
            { icon: '🪽', label: 'WINGSPAN', value: 'Up to 7 m' },
            { icon: '🦈', label: 'FILTER FEEDER', value: 'Plankton specialist' },
            { icon: '🧠', label: 'BRAIN SIZE', value: 'Largest of all fish' }
        ],
        anatomy: [
            { label: 'Cephalic Horns', desc: 'Directs plankton into mouth', x: 25, y: 32 },
            { label: 'Pectoral Wings', desc: 'Effortless gliding motion', x: 65, y: 25 },
            { label: 'Gill Slits', desc: 'Filters plankton from water', x: 45, y: 50 }
        ],
        stats: {
            size: '3.5 - 7 m',
            habitat: 'Open Ocean',
            diet: 'Plankton',
            lifespan: '30 - 50 yrs',
            speed: 'Up to 12 knots',
            status: 'Vulnerable'
        },
        missions: [
            { icon: '🪽', title: 'FLIGHT TRACK', desc: 'Track manta ray flight patterns across currents.' },
            { icon: '🌊', title: 'CURRENT RIDE', desc: 'Study how mantas use ocean currents for travel.' },
            { icon: '🧬', title: 'GENOME MAP', desc: 'Contribute to manta ray genetic research.' }
        ],
        image: 'mantaray.svg',
        color: '#9c27b0',
        sceneColor: 0x4a0a6a,
        expeditionLog: { current: 8, total: 20 },
        modelPath: '3d model/manta_ray_birostris_animated.glb',
        modelScale: 1.0,
        modelPosition: [0, 0, 0],
        modelRotation: [0, Math.PI, 0]
    },
    {
        id: 'seaturtle',
        name: 'SEA TURTLE',
        subtitle: 'THE ANCIENT NAVIGATOR',
        biome: 'Coastal & Open Ocean',
        sector: 'Ocean Sector 05',
        description: 'Sea turtles are living fossils that have navigated our oceans for over 100 million years. They migrate thousands of miles to return to their birthplace to nest.',
        tags: [
            { icon: '🐢', label: 'LONGEVITY', value: '50 - 100 yrs' },
            { icon: '🧭', label: 'NAVIGATION', value: 'Earth\'s magnetic field' },
            { icon: '🏖️', label: 'NESTING', value: 'Returns to birthplace' }
        ],
        anatomy: [
            { label: 'Carapace', desc: 'Bony shell fused to ribs', x: 50, y: 28 },
            { label: 'Flippers', desc: 'Wing-like for long-distance', x: 30, y: 55 },
            { label: 'Beak', desc: 'Serrated for seagrass cutting', x: 18, y: 30 }
        ],
        stats: {
            size: '0.9 - 2.1 m',
            habitat: 'Coastal & Open Ocean',
            diet: 'Seagrass, Jellyfish',
            lifespan: '50 - 100 yrs',
            speed: '2 - 5 km/h',
            status: 'Endangered'
        },
        missions: [
            { icon: '🧭', title: 'MIGRATION MAP', desc: 'Track ancient migration routes across oceans.' },
            { icon: '🏖️', title: 'NEST WATCH', desc: 'Monitor nesting beaches and hatchling success.' },
            { icon: '🗑️', title: 'DEBRIS REMOVAL', desc: 'Clean up ocean plastic affecting turtle habitats.' }
        ],
        image: 'seaturtle.svg',
        color: '#4caf50',
        sceneColor: 0x0a6a3a,
        expeditionLog: { current: 15, total: 35 },
        modelPath: '3d model/sea_turtle.glb',
        modelScale: 1.0,
        modelPosition: [0, 0, 0],
        modelRotation: [0, 0, 0]
    },
    {
        id: 'jellyfish',
        name: 'JELLYFISH',
        subtitle: 'THE DRIFTING DREAMER',
        biome: 'Open Ocean & Deep Sea',
        sector: 'Deep Sector 12',
        description: 'Jellyfish drift through the world\'s oceans with ethereal grace. Their translucent bodies and bioluminescent displays make them living light shows of the deep.',
        tags: [
            { icon: '✨', label: 'BIOLUMINESCENCE', value: 'Natural light show' },
            { icon: '🔄', label: 'IMMORTALITY', value: 'Turritopsis dohrnii' },
            { icon: '🪸', label: 'BLOOM SIZE', value: 'Thousands of individuals' }
        ],
        anatomy: [
            { label: 'Bell', desc: 'Pulsating dome for propulsion', x: 50, y: 20 },
            { label: 'Tentacles', desc: 'Stinging cells for prey capture', x: 40, y: 60 },
            { label: 'Oral Arms', desc: 'Transports food to mouth', x: 55, y: 50 }
        ],
        stats: {
            size: '2 cm - 2 m',
            habitat: 'Open Ocean & Deep Sea',
            diet: 'Plankton, Small Fish',
            lifespan: 'Few months - immortal',
            speed: 'Drift + pulse propulsion',
            status: 'Least Concern'
        },
        missions: [
            { icon: '✨', title: 'BIO-LIGHT MAP', desc: 'Document bioluminescence patterns in the deep.' },
            { icon: '🔬', title: 'IMMORTALITY STUDY', desc: 'Research Turritopsis cellular regeneration.' },
            { icon: '🌊', title: 'BLOOM TRACK', desc: 'Monitor jellyfish bloom patterns and ocean changes.' }
        ],
        image: 'jellyfish.svg',
        color: '#ff4081',
        sceneColor: 0x6a0a4a,
        expeditionLog: { current: 20, total: 38 },
        modelPath: '3d model/glowing jelly fish.glb',
        modelScale: 1.0,
        modelPosition: [0, -3, 0],
        modelRotation: [0, 0, 0]
    }
];
