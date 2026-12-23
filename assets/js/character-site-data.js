export const slideDefinitions = [
  { id: 'character-overview', label: 'Character', iconClass: 'fas fa-address-card' },
  { id: 'starting-stats', label: 'Tech Tree', iconClass: 'fas fa-project-diagram' },
  { id: 'quests', label: 'Quests', iconClass: 'fas fa-scroll' },
  { id: 'achievements', label: 'Achievements', iconClass: 'fas fa-trophy' }
];

export const characterAttributes = [
  {
    id: 'intelligence',
    label: 'Intelligence',
    score: 93,
    detail: 'I like figuring out why a system works, who it rewards and what to build next.',
    bestUse: 'I turn open questions about technology into product decisions.',
    tradeoff: 'Sometimes I keep analyzing when I could already run a small experiment.',
    signalLog: [
      { stamp: 'Age 21', title: 'GitCafe', href: '#quests/gitcafe', text: 'At 21 I started GitCafe. At 25 I sold it to Tencent.' },
      { stamp: 'Tsinghua', title: 'Tsinghua XLP', href: '#quests/tsinghua-xlp', text: 'I built the assignment tracker for Tsinghua’s Extreme Learning Programme.' }
    ],
    proofStack: ['Systems literacy', 'Technical judgment', 'Learning methodology', 'Architecture taste']
  },
  {
    id: 'faith',
    label: 'Faith',
    score: 89,
    detail: 'I’ll work on an idea before there’s a name for it. Getting other people to see the possibility is part of the work.',
    bestUse: 'I can keep a team moving through the uncertainty of a new field.',
    tradeoff: 'I sometimes hold on to an idea after the circumstances have changed.',
    signalLog: [
      { stamp: 'Current', title: 'NONG Studio', href: '#quests/nong-studio', text: 'At NONG Studio I’m bringing film and technology teams together to make AI entertainment.' },
      { stamp: 'Institution', title: 'Shanghai BaiYuLan AI Open Lab', href: '#quests/baiyulan-open-lab', text: 'I co-founded an AI lab with Shanghai Jiao Tong University and helped introduce it at WAIC 2019.' }
    ],
    proofStack: ['Founder conviction', 'Long-horizon bets', 'Institution building', 'Belief under ambiguity']
  },
  {
    id: 'dexterity',
    label: 'Dexterity',
    score: 91,
    detail: 'I love the moment a plan goes live. In a game or at a hackathon, I have to read the room and act fast.',
    bestUse: 'I can get a prototype or an event moving quickly.',
    tradeoff: 'I can move faster than the rest of the team can follow.',
    signalLog: [
      { stamp: 'Hong Kong', title: 'Cyberport Hackathon', href: '#quests/cyberport-hackathon', text: 'I helped organize Hong Kong Cyberport’s first hackathon.' },
      { stamp: 'Play', title: 'Hardcore Gaming', href: '#quests/gaming', text: 'I like the split-second decisions in a firefight and the patience of a no-damage run.' }
    ],
    proofStack: ['Reaction speed', 'Event execution', 'Context switching', 'Pressure control']
  },
  {
    id: 'vitality',
    label: 'Vitality',
    score: 95,
    detail: 'I get energy from people. On stage, on the road or out playing sports, I want to be fully there.',
    bestUse: 'I bring energy to a room, even during a long day.',
    tradeoff: 'I need to leave room for recovery.',
    signalLog: [
      { stamp: 'Media', title: 'CNN / Anthony Bourdain Shanghai Episode', href: '#achievements/cnn-bourdain', text: 'I appeared in Anthony Bourdain’s Shanghai episode on CNN.' },
      { stamp: 'Stage', title: 'TEDx Talks', href: '#achievements/tedx-talks', text: 'I’ve taken the TEDx stage three times.' }
    ],
    proofStack: ['Public presence', 'Life appetite', 'Stage clarity', 'Social energy']
  },
  {
    id: 'endurance',
    label: 'Endurance',
    score: 88,
    detail: 'Archery taught me how to practice when progress is too small to see from one day to the next.',
    bestUse: 'I can repeat the basics until they become instinct.',
    tradeoff: 'I can keep working on something long after I’ve learned what I needed.',
    signalLog: [
      { stamp: 'Sport', title: 'Archery', href: '#quests/archery', text: 'Every shot asks me to get more than 30 small details right.' },
      { stamp: 'Youth', title: 'Basketball', href: '#quests/basketball', text: 'I trained through my teens until ankle and ligament injuries changed my plans.' }
    ],
    proofStack: ['Disciplined practice', 'Fundamentals repetition', 'Injury resilience', 'Delayed payoff']
  },
  {
    id: 'attunement',
    label: 'Attunement',
    score: 96,
    detail: 'I pay attention to who’s missing from a room, what people remember and when an idea starts to resonate.',
    bestUse: 'I notice communities and creative possibilities early.',
    tradeoff: 'I sometimes read a pattern before there’s enough evidence to act.',
    signalLog: [
      { stamp: 'Community', title: 'TechieCat', href: '#quests/techiecat', text: 'I started TechieCat for women taking their first steps into technology.' },
      { stamp: 'Firmware', title: 'Pop Culture', href: '#starting-stats/pop-culture', text: 'I collect lines, scenes and melodies that stay with me long after the credits roll.' }
    ],
    proofStack: ['Cultural memory', 'Community sensing', 'Aesthetic taste', 'Timing awareness']
  }
];

