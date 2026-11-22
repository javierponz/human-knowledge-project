// The knowledge architecture as data. Pages, the constellation and the capability matrix all read from here,
// so a domain, relationship or capability is defined once. Every link must carry a reason (`shared`): the map
// draws only relationships that mean something. `scripts/check.mjs` and src/lib/framework.test.mjs enforce it.

// Families are contiguous arcs of the ring; each traces to a part of the historical curriculum.
export const FAMILIES = [
  { id: 'word', name: 'Word & Reason', heritage: 'Heirs to the Trivium and to philosophy', color: 'var(--burgundy)' },
  { id: 'nature', name: 'Number & Nature', heritage: 'Heirs to the Quadrivium and natural philosophy', color: 'var(--blue)' },
  { id: 'making', name: 'Making & Doing', heritage: 'Heirs to the mechanical arts, music and poetry', color: 'var(--gold-ink)' },
  { id: 'common', name: 'Common Life', heritage: 'Heirs to law, theology and moral philosophy', color: 'var(--ink-soft)' },
];

// Ring order is deliberate: neighbours share the most. EPISTEME closes the ring back to LOGOS.
export const DOMAINS = [
  {
    id: 'logos', numeral: 'I', name: 'LOGOS', title: 'Language, Meaning & Interpretation', family: 'word',
    question: 'How do humans construct, interpret and communicate meaning?',
    disciplines: ['Linguistics', 'Grammar', 'Literature', 'Semiotics', 'Communication', 'Narrative', 'Translation', 'Cultural interpretation'],
    lineage: ['grammar', 'rhetoric'],
    summary: 'The study of how signs, sentences and stories carry meaning between minds and across cultures.',
    body: [
      'Grammar and rhetoric were the first two arts of the Trivium: how language is built and how it moves people. LOGOS keeps both and widens them to every way humans make meaning, from the structure of languages to translation between cultures and the reading of images and rituals.',
      'Language models produce fluent text at negligible cost. That makes fluency cheap and interpretation precious: knowing what a text claims, what it leaves out, whose voice it carries and whether it is true. A person formed in LOGOS reads machine output the way a good editor reads a draft.',
    ],
    ai: 'Generation becomes abundant; close reading, source criticism, translation of context and the ability to say something worth saying become the scarce skills.',
    practices: ['Close reading of difficult texts in more than one language', 'Writing to persuade, then rewriting to be fair to the other side', 'Translating between technical and everyday registers', 'Comparing a model\'s summary with the original and naming the losses'],
    traditions: 'The Sanskrit grammatical tradition of Pāṇini, Arabic grammar and rhetoric (balāgha), Chinese commentarial traditions and oral storytelling cultures all treat language as a discipline of mind, not only a tool.',
    readings: ['stahl-capella', 'kallendorf-humanist', 'nussbaum-notforprofit'],
  },
  {
    id: 'ratio', numeral: 'II', name: 'RATIO', title: 'Logic, Computation & Systems', family: 'word',
    question: 'How do we reason, model systems and solve problems?',
    disciplines: ['Formal logic', 'Computer science', 'Algorithms', 'Systems theory', 'Cybernetics', 'Complexity', 'Computational thinking', 'Artificial intelligence'],
    lineage: ['logic'],
    summary: 'The arts of valid inference and of building and understanding systems, including the machines that now reason with us.',
    body: [
      'Logic (dialectic) was the third art of the Trivium: the discipline of argument. Its modern descendants are formal logic, the theory of computation and the study of systems whose behaviour emerges from feedback. In this framework, artificial intelligence sits here as a field of study, and in the transversal AI fluency capability as a practical competence.',
      'RATIO does not mean everyone must become a programmer. It means understanding what an algorithm is, what a model optimises, why complex systems surprise their designers and where formal reasoning stops being enough.',
    ],
    ai: 'Systems that write code and solve formal problems shift human work towards specifying goals, checking results, and understanding failure modes in systems no single person fully built.',
    practices: ['Constructing and refuting arguments in plain language and in symbols', 'Building a small program, then reading and testing one an AI wrote', 'Mapping feedback loops in a real system (a household budget, a river, a market)', 'Specifying a task precisely enough that a machine cannot misread it'],
    traditions: 'Indian Nyāya logic, Mohist logic in classical China and the Aristotelian logic transmitted and extended by al-Farabi and Ibn Sina are independent or parallel roots of formal reasoning.',
    readings: ['sep-farabi', 'bainbridge-ironies', 'long-magerko-literacy'],
  },
  {
    id: 'mathematica', numeral: 'III', name: 'MATHEMATICA', title: 'Mathematical Structures & Quantitative Reality', family: 'nature',
    question: 'What mathematical structures underlie reality?',
    disciplines: ['Mathematics', 'Arithmetic', 'Geometry', 'Probability', 'Statistics', 'Mathematical modelling', 'Information theory', 'Abstract structures'],
    lineage: ['arithmetic', 'geometry'],
    summary: 'Number, space, chance and structure: the language in which much of nature, and every machine, is described.',
    body: [
      'Arithmetic and geometry opened the Quadrivium: number in itself and number in space. MATHEMATICA keeps them and adds the mathematics of uncertainty and information, without which neither modern science nor modern AI can be understood.',
      'Calculation is the most automated of all intellectual tasks. What remains essential is mathematical understanding: estimating whether an answer is plausible, reading a statistic critically, recognising a structure, and experiencing the beauty of a proof.',
    ],
    ai: 'Machines calculate and increasingly prove. Humans still need number sense, statistical literacy and the ability to tell a sound model from a confident one.',
    practices: ['Estimating before calculating, then checking the machine', 'Reading a chart or study and asking what the denominator is', 'Constructing geometric figures by hand with compass and straightedge', 'Modelling a real question and stating the assumptions out loud'],
    traditions: 'Indian place-value numerals and zero, the algebra of al-Khwarizmi, Chinese and Maya calendrical mathematics and Islamic geometric art are central, not peripheral, chapters of this domain.',
    readings: ['plato-republic', 'sep-boethius', 'metr-2026-q4'],
  },
  {
    id: 'physica', numeral: 'IV', name: 'PHYSICA', title: 'Matter, Energy & Cosmos', family: 'nature',
    question: 'What is the physical universe and how does it work?',
    disciplines: ['Physics', 'Chemistry', 'Astronomy', 'Cosmology', 'Earth sciences', 'Materials science', 'Energy systems', 'Engineering foundations'],
    lineage: ['astronomy', 'philosophy'],
    summary: 'The sciences of matter and energy, from atoms to galaxies, and the physical limits within which every economy operates.',
    body: [
      'Astronomy closed the Quadrivium; natural philosophy followed it in the medieval arts faculty. PHYSICA is their modern heir. It also holds the foundations of engineering: materials, energy and the physical laws that no software can repeal.',
      'Post-labor scenarios turn on physical constraints. Energy, land, materials and logistics stay scarce even if cognition becomes cheap, so understanding them is a civic skill, not only a scientific one.',
    ],
    ai: 'AI accelerates discovery in physics and materials, while the build-out of AI itself is bounded by grids, chips and minerals: a direct lesson in why intelligence does not abolish scarcity.',
    practices: ['Observing the night sky and the seasons with the naked eye', 'Building and measuring simple circuits, engines or structures', 'Tracing the energy and materials behind an everyday object', 'Reading an energy or climate projection and finding its assumptions'],
    traditions: 'Babylonian, Chinese, Indian, Maya and Islamic astronomy, and practical knowledge of materials in every metallurgical and building culture, belong to this lineage.',
    readings: ['shapiro-enterprise', 'shapiro-slowing', 'sep-farabi'],
  },
  {
    id: 'bios', numeral: 'V', name: 'BIOS', title: 'Life, Mind & Living Systems', family: 'nature',
    question: 'What is life, mind and consciousness?',
    disciplines: ['Biology', 'Evolution', 'Genetics', 'Neuroscience', 'Psychology', 'Medicine', 'Ecology', 'Cognitive science', 'Consciousness research'],
    lineage: ['medicine', 'philosophy'],
    summary: 'Living systems from cells to ecosystems, and the minds that arise in them, including our own.',
    body: [
      'Medicine was one of the three higher faculties of the medieval university, and Aristotle\'s works on animals were part of natural philosophy. BIOS joins them with evolution, ecology and the sciences of mind.',
      'As artificial systems imitate parts of cognition, the questions of what a mind is, what consciousness is and what human bodies and brains need to flourish become practical as well as philosophical.',
    ],
    ai: 'AI transforms biology and medicine; at the same time it raises the question of how human cognition differs from machine cognition, and what we lose if we stop exercising our own.',
    practices: ['Keeping a field notebook of a living place through a year', 'Learning how one\'s own sleep, attention and emotions work', 'Following a medical claim back to its trial', 'Discussing what a machine would need to be conscious'],
    traditions: 'Ayurveda, classical Chinese medicine, the Greek and Islamic medical traditions of Galen and Ibn Sina, and Indigenous ecological knowledge are historical sources to study critically, alongside modern biomedicine.',
    readings: ['varela-embodied', 'kimmerer-sweetgrass', 'ryan-deci-sdt'],
  },
  {
    id: 'praxis', numeral: 'VI', name: 'PRAXIS', title: 'Embodiment, Action & Practical Wisdom', family: 'making',
    question: 'How do humans translate knowledge into meaningful action?',
    disciplines: ['Embodied cognition', 'Physical competence', 'Craft and making', 'Applied problem-solving', 'Practical judgment', 'Physical education', 'Care', 'Experimental practice', 'Environmental competence', 'Human-AI collaboration in the physical world'],
    lineage: ['mechanical'],
    summary: 'Knowing how, not only knowing that: bodies, tools, care and the judgment that turns knowledge into action.',
    body: [
      'Hugh of St Victor set seven mechanical arts beside the seven liberal ones, including agriculture, medicine, navigation and fabric-making. The tradition ranked them lower. This framework does not: PRAXIS gives practical and embodied knowledge equal standing.',
      'Practical wisdom (Aristotle\'s phronēsis) is the capacity to act well in particular situations. It cannot be downloaded. It grows through practice, feedback and responsibility for consequences, which is why it matters more as machines take over abstract tasks.',
    ],
    ai: 'Robotics extends automation into the physical world, but care, craft and situated judgment remain human goods in themselves, and supervising machines in the physical world requires hands-on understanding.',
    practices: ['Learning a craft to the point of making something durable', 'Regular physical training and an outdoor competence (swimming, navigation, first aid)', 'Caring for a person, an animal or a garden over time', 'Running small experiments and keeping honest records'],
    traditions: 'The Confucian six arts included archery and charioteering; Japanese and Islamic craft traditions, apprenticeship guilds and Indigenous land-based learning all treat skilled practice as formation of character.',
    readings: ['hugh-didascalicon', 'sennett-craftsman', 'polanyi-tacit', 'aristotle-ethics'],
  },
  {
    id: 'ars', numeral: 'VII', name: 'ARS', title: 'Art, Beauty & Creation', family: 'making',
    question: 'How do humans create, express and transform the world?',
    disciplines: ['Visual arts', 'Music', 'Architecture', 'Design', 'Literature as creative practice', 'Craftsmanship', 'Performance', 'Aesthetics', 'Creative experimentation'],
    lineage: ['music', 'poetry'],
    summary: 'Making and performing: the arts through which humans express, give form and change how the world looks and sounds.',
    body: [
      'Music sat in the Quadrivium as the study of harmonic ratios; poetry entered the curriculum with Renaissance humanism. ARS keeps the mathematical and the expressive together, from architecture to performance.',
      'Generative models can produce images, music and prose on demand. That separates two things often confused: output and creation. Creation includes intention, risk, revision and a maker who stands behind the work, and its value does not depend on scarcity.',
    ],
    ai: 'Artistic production becomes cheap; artistic formation (taste, voice, the discipline of a medium, live performance) becomes a central human activity rather than a niche profession.',
    practices: ['Daily practice in one medium for years, not weeks', 'Performing in front of others', 'Studying works across cultures and periods in person', 'Making something with an AI tool and articulating what was yours'],
    traditions: 'Chinese calligraphy and landscape painting, Indian rāga and the 64 kalās, West African griot traditions, Islamic geometric design and Japanese craft aesthetics are core curricula of this domain.',
    readings: ['burckhardt-renaissance', 'kemp-leonardo', 'stahl-capella'],
  },
  {
    id: 'civitas', numeral: 'VIII', name: 'CIVITAS', title: 'Society, Economics & Civilisation', family: 'common',
    question: 'How do humans organise collective life and build civilisations?',
    disciplines: ['History', 'Economics', 'Sociology', 'Anthropology', 'Political science', 'Law', 'Institutions', 'Governance', 'International relations', 'Post-labor economics', 'Ownership and distribution'],
    lineage: ['law', 'rhetoric'],
    summary: 'How societies are organised, governed and changed, and who owns, decides and benefits.',
    body: [
      'Law was a higher faculty of the medieval university, and rhetoric was first a civic art. Kautilya\'s Arthashastra already listed economics and government as fields of learning. CIVITAS gathers history, economics, law and politics.',
      'If AI and robotics reduce the economic need for human labour, the decisive questions move here: who owns productive systems, how income and status are distributed without wages, and whether institutions can adapt with legitimacy.',
    ],
    ai: 'Automation changes the bargaining power of labour, the concentration of capital and the governance of powerful technology. Citizens need enough economics and history to take part in those decisions.',
    practices: ['Studying one historical technological transition in depth', 'Tracing who owns a technology one uses every day', 'Taking part in a real deliberative or civic process', 'Comparing two economic models of a post-labor future and their assumptions'],
    traditions: 'Kautilya\'s statecraft, Ibn Khaldun\'s theory of social cohesion (ʿaṣabiyya), Confucian political ethics and Ubuntu conceptions of community offer distinct models of collective life.',
    readings: ['kautilya-arthashastra', 'ibn-khaldun', 'acemoglu-johnson-power', 'shapiro-capitalism'],
  },
  {
    id: 'ethos', numeral: 'IX', name: 'ETHOS', title: 'Ethics, Philosophy & Human Values', family: 'common',
    question: 'How should we live and what should we value?',
    disciplines: ['Moral philosophy', 'Political philosophy', 'Metaphysics', 'Philosophy of mind', 'Aesthetics', 'Comparative philosophical traditions', 'Religious and contemplative traditions', 'Existential inquiry', 'Responsibility'],
    lineage: ['theology', 'philosophy'],
    summary: 'The inquiry into the good life, right action and what is worth valuing, across philosophical and spiritual traditions.',
    body: [
      'Moral philosophy was taught in the medieval arts faculty and theology was the highest of the higher faculties. ETHOS takes up their questions in a plural world: it includes comparative philosophy and the study of religious and contemplative traditions, without requiring any particular faith.',
      'The power to act grows faster than agreement on how to act. ETHOS is where people learn to reason about value, to live with moral disagreement and to ask what a life is for once it no longer has to be spent earning a living.',
    ],
    ai: 'AI systems embed value choices and are aligned to objectives someone chose. Human beings need moral reasoning to judge those choices and existential resources to find meaning beyond employment.',
    practices: ['Reading primary texts of at least three ethical traditions', 'Structured moral dialogue on real dilemmas, including AI cases', 'A contemplative or reflective practice sustained over time', 'Writing one\'s own account of a good life, and revising it'],
    traditions: 'Confucian, Buddhist, Hindu, Jewish, Christian, Islamic, Daoist, Stoic and Ubuntu ethics, and secular humanism, are all primary resources for this domain.',
    readings: ['aristotle-ethics', 'sep-confucius', 'pieper-leisure', 'arendt-condition'],
  },
  {
    id: 'episteme', numeral: 'X', name: 'EPISTEME', title: 'Knowledge, Science & Inquiry', family: 'word',
    question: 'What can we know, how do we know it and how do we distinguish knowledge from error?',
    disciplines: ['Epistemology', 'Scientific methodology', 'Philosophy of science', 'Research methods', 'Evidence evaluation', 'Information literacy', 'Uncertainty', 'Metacognition'],
    lineage: ['philosophy', 'logic'],
    summary: 'The disciplines of knowing well: method, evidence, uncertainty and awareness of one\'s own thinking.',
    body: [
      'Medieval students moved from the seven arts to philosophy, the search for causes and first principles. EPISTEME is the modern form of that step: how inquiry works, how evidence is weighed and how individuals and institutions correct their errors.',
      'This is the domain most directly tested by AI. When machines produce plausible answers at scale, the ability to verify, to calibrate confidence and to know the limits of one\'s own and a machine\'s knowledge becomes a foundation of human autonomy.',
    ],
    ai: 'METR\'s November 2026 update finds models strongest where feedback is clean and weakest in judgment where feedback is slow or ambiguous. Verification and calibrated trust become core literacies.',
    practices: ['Replicating a simple published experiment', 'Keeping a prediction log and scoring it', 'Tracing a viral claim back to its source', 'Auditing an AI answer: what would make it wrong, and how would we know?'],
    traditions: 'Buddhist and Nyāya epistemology, Islamic sciences of transmission (isnād) and Chinese evidential scholarship (kaozheng) developed rigorous methods for testing claims and sources.',
    readings: ['metr-2026-q4', 'grossmann-wisdom', 'encyclopedie-tree'],
  },
];