export const trophyRecords = [
  {
    id: 'gitcafe-founder-exit',
    tier: 'platinum',
    title: 'Founder Exit: GitCafe',
    description: 'Sold my first company, GitCafe, to Tencent at age 25.',
    rarity: 'Ultra Rare',
    iconClass: 'fas fa-trophy'
  },
  {
    id: 'ivlp-2016',
    tier: 'platinum',
    title: 'International Visitor Leadership Program Alumni',
    description: 'Invited by the U.S. Department of State for a U.S. leadership exchange.',
    rarity: 'Ultra Rare',
    iconClass: 'fas fa-medal'
  },
  {
    id: 'forbes-2014',
    tier: 'gold',
    title: 'Forbes 30 Under 30 China',
    description: 'Forbes included me in its 2014 China 30 Under 30 list.',
    rarity: 'Very Rare',
    iconClass: 'fas fa-award'
  },
  {
    id: 'baiyulan-open-lab',
    tier: 'silver',
    title: 'AI Lab Architect',
    description: 'Invited by Shanghai Jiao Tong University to build a city-backed AI lab.',
    rarity: 'Rare',
    iconClass: 'fas fa-university'
  },
  {
    id: 'cnn-bourdain',
    tier: 'gold',
    title: 'Featured on CNN / Anthony Bourdain Shanghai Episode',
    description: 'I appeared in the Shanghai episode of Anthony Bourdain’s show on CNN.',
    rarity: 'Very Rare',
    iconClass: 'fas fa-tv'
  },
  {
    id: 'archery-mastery',
    tier: 'gold',
    title: 'Archery Mastery',
    description: 'At peak, posted Olympic Ranking Round scores in the top-30 range.',
    rarity: 'Very Rare',
    iconClass: 'fas fa-bullseye'
  },
  {
    id: 'tedx-talks',
    tier: 'silver',
    title: 'TEDx Talks',
    description: 'I gave three TEDx talks.',
    rarity: 'Rare',
    iconClass: 'fas fa-microphone-alt'
  },
  {
    id: 'calligraphy-exhibition',
    tier: 'silver',
    title: 'Calligraphy Work Exhibited',
    description: 'Selected for a national touring calligraphy exhibition at age 10.',
    rarity: 'Rare',
    iconClass: 'fas fa-pen-nib'
  },
  {
    id: 'shlug-hacker-community',
    tier: 'bronze',
    title: 'Managed a Hacker Culture Community',
    description: 'Helped run SHLUG as a long-running hacker culture community.',
    rarity: 'Uncommon',
    iconClass: 'fas fa-terminal'
  },
  {
    id: 'bbc-interviews',
    tier: 'silver',
    title: 'Featured on BBC Interviews',
    description: 'I spoke to the BBC about my work.',
    rarity: 'Rare',
    iconClass: 'fas fa-broadcast-tower'
  },
  {
    id: 'yicai-brainstorm',
    tier: 'silver',
    title: 'Featured on Yicai TV / Brainstorm',
    description: 'I appeared on Brainstorm, a business program on Yicai TV.',
    rarity: 'Rare',
    iconClass: 'fas fa-chart-line'
  },
  {
    id: 'techiecat',
    tier: 'bronze',
    title: 'Founded China’s First Women-in-Tech Community',
    description: 'Created TechieCat as an early community for women in technology in China.',
    rarity: 'Uncommon',
    iconClass: 'fas fa-users'
  },
  {
    id: 'xinchejian',
    tier: 'bronze',
    title: 'Helped Operate China’s First Makerspace',
    description: 'Supported XinCheJian with events and early maker community building.',
    rarity: 'Uncommon',
    iconClass: 'fas fa-tools'
  }
];

export const originNarrative = {
  layers: [
    {
      id: 'origin-conditions',
      label: 'Hardware',
      code: 'L1 Cache',
      nodes: [
        {
          id: 'family-system',
          label: 'Fractured Household',
          iconClass: 'fas fa-home',
          type: 'moral pressure system',
          source: 'I grew up in a fractured household. I learned early how much the choices adults make can change a child’s world.',
          trainingEffect: 'When the adults around me disagreed, I had to work out for myself what was fair. I still push back when something feels unjust.',
          unlockedPrimitives: ['Moral Firmware', 'Defiant Resilience'],
          laterCombinesInto: ['Founder resilience', 'Operator judgment', 'Anti-injustice posture'],
          branches: ['moral calibration', 'pain hardening', 'defiance code']
        },
        {
          id: 'shanghai',
          label: 'Shanghai',
          iconClass: 'fas fa-city',
          type: 'urban operating system',
          source: 'Shanghai is home. Growing up in a port city, I saw people bring ideas and habits from all over the world.',
          trainingEffect: 'I got into the habit of asking how other places solve a problem and what we could do better here.',
          unlockedPrimitives: ['Global Aperture', 'Excellence Baseline'],
          laterCombinesInto: ['Cross-cultural positioning', 'Market taste', 'Better-default ambition'],
          branches: ['global aperture', 'system benchmarking', 'open city code']
        }
      ]
    },
    {
      id: 'cultural-firmware',
      label: 'Firmware',
      code: 'L2 Cache',
      nodes: [
        {
          id: 'pop-culture',
          label: 'Pop Culture',
          iconClass: 'fas fa-film',
          type: 'aesthetic memory engine',
          source: 'A line of dialogue, a few notes of a song, a single frame from an animated film. These are the things I carry out of a story.',
          trainingEffect: 'When I’m making something, I go back to those details to understand what made a scene or a game feel right.',
          unlockedPrimitives: ['Aesthetic Cache', 'Style Compiler'],
          laterCombinesInto: ['Creative direction', 'Product storytelling', 'Cultural product taste'],
          branches: ['dialogue cache', 'visual imprint', 'melody logic']
        },
        {
          id: 'hip-hop',
          label: 'Hip-Hop',
          iconClass: 'fas fa-music',
          type: 'freestyle liberation protocol',
          source: 'Hip-hop gave me a vocabulary for anger, pride and street humor. Freestyle taught me to think under pressure.',
          trainingEffect: 'I learned to improvise, to speak up in a tense room and to enjoy the moment while it lasts.',
          unlockedPrimitives: ['Freestyle Cognition', 'Lived Freedom'],
          laterCombinesInto: ['Improvisational leadership', 'Anti-permission posture', 'Life-affirming style'],
          branches: ['street intelligence', 'anger rhythm', 'freestyle protocol']
        },
        {
          id: 'streetball',
          label: 'Streetball',
          iconClass: 'fas fa-basketball-ball',
          type: 'contact coordination arena',
          source: 'On a streetball court I had to read the whole floor, take contact and keep up with the trash talk.',
          trainingEffect: 'I learned when to push, when to pass and how to keep a tough game from turning into a fight.',
          unlockedPrimitives: ['Court Vision', 'Controlled Toughness'],
          laterCombinesInto: ['Team coordination', 'Conflict navigation', 'High-pressure execution'],
          branches: ['team sync', 'contact nerve', 'edge control']
        },
        {
          id: 'calligraphy',
          label: 'Calligraphy',
          iconClass: 'fas fa-pen-nib',
          type: 'aesthetic discipline',
          source: 'I practiced brushwork as a child. At ten, my calligraphy was selected for a national touring exhibition.',
          trainingEffect: 'Every stroke made hesitation visible. Repetition sharpened my eye for space, rhythm and restraint.',
          unlockedPrimitives: ['Artistic Sensibility', 'Patient Precision'],
          laterCombinesInto: ['Interface judgment', 'Product taste', 'Detail-locked execution'],
          branches: ['detail control', 'patience engine', 'inner steadiness']
        }
      ]
    },
    {
      id: 'practice-protocols',
      label: 'Kernel',
      code: 'L3 Cache',
      nodes: [
        {
          id: 'hacker-culture',
          label: 'Hacker Culture',
          iconClass: 'fas fa-terminal',
          type: 'open technology ethos',
          source: 'Open source and free software shaped how I learn. The people around me shared their work and welcomed hard questions.',
          trainingEffect: 'I learned to treat technology as a shared frontier. I build in public, teach what I know and look for people who can show me what I missed.',
          unlockedPrimitives: ['Self-Learning Protocol', 'Open Source Ethos'],
          laterCombinesInto: ['AI product judgment', 'Community architecture', 'Technology evangelism'],
          branches: ['question craft', 'self learning', 'open source spirit']
        }
      ]
    }
  ]
};