// Historical ancestors: the seven liberal arts, the philosophies and higher faculties of the medieval
// university, the mechanical arts and humanist poetry. Each domain lists the ones it inherits.
export const LINEAGE = [
  { id: 'grammar', name: 'Grammar', group: 'Trivium', note: 'The structure and correct use of (Latin) language, with the reading of poets.' },
  { id: 'rhetoric', name: 'Rhetoric', group: 'Trivium', note: 'The art of persuasive and civic speech.' },
  { id: 'logic', name: 'Logic', group: 'Trivium', note: 'Dialectic: argument, definition and valid inference.' },
  { id: 'arithmetic', name: 'Arithmetic', group: 'Quadrivium', note: 'Number in itself.' },
  { id: 'geometry', name: 'Geometry', group: 'Quadrivium', note: 'Number in space; also included geography and surveying.' },
  { id: 'music', name: 'Music', group: 'Quadrivium', note: 'Number in time: the theory of harmonic ratios rather than performance.' },
  { id: 'astronomy', name: 'Astronomy', group: 'Quadrivium', note: 'Number in space and time: the motions of the heavens and the calendar.' },
  { id: 'philosophy', name: 'Philosophy', group: 'Arts faculty', note: 'Natural, moral and first philosophy, studied after the seven arts.' },
  { id: 'medicine', name: 'Medicine', group: 'Higher faculties', note: 'One of the three higher faculties of the medieval university.' },
  { id: 'law', name: 'Law', group: 'Higher faculties', note: 'Civil and canon law, a higher faculty.' },
  { id: 'theology', name: 'Theology', group: 'Higher faculties', note: 'The highest of the higher faculties.' },
  { id: 'mechanical', name: 'Mechanical arts', group: 'Artes mechanicae', note: 'Hugh of St Victor\'s seven practical arts, from agriculture to theatrics.' },
  { id: 'poetry', name: 'Poetry', group: 'Studia humanitatis', note: 'Added to the curriculum by Renaissance humanists, with history and moral philosophy.' },
];