export const questLanes = [
  { id: 'main', label: 'Main Quests', iconClass: 'fas fa-route' },
  { id: 'guild', label: 'Guild Oaths', iconClass: 'fas fa-users' },
  { id: 'arcane', label: 'Arcane Trials', iconClass: 'fas fa-hat-wizard' },
  { id: 'commission', label: 'Royal Commissions', iconClass: 'fas fa-chess-king' },
  { id: 'mastery', label: 'Mastery Trials', iconClass: 'fas fa-bullseye' }
];

export const questEntries = [
  {
    id: 'prime-directive',
    lane: 'main',
    status: 'Lifelong Practice',
    statusTone: 'active',
    title: 'Enjoy Life',
    outcome: 'I want to taste the full range of being alive, from the sweet to the strange.',
    traits: ['Curiosity', 'Range', 'Playful Agency'],
    mediaSrc: '/assets/images/quests/quest-prime-directive.svg?v=c0126fbd3a8f',
    mediaAlt: 'Green cyan symbolic quest visual for Enjoy Life',
    briefing: {
      origin: 'It would be easy to spend all my time getting better at one thing. I’m curious about too many things for that.',
      actions: 'I make time for games, sports, art, travel and long conversations alongside the companies I build.',
      takeaway: 'Some of my favorite parts of the map are side quests.'
    }
  },
  {
    id: 'nong-studio',
    lane: 'main',
    status: 'Just Launched',
    statusTone: 'active',
    title: 'NONG Studio',
    website: 'https://nong.studio/',
    outcome: 'I’m building an AI entertainment studio where film and technology teams create new stories together.',
    traits: ['AI Entertainment', 'IP Operations', 'Film x Technology'],
    mediaSrc: '/assets/images/quests/nong-studio-watermark.webp?v=193b78df1da5',
    mediaAlt: 'NONG Studio logo',
    mediaLayout: 'wide',
    briefing: {
      origin: 'I started NONG Studio to explore how AI changes the way we make films and develop original IP.',
      actions: 'I’m bringing people from film and technology together to experiment with storytelling, production and new screen formats.',
      takeaway: 'We’re still figuring out which parts of the filmmaking process these tools can genuinely improve.'
    }
  },
  {
    id: 'realnpc',
    lane: 'main',
    status: 'Building',
    statusTone: 'active',
    title: 'RealNPC',
    website: 'https://realnpc.ai/',
    outcome: 'I’m building AI characters that people can meet and interact with.',
    traits: ['AI Digital Humans', 'Interactive Identity', 'Synthetic Characters'],
    mediaSrc: '/assets/images/quests/realnpc-logo.webp?v=a8e8a900f080',
    mediaAlt: 'Green cyan RealNPC logo',
    mediaLayout: 'wide',
    briefing: {
      origin: 'I wanted to know what it would feel like to meet a digital character and get a response.',
      actions: 'At RealNPC we build digital humans and the systems behind their identities and interactions.',
      takeaway: 'The most interesting part of a character is what happens when someone talks to them.'
    }
  },
  {
    id: 'gitcafe',
    lane: 'main',
    status: 'Completed',
    statusTone: 'complete',
    title: 'GitCafe',
    outcome: 'I started GitCafe at 21 and sold it to Tencent at 25.',
    traits: ['Open Source Culture', 'Developer Tools', 'Education Bridge'],
    mediaSrc: '/assets/images/quests/gitcafe-logo.webp?v=5bd1524c3619',
    mediaAlt: 'GitCafe logo',
    mediaLayout: 'contain',
    briefing: {
      origin: 'In the early 2010s, many programmers in China were still new to Git. I wanted to make it easier for them to collaborate in the open.',
      actions: 'I built China’s first GitHub-like service and brought open-source communities, companies and schools together on it.',
      takeaway: 'GitCafe was my first company. Four years after I started it, I sold it to Tencent.'
    }
  },
  {
    id: 'shlug',
    lane: 'guild',
    status: 'Legacy Completed',
    statusTone: 'legacy',
    title: 'Shanghai Linux User Group',
    outcome: 'At 19 I took over SHLUG, a hacker community in Shanghai.',
    traits: ['Hacker Culture', 'Open Source Community', 'Weekly Gatherings'],
    mediaSrc: '/assets/images/quests/shlug-logo.webp?v=63b276ecec28',
    mediaAlt: 'Shanghai Linux User Group logo',
    mediaLayout: 'square-logo',
    briefing: {
      origin: 'SHLUG started in 1997. In 2006 the group brought the founder of Canonical to Shanghai.',
      actions: 'I hosted weekly meetups about open source, hardware and hacker culture. Activity grew at least twentyfold.',
      takeaway: 'I handed SHLUG over when I started my company. The group eventually faded, but it helped shape China’s early open-source community.'
    }
  },
  {
    id: 'kaiyuanshe',
    lane: 'guild',
    status: 'Co-founded',
    statusTone: 'complete',
    title: 'KaiYuanShe',
    outcome: 'I co-founded KaiYuanShe to help more people in China use and contribute to open source.',
    traits: ['Open Source Advocacy', 'University Outreach', 'Industry Reports'],
    mediaSrc: '/assets/images/quests/kaiyuanshe-logo.webp?v=6ea6afa97126',
    mediaAlt: 'KaiYuanShe logo',
    mediaLayout: 'square-logo-large',
    briefing: {
      origin: 'At GitCafe, we partnered with Microsoft Open Technologies to explore how Chinese companies could adopt open source.',
      actions: 'We took open-source education into universities and produced reports for people working in the industry.',
      takeaway: 'I stepped away in 2017. Other members carried the work forward.'
    }
  },
  {
    id: 'baiyulan-open-lab',
    lane: 'guild',
    status: 'Co-founded',
    statusTone: 'complete',
    title: 'Shanghai BaiYuLan AI Open Lab',
    outcome: 'I co-founded an AI lab with Shanghai Jiao Tong University’s AI Institute.',
    traits: ['Government-Backed AI', 'Academic Collaboration', 'AI for Science'],
    mediaSrc: '/assets/images/quests/baiyulan-logo.webp?v=715220a94f18',
    mediaAlt: 'Shanghai BaiYuLan AI Open Lab logo',
    mediaLayout: 'square-logo-large',
    briefing: {
      origin: 'The university invited me to help bring researchers, companies and city officials together in a government-backed lab.',
      actions: 'We introduced the lab at WAIC 2019. Li Qiang attended the unveiling.',
      takeaway: 'The lab’s focus has since shifted toward using AI for scientific research.'
    }
  },
  {
    id: 'tsinghua-xlp',
    lane: 'commission',
    status: 'Course Support',
    statusTone: 'complete',
    title: 'Tsinghua XLP',
    outcome: 'I built the assignment tracker for Tsinghua University’s Extreme Learning Programme.',
    traits: ['Extreme Learning', 'Course Infrastructure', 'Learning Methodology'],
    mediaSrc: '/assets/images/quests/xlp-logo.webp?v=41c291d3005f',
    mediaAlt: 'Tsinghua University logo for XLP',
    mediaLayout: 'wide',
    briefing: {
      origin: 'XLP was an experimental course about learning a new field in a short time.',
      actions: 'I helped the professor teach the course and gave the class a way to track assignments from start to finish.',
      takeaway: 'Tracking the work helped us see how students approached unfamiliar material under time pressure.'
    }
  },
  {
    id: 'techiecat',
    lane: 'guild',
    status: 'Founded',
    statusTone: 'complete',
    title: 'TechieCat',
    outcome: 'I founded TechieCat for women taking their first steps into technology.',
    traits: ['Women in Tech', 'Beginner Education', 'Community Events'],
    mediaSrc: '/assets/images/quests/techiecat-logo.webp?v=b9c6588ce93b',
    mediaAlt: 'TechieCat logo',
    mediaLayout: 'square-logo-large',
    briefing: {
      origin: 'I wanted women from different industries to be able to learn together, even if they had never written code.',
      actions: 'We organized events for beginners in Beijing, Shanghai and other cities.',
      takeaway: 'It’s easier to ask a first question when there are other beginners in the room.'
    }
  },
  {
    id: 'cyberport-hackathon',
    lane: 'commission',
    status: 'First',
    statusTone: 'complete',
    title: 'Cyberport Hackathon',
    outcome: 'I helped organize Hong Kong Cyberport’s first hackathon.',
    traits: ['Builder Assembly', 'Event Execution', 'Hong Kong Bridge'],
    mediaSrc: '/assets/images/quests/cyberport-logo-green-cyan.webp?v=f21e7f7bf047',
    mediaAlt: 'Green cyan Cyberport logo for Cyberport Hackathon',
    mediaLayout: 'contain',
    briefing: {
      origin: 'This was Cyberport’s first time hosting a hackathon in Hong Kong.',
      actions: 'I helped recruit developers to spend the event building projects together.',
      takeaway: 'The best part of a hackathon is seeing what people decide to build once they meet.'
    }
  },
  {
    id: 'bewater',
    lane: 'arcane',
    status: 'Exited',
    statusTone: 'legacy',
    title: 'BeWater.xyz',
    outcome: 'I brought my experience running open-source communities to Web3.',
    traits: ['Developer Ecosystems', 'Hackathon Systems', 'Founder Boundary'],
    mediaSrc: '/assets/images/quests/bewater-logo.webp?v=bd2ab40b7ca9',
    mediaAlt: 'Green cyan BeWater logo',
    mediaLayout: 'wide',
    briefing: {
      origin: 'We worked with partners including OKX and ABCDE to bring more developers into Web3.',
      actions: 'We ran hackathons and developer events and experimented with incubating projects.',
      takeaway: 'I left after a year. I wanted more time to develop the community, and investors were getting too involved in day-to-day decisions.'
    }
  },
  {
    id: 'dotu',
    lane: 'arcane',
    status: 'Attempt',
    statusTone: 'exploring',
    title: 'DouTu',
    outcome: 'In 2017 I tested group video chat with avatars.',
    traits: ['Category Instinct', 'Avatar Expression', 'Social Experimentation'],
    mediaSrc: '/assets/images/quests/quest-doutu.svg?v=0602b85c1007',
    mediaAlt: 'Green cyan meme sticker icon for DouTu',
    mediaLayout: 'contain',
    briefing: {
      origin: 'I was curious about what people would do in a video call if they could choose a different face.',
      actions: 'I built a prototype where a group could talk live through avatars.',
      takeaway: 'DouTu gave me an early chance to explore how people use a digital identity in a shared space.'
    }
  },
  {
    id: 'archery',
    lane: 'mastery',
    status: 'Skill Tree',
    statusTone: 'exploring',
    title: 'Archery',
    outcome: 'I practice the same movement until I can repeat it precisely.',
    traits: ['Problem Targeting', 'Behavioral Consistency', 'Learning Methodology'],
    mediaSrc: '/assets/images/quests/archery.webp?v=ead06a63ac3e',
    mediaAlt: 'Green cyan archery mastery visual',
    mediaLayout: 'contain',
    briefing: {
      origin: 'More than 30 details have to come together in a single shot.',
      actions: 'I isolate one problem, make an adjustment and repeat the shot until I can tell what changed.',
      takeaway: 'That patience carries over into how I learn other difficult skills.'
    }
  },
  {
    id: 'basketball',
    lane: 'mastery',
    status: 'Parallel Track',
    statusTone: 'exploring',
    title: 'Basketball',
    outcome: 'As a teenager, I wanted to play basketball professionally.',
    traits: ['Team Collaboration', 'Tactical Literacy', 'Fundamentals Training'],
    mediaSrc: '/assets/images/quests/basketball.webp?v=6ee1f72973d8',
    mediaAlt: 'Green cyan basketball tempo visual',
    mediaLayout: 'contain',
    briefing: {
      origin: 'Basketball was the most important part of my teenage years. My mentor founded the China Streetball Alliance.',
      actions: 'In junior high I trained in a Shanghai high-school basketball program. We drilled the fundamentals and learned to read the floor as a team.',
      takeaway: 'Ankle and ligament injuries ended my plans to go pro. I still draw on what I learned about teamwork and practice.'
    }
  },
  {
    id: 'gaming',
    lane: 'mastery',
    status: 'Parallel Track',
    statusTone: 'exploring',
    title: 'Hardcore Gaming',
    outcome: 'I play for the competition, the challenge and the chance to explore another world.',
    traits: ['Competitive Instinct', 'Reaction Speed', 'World Immersion'],
    mediaSrc: '/assets/images/quests/gamepad.webp?v=18c40a4b85e2',
    mediaAlt: 'Green cyan hardcore gaming strategy visual',
    mediaLayout: 'contain',
    briefing: {
      origin: 'I’ve always enjoyed games where a split-second decision matters.',
      actions: 'I play Counter-Strike and Battlefield for the reflexes, chase no-damage runs in God of War and explore every corner of a Soulslike.',
      takeaway: 'What stays with me after a single-player game is the world. I keep thinking about Death Stranding, Where Winds Meet and Red Dead Redemption.'
    }
  },
  {
    id: 'calligraphy',
    lane: 'mastery',
    status: 'Parallel Track',
    statusTone: 'exploring',
    title: 'Calligraphy',
    outcome: 'Brushwork taught me how to see the space around a line.',
    traits: ['Line Control', 'Aesthetic Discipline', 'Restraint'],
    mediaSrc: '/assets/images/quests/maobi.webp?v=26b8a6f1bf25',
    mediaAlt: 'Green cyan calligraphy discipline visual',
    mediaLayout: 'contain',
    briefing: {
      origin: 'I learned calligraphy as a child. Once the brush touches paper, the ink records every hesitation.',
      actions: 'I practiced line, spacing and rhythm. At ten, my work was selected for a national touring exhibition.',
      takeaway: 'I still look for that balance of control and restraint when I work on a design.'
    }
  }
];