// Overlaps: each pair shares named disciplines. Only these are drawn.
export const LINKS = [
  ['logos', 'ratio', 'Formal grammars, computational linguistics'],
  ['logos', 'episteme', 'Interpretation, hermeneutics, information literacy'],
  ['logos', 'ars', 'Literature, narrative, poetry'],
  ['logos', 'civitas', 'Rhetoric, law as text, media'],
  ['ratio', 'mathematica', 'Logic, algorithms, theory of computation'],
  ['ratio', 'episteme', 'Modelling, inference, evaluating AI systems'],
  ['ratio', 'bios', 'Cognitive science, neural computation'],
  ['ratio', 'praxis', 'Engineering design, control and cybernetics'],
  ['mathematica', 'physica', 'Mathematical physics, modelling'],
  ['mathematica', 'ars', 'Geometry, proportion, harmony'],
  ['mathematica', 'episteme', 'Probability, statistics, uncertainty'],
  ['physica', 'bios', 'Biochemistry, biophysics, earth systems'],
  ['physica', 'praxis', 'Engineering, materials, energy'],
  ['physica', 'episteme', 'Scientific method, philosophy of science'],
  ['bios', 'praxis', 'Embodiment, health, care'],
  ['bios', 'ethos', 'Philosophy of mind, consciousness, bioethics'],
  ['bios', 'civitas', 'Ecology, public health, evolution of cooperation'],
  ['praxis', 'ars', 'Craft, making, design'],
  ['praxis', 'ethos', 'Practical wisdom, responsibility'],
  ['ars', 'civitas', 'Architecture, cultural heritage'],
  ['ars', 'ethos', 'Aesthetics'],
  ['civitas', 'ethos', 'Political philosophy, justice'],
  ['ethos', 'episteme', 'Epistemology, metaphysics, intellectual virtues'],
].map(([a, b, shared]) => ({ a, b, shared }));

// Cross-domain fields: applied clusters that span several domains rather than forming one of their own.
export const FIELDS = [
  { id: 'engineering', name: 'Engineering', domains: ['physica', 'mathematica', 'ratio', 'praxis'], note: 'Design under physical constraints. Kept distributed so that its science, its formal methods and its craft are each learned at their roots.' },
  { id: 'medicine', name: 'Medicine & care', domains: ['bios', 'physica', 'ethos', 'praxis'], note: 'Biomedical science joined to clinical judgment and the ethics of care.' },
  { id: 'education', name: 'Education', domains: ['episteme', 'bios', 'ethos', 'civitas'], note: 'How people learn (cognitive science), what is worth learning (philosophy) and how learning is organised (institutions). The whole framework is its subject.' },
  { id: 'ai', name: 'Artificial intelligence', domains: ['ratio', 'mathematica', 'bios', 'ethos', 'civitas'], note: 'A technical field with cognitive, ethical and political dimensions, and the subject of the AI fluency capability.' },
  { id: 'architecture', name: 'Architecture & the built world', domains: ['ars', 'physica', 'mathematica', 'civitas'], note: 'Vitruvius\' firmness, commodity and delight: structure, use and beauty at the scale of a city.' },
  { id: 'environment', name: 'Environmental stewardship', domains: ['physica', 'bios', 'civitas', 'praxis'], note: 'Earth systems, ecology, governance of commons and the practical skills of living on a finite planet.' },
  { id: 'contemplative', name: 'Religious & contemplative studies', domains: ['ethos', 'logos', 'civitas', 'ars'], note: 'Sacred texts, practices, communities and arts, studied comparatively and without confessional requirement.' },
];

// Transversal capabilities: developed through every domain, but cultivated most directly in a few.
export const CAPABILITIES = [
  {
    id: 'judgment', numeral: '1', name: 'Independent judgment', domains: ['episteme', 'ethos', 'praxis'],
    definition: 'Forming one\'s own considered view and acting on it, rather than deferring by default to authority, crowds or machines.',
    ai: 'The more capable the system, the more tempting deference becomes. Independent judgment is not refusal to use AI; it is keeping the final assessment, and the responsibility, human.',
  },
  {
    id: 'reasoning', numeral: '2', name: 'Critical reasoning', domains: ['ratio', 'episteme', 'logos'],
    definition: 'Analysing arguments, evidence and assumptions; recognising fallacies, including one\'s own.',
    ai: 'Fluent machine text can be wrong in ways that sound right. Critical reasoning is the first line of verification.',
  },
  {
    id: 'humility', numeral: '3', name: 'Epistemic humility', domains: ['episteme', 'mathematica', 'ethos'],
    definition: 'Calibrating confidence to evidence, recognising the limits of one\'s knowledge and changing one\'s mind for good reasons.',
    ai: 'Applies twice: to our own beliefs and to machine outputs, which often express uniform confidence regardless of reliability.',
  },
  {
    id: 'creativity', numeral: '4', name: 'Creativity', domains: ['ars', 'mathematica', 'praxis'],
    definition: 'Bringing something new and valuable into being, through play, discipline and the willingness to fail.',
    ai: 'Recombination is cheap. Choosing what is worth making, and making it one\'s own, is not.',
  },
  {
    id: 'ethics', numeral: '5', name: 'Ethical decision-making', domains: ['ethos', 'civitas', 'bios'],
    definition: 'Reasoning about right action under uncertainty and disagreement, and taking responsibility for the result.',
    ai: 'Decisions made with or by AI still have human authors. Someone must answer for them.',
  },
  {
    id: 'communication', numeral: '6', name: 'Communication', domains: ['logos', 'ars', 'civitas'],
    definition: 'Expressing ideas clearly and listening well, across languages, disciplines and cultures.',
    ai: 'Instructing machines is a form of communication; so is explaining their outputs to people affected by them.',
  },
  {
    id: 'collaboration', numeral: '7', name: 'Collaboration', domains: ['civitas', 'praxis', 'logos'],
    definition: 'Working with others towards shared ends: trust, coordination, disagreement handled well.',
    ai: 'Teams will include people and agents. Collaboration now includes delegating to, coordinating and checking non-human contributors.',
  },
  {
    id: 'self', numeral: '8', name: 'Physical and emotional self-development', domains: ['bios', 'praxis', 'ethos'],
    definition: 'Caring for one\'s body, attention and emotional life; building the resilience to live well.',
    ai: 'If work no longer structures the day, self-regulation, health and purpose must be cultivated deliberately; Marienthal is the warning.',
  },
  {
    id: 'agency', numeral: '9', name: 'Practical agency', domains: ['praxis', 'physica', 'civitas'],
    definition: 'The capacity to make things happen in the world: start, organise, build, repair and persist.',
    ai: 'The risk of automation is not only job loss but learned helplessness. Agency is the habit of acting rather than waiting.',
  },
  {
    id: 'metacognition', numeral: '10', name: 'Metacognition and lifelong learning', domains: ['episteme', 'bios', 'ratio'],
    definition: 'Knowing how one learns, monitoring one\'s understanding and continuing to learn throughout life.',
    ai: 'AI tutors can accelerate learning or replace it. Metacognition is what tells the difference.',
  },
];

export const AI_FLUENCY = {
  name: 'AI fluency',
  definition: 'A transversal literacy that runs through every domain and capability: the knowledge, skills and dispositions to work with increasingly capable AI systems while retaining human agency.',
  domains: ['ratio', 'episteme', 'ethos', 'civitas', 'praxis'],
  components: [
    ['Capabilities and limitations', 'What current systems can and cannot do, and how fast that is changing (time horizons, benchmarks, their caveats).'],
    ['Working with AI', 'Using models and agents as tools, tutors and collaborators across domains.'],
    ['Delegation', 'Deciding what to hand over, specifying it well, and what to keep.'],
    ['Evaluating outputs', 'Checking claims, code and analyses against sources, tests and domain knowledge.'],
    ['Supervising agents', 'Setting goals, monitoring long-running autonomous work and intervening in time.'],
    ['Failure modes', 'Hallucination, reward hacking, automation bias, brittleness outside training conditions.'],
    ['Independent judgment', 'Keeping one\'s own skills in practice so that oversight remains possible.'],
    ['Human-AI collaboration', 'Designing workflows in which people and machines each do what they do best.'],
    ['Technological governance', 'Understanding who builds, owns and regulates AI, and how citizens can take part.'],
  ],
};

export const domain = (id) => DOMAINS.find((d) => d.id === id);
export const family = (id) => FAMILIES.find((f) => f.id === id);
export const lineage = (id) => LINEAGE.find((l) => l.id === id);
export const linksOf = (id) => LINKS.filter((l) => l.a === id || l.b === id).map((l) => ({ ...l, other: l.a === id ? l.b : l.a }));
export const capabilitiesOf = (id) => CAPABILITIES.filter((c) => c.domains.includes(id));
export const fieldsOf = (id) => FIELDS.filter((f) => f.domains.includes(id));
