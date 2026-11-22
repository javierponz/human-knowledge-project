// The single bibliography. Pages cite with <Cite id="…" />; never hand-write a reference elsewhere.
// type: classical (primary historical text) · book · peer-reviewed · primary-research (lab or institute report,
// not peer-reviewed) · reference (encyclopedia / scholarly overview) · policy (intergovernmental report) ·
// commentary (essay, newsletter, opinion; a scenario framework, not measurement).
// Summaries ("findings", "limitations") are our own wording. Checked online with `npm run verify`.

export const TYPES = {
  classical: 'Classical or historical primary text',
  book: 'Scholarly or general book',
  'peer-reviewed': 'Peer-reviewed article',
  'primary-research': 'Primary research (institute report, not peer-reviewed)',
  reference: 'Scholarly reference work',
  policy: 'Intergovernmental report',
  commentary: 'Commentary and scenario writing',
};

export const SOURCES = [
  // ── Classical and medieval foundations ────────────────────────────────────────────────
  {
    id: 'plato-republic', authors: 'Plato (trans. Benjamin Jowett)', title: 'The Republic', publication: 'Project Gutenberg edition',
    date: 'c. 375 BCE', type: 'classical', url: 'https://www.gutenberg.org/ebooks/1497',
    findings: 'Book VII sets out a higher curriculum of arithmetic, plane and solid geometry, astronomy and harmonics as preparation for dialectic: the mathematical arts train the mind to turn from appearances towards understanding.',
    limitations: 'An idealised programme for a ruling class in an imagined city, not a description of actual Athenian schooling.',
  },
  {
    id: 'aristotle-politics', authors: 'Aristotle (trans. Benjamin Jowett)', title: 'Politics', publication: 'Project Gutenberg edition',
    date: 'c. 350 BCE', type: 'classical', url: 'https://www.gutenberg.org/ebooks/6762',
    findings: 'Book VIII argues that education should be public and should prepare citizens for the noble use of leisure (scholē), not only for useful occupations; it discusses letters, gymnastics, music and drawing.',
    limitations: 'Assumes a society in which slaves and others perform necessary labour; its "free person" excludes most of the population.',
  },
  {
    id: 'aristotle-ethics', authors: 'Aristotle (trans. W. D. Ross)', title: 'Nicomachean Ethics', publication: 'Internet Classics Archive (MIT)',
    date: 'c. 340 BCE', type: 'classical', url: 'https://classics.mit.edu/Aristotle/nicomachaen.html',
    findings: 'Defines eudaimonia as activity of the soul in accordance with virtue over a complete life, and distinguishes theoretical wisdom (sophia), practical wisdom (phronēsis) and craft knowledge (technē).',
    limitations: 'A virtue ethics rooted in the Greek polis; its account of who can flourish is restrictive by modern standards.',
  },
  {
    id: 'seneca-88', authors: 'Seneca (trans. Richard M. Gummere)', title: 'Moral Letters to Lucilius, Letter 88: On Liberal and Vocational Studies', publication: 'Wikisource',
    date: 'c. 65 CE', type: 'classical', url: 'https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_88',
    findings: 'Questions whether the liberal arts make people good; argues they only prepare the mind for philosophy, the study of virtue. An early internal critique of the curriculum.',
    limitations: 'A Stoic moralist\'s polemic, not a survey of Roman education.',
  },
  {
    id: 'sep-liberal-arts', authors: 'Stanford Encyclopedia of Philosophy (various authors)', title: 'Medieval Philosophy', publication: 'Stanford Encyclopedia of Philosophy',
    date: 'Rev. 2022', type: 'reference', url: 'https://plato.stanford.edu/entries/medieval-philosophy/',
    findings: 'Overview of the medieval intellectual tradition, including the transmission of the liberal arts through Boethius and Cassiodorus, the cathedral schools and the arts faculty of the universities.',
    limitations: 'A philosophical overview; institutional history of schooling is treated only in passing.',
  },
  {
    id: 'sep-boethius', authors: 'John Marenbon', title: 'Anicius Manlius Severinus Boethius', publication: 'Stanford Encyclopedia of Philosophy',
    date: 'Rev. 2021', type: 'reference', url: 'https://plato.stanford.edu/entries/boethius/',
    findings: 'Boethius (c. 480–524) wrote handbooks on arithmetic and music (and probably geometry), and his De institutione arithmetica uses the term quadrivium for the four mathematical disciplines.',
    limitations: 'Reference entry; several attributions of Boethian mathematical works remain debated.',
  },
  {
    id: 'stahl-capella', authors: 'William Harris Stahl, Richard Johnson and E. L. Burge', title: 'Martianus Capella and the Seven Liberal Arts', publication: 'Columbia University Press (Records of Civilization; Wellcome Collection catalogue record)',
    date: '1971–1977', type: 'book', url: 'https://wellcomecollection.org/works/xdsc858d',
    findings: 'Study and translation of Martianus Capella\'s De nuptiis Philologiae et Mercurii (5th century), the allegory in which the seven liberal arts appear as bridesmaids; the canonical seven-art list it fixed shaped medieval teaching for centuries.',
    limitations: 'The original is an allegorical encyclopedia of uneven technical quality; scholarly translation choices shape how it is read.',
  },
  {
    id: 'hugh-didascalicon', authors: 'Hugh of St Victor (trans. Jerome Taylor)', title: 'The Didascalicon of Hugh of St. Victor: A Medieval Guide to the Arts', publication: 'Columbia University Press (Internet Archive scan)',
    date: 'c. 1120s–1130s (trans. 1961)', type: 'classical', url: 'https://archive.org/details/didascaliconmedi00hugo',
    findings: 'Classifies knowledge into theoretical, practical, mechanical and logical, and names seven mechanical arts (fabric-making, armament, commerce, agriculture, hunting, medicine and theatrics) beside the seven liberal arts.',
    limitations: 'Written for a monastic school; ranks the mechanical arts below the liberal ones.',
  },
  {
    id: 'rashdall-universities', authors: 'Hastings Rashdall', title: 'The Universities of Europe in the Middle Ages, vol. 1', publication: 'Clarendon Press (Internet Archive scan)',
    date: '1895', type: 'book', url: 'https://archive.org/details/universitiesofeu01rash',
    findings: 'Classic institutional history of the medieval universities: the arts faculty as the preparatory course and theology, law and medicine as the higher faculties.',
    limitations: 'Dated in parts and Eurocentric in framing; later scholarship revises many details.',
  },
  {
    id: 'melton-prussia', authors: 'James Van Horn Melton', title: 'Absolutism and the Eighteenth-Century Origins of Compulsory Schooling in Prussia and Austria', publication: 'Cambridge University Press',
    date: '1988', type: 'book', url: 'https://www.cambridge.org/9780521346689',
    findings: 'History of the compulsory-schooling movements under Frederick the Great and Maria Theresa, including Prussia\'s General-Landschul-Reglement of 1763; schooling served state-building, religious and economic aims together.',
    limitations: 'Focused on two German-speaking states; enforcement lagged far behind the regulations.',
  },
  {
    id: 'mass-1852', authors: 'Encyclopedia.com (Major Acts of Congress and related entries)', title: 'An Act Concerning the Attendance of Children at School (Massachusetts, 1852)', publication: 'Encyclopedia.com',
    date: '1852 (entry undated)', type: 'reference', url: 'https://encyclopedia.com/social-sciences/applied-and-social-sciences-magazines/act-concerning-attendance-children-school',
    findings: 'Massachusetts\' 1852 act was the first US statewide law requiring school attendance; by 1918 every state had one.',
    limitations: 'A reference summary; the original law was weakly enforced.',
  },
  {
    id: 'uk-1870', authors: 'UK Parliament', title: 'The 1870 Education Act', publication: 'UK Parliament, Living Heritage',
    date: '1870 (page undated)', type: 'reference', url: 'https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/school/overview/1870educationact/',
    findings: 'The Elementary Education Act 1870 created school boards to provide elementary schooling across England and Wales where voluntary provision was lacking.',
    limitations: 'Institutional summary; attendance became compulsory only through later acts (1880).',
  },
  // ── Renaissance and early modern ─────────────────────────────────────────────────────
  {
    id: 'kallendorf-humanist', authors: 'Craig W. Kallendorf (ed. and trans.)', title: 'Humanist Educational Treatises', publication: 'Harvard University Press (I Tatti Renaissance Library)',
    date: '2002', type: 'classical', url: 'https://itatti.harvard.edu/node/561',
    findings: 'Texts by Vergerio, Bruni, Piccolomini and Guarino on the studia humanitatis: grammar, rhetoric, poetry, history and moral philosophy, combined with physical exercise and formation of character.',
    limitations: 'Programmes written for elite boys (and, in Bruni\'s case, a noblewoman); not mass schooling.',
  },
  {
    id: 'burckhardt-renaissance', authors: 'Jacob Burckhardt (trans. S. G. C. Middlemore)', title: 'The Civilisation of the Renaissance in Italy', publication: 'Project Gutenberg edition',
    date: '1860', type: 'classical', url: 'https://www.gutenberg.org/ebooks/2074',
    findings: 'Popularised the image of the Renaissance "many-sided" or universal man (uomo universale), with Leon Battista Alberti as the exemplar and Leonardo as its culmination.',
    limitations: 'A 19th-century interpretation; historians now regard its sharp contrast between "medieval" and "Renaissance" individuality as overstated.',
  },
  {
    id: 'kemp-leonardo', authors: 'Martin Kemp', title: 'Leonardo da Vinci: The Marvellous Works of Nature and Man', publication: 'Oxford University Press (rev. ed.)',
    date: '2006', type: 'book', url: 'https://global.oup.com/academic/product/leonardo-da-vinci-9780199207787',
    findings: 'Shows how Leonardo\'s painting, anatomy, engineering and natural philosophy formed one inquiry grounded in observation and drawing; he described himself as a man without (Latin) letters.',
    limitations: 'Leonardo\'s notebooks were largely unpublished in his lifetime; his direct influence on science was limited.',
  },
  {
    id: 'comenius-didactica', authors: 'John Amos Comenius (trans. M. W. Keatinge)', title: 'The Great Didactic', publication: 'Adam and Charles Black (Internet Archive scan)',
    date: '1657 (trans. 1896)', type: 'classical', url: 'https://archive.org/details/greatdidacticofj00come',
    findings: 'Argues for teaching "all things to all people", girls and boys, rich and poor, in graded schools: an early programme of universal education and of pansophia, the unity of all knowledge.',
    limitations: 'Grounded in a 17th-century Protestant theology of knowledge.',
  },
  {
    id: 'encyclopedie-tree', authors: 'Denis Diderot and Jean le Rond d\'Alembert', title: 'Système figuré des connaissances humaines (Encyclopédie, vol. 1)', publication: 'ARTFL Encyclopédie Project, University of Chicago (front matter)',
    date: '1751', type: 'classical', url: 'https://encyclopedie.uchicago.edu/front-matter',
    findings: 'The Encyclopédie\'s "figurative system" of human knowledge, adapted from Francis Bacon, divides all knowledge by faculty: memory (history), reason (philosophy) and imagination (poetry). A precedent for drawing knowledge as a map.',
    limitations: 'Its faculty-based division reflects 18th-century psychology and places theology and the mechanical arts in contested positions.',
  },
  // ── Modern educational philosophy ─────────────────────────────────────────────────────
  {
    id: 'newman-idea', authors: 'John Henry Newman', title: 'The Idea of a University', publication: 'Project Gutenberg edition',
    date: '1852/1873', type: 'classical', url: 'https://www.gutenberg.org/ebooks/24526',
    findings: 'Defends liberal knowledge as its own end and the cultivation of an "enlarged" mind able to see the relations between fields; argues the university should not be reduced to professional training.',
    limitations: 'A Catholic university apologetic of its time; dismissive of research as the university\'s core task.',
  },
  {
    id: 'dewey-democracy', authors: 'John Dewey', title: 'Democracy and Education', publication: 'Project Gutenberg edition',
    date: '1916', type: 'classical', url: 'https://www.gutenberg.org/ebooks/852',
    findings: 'Education as the continuous reconstruction of experience; learning through shared activity and inquiry; rejects the split between "liberal" and "vocational" education as a legacy of class division.',
    limitations: 'Its optimism about schooling as a lever of democratic reform has been debated; implementation of "progressive education" varied widely.',
  },
  {
    id: 'bobbitt-curriculum', authors: 'Franklin Bobbitt', title: 'The Curriculum', publication: 'Houghton Mifflin (Internet Archive scan)',
    date: '1918', type: 'classical', url: 'https://archive.org/details/curriculum00bobbrich',
    findings: 'Applies scientific management to schooling: derive objectives from the activities of adult occupational and civic life. A founding text of the "social efficiency" view of curriculum.',
    limitations: 'Primary source for a view, not evidence that schooling became purely vocational.',
  },
  {
    id: 'pieper-leisure', authors: 'Josef Pieper (trans. Alexander Dru)', title: 'Leisure: The Basis of Culture', publication: 'Faber & Faber / Pantheon, trans. with an introduction by T. S. Eliot (WorldCat record)',
    date: '1948 (German); 1952 (English)', type: 'book', url: 'https://search.worldcat.org/oclc/422365',
    findings: 'Argues that the "world of total work" reduces people to functionaries; leisure, as receptive contemplation and celebration, is the root of culture and of the liberal arts.',
    limitations: 'A Thomist and explicitly religious argument (some readers argue the English title overstates the thesis, which ties leisure to worship); its sociology of work is impressionistic.',
  },
  {
    id: 'arendt-crisis', authors: 'Hannah Arendt', title: 'The Crisis in Education (in Between Past and Future)', publication: 'Penguin Classics',
    date: '1954/1961', type: 'book', url: 'https://www.penguinrandomhouse.com/books/299802/between-past-and-future-by-hannah-arendt/',
    findings: 'Education is where adults decide whether they love the world enough to take responsibility for it, and love children enough to prepare them to renew it, without dictating what they will make of it.',
    limitations: 'A philosophical essay prompted by American school controversies of the 1950s, not an empirical study.',
  },
  {
    id: 'arendt-condition', authors: 'Hannah Arendt', title: 'The Human Condition', publication: 'University of Chicago Press',
    date: '1958', type: 'book', url: 'https://press.uchicago.edu/ucp/books/book/chicago/H/bo29137972.html',
    findings: 'Distinguishes labour (sustaining life), work (making a durable world) and action (appearing and acting together in public); warns of a society of labourers about to be freed from labour, which knows no higher activities.',
    limitations: 'Conceptual distinctions that are hard to operationalise; its account of the labour movement is contested.',
  },
  {
    id: 'illich-deschooling', authors: 'Ivan Illich', title: 'Deschooling Society', publication: 'Harper & Row (Internet Archive scan)',
    date: '1971', type: 'book', url: 'https://archive.org/details/deschoolingsocie00illi',
    findings: 'Criticises the confusion of schooling with education and of credentials with competence; proposes "learning webs" that connect learners to resources, skill exchanges and peers.',
    limitations: 'A polemic; its proposals were influential as critique but rarely implemented at scale.',
  },
  {
    id: 'unesco-faure', authors: 'Edgar Faure et al. (UNESCO)', title: 'Learning to Be: The World of Education Today and Tomorrow', publication: 'UNESCO',
    date: '1972', type: 'policy', url: 'https://unesdoc.unesco.org/ark:/48223/pf0000001801',
    findings: 'Made lifelong education the organising idea for educational reform and argued for the "complete" person rather than training for a single job.',
    limitations: 'An aspirational policy report, not evaluated evidence.',
  },
  {
    id: 'unesco-delors', authors: 'Jacques Delors et al. (UNESCO)', title: 'Learning: The Treasure Within', publication: 'UNESCO',
    date: '1996', type: 'policy', url: 'https://unesdoc.unesco.org/ark:/48223/pf0000109590',
    findings: 'Proposes four pillars of education: learning to know, to do, to live together and to be.',
    limitations: 'Aspirational and widely cited, but its pillars are broad and loosely operationalised.',
  },
  {
    id: 'nussbaum-notforprofit', authors: 'Martha C. Nussbaum', title: 'Not for Profit: Why Democracy Needs the Humanities', publication: 'Princeton University Press',
    date: '2010', type: 'book', url: 'https://press.princeton.edu/books/paperback/9780691173320/not-for-profit',
    findings: 'Argues that education for economic growth alone neglects the critical thinking, imagination and empathy that democratic citizenship requires.',
    limitations: 'Normative argument; evidence for the civic effects of humanities education is mostly indirect.',
  },
  {
    id: 'sen-development', authors: 'Amartya Sen', title: 'Development as Freedom', publication: 'Oxford University Press',
    date: '1999', type: 'book', url: 'https://global.oup.com/academic/product/development-as-freedom-9780192893307',
    findings: 'The capability approach: judge development by the real freedoms people have to do and be what they have reason to value, not by income alone.',
    limitations: 'Deliberately leaves the list of capabilities open, which makes measurement contested.',
  },
  // ── Non-Western intellectual traditions ───────────────────────────────────────────────
  {
    id: 'sep-confucius', authors: 'Jeffrey Riegel', title: 'Confucius', publication: 'Stanford Encyclopedia of Philosophy',
    date: 'Rev. 2013', type: 'reference', url: 'https://plato.stanford.edu/entries/confucius/',
    findings: 'Confucian learning joins textual study with ritual practice and self-cultivation; the Zhou-era "six arts" (rites, music, archery, charioteering, calligraphy and mathematics) joined bodily, aesthetic and intellectual formation.',
    limitations: 'Reference entry; much of what is attributed to Confucius was compiled by later disciples.',
  },
  {
    id: 'sep-farabi', authors: 'Therese-Anne Druart', title: 'al-Farabi', publication: 'Stanford Encyclopedia of Philosophy',
    date: 'Rev. 2020', type: 'reference', url: 'https://plato.stanford.edu/entries/al-farabi/',
    findings: 'Al-Farabi (c. 870–950) wrote an Enumeration of the Sciences that classifies the sciences of language, logic, mathematics (including music, astronomy, optics and mechanics), physics, metaphysics and political science.',
    limitations: 'Reference entry; the detailed classification is summarised rather than reproduced.',
  },
  {
    id: 'ibn-khaldun', authors: 'Encyclopaedia Britannica (various authors)', title: 'Ibn Khaldun', publication: 'Encyclopaedia Britannica',
    date: 'Rev. 2025', type: 'reference', url: 'https://www.britannica.com/biography/Ibn-Khaldun',
    findings: 'Ibn Khaldun\'s Muqaddimah (1377) treats crafts and sciences as products of social organisation, and analyses how knowledge, habit and teaching are transmitted in civilisations.',
    limitations: 'Reference entry.',
  },
  {
    id: 'kautilya-arthashastra', authors: 'Kautilya (trans. R. Shamasastry)', title: 'Arthashastra', publication: 'Government Press, Bangalore (Internet Archive scan)',
    date: 'c. 3rd c. BCE–3rd c. CE (trans. 1915)', type: 'classical', url: 'https://archive.org/details/Arthasastra_English_Translation',
    findings: 'Book I lists four fields of learning: philosophy and reasoning (anvikshiki), the Vedas (trayi), economics (varta) and government (dandaniti), an ancient classification that already includes economics and governance.',
    limitations: 'Dating and authorship are debated; a treatise for rulers, not a general theory of education.',
  },
  {
    id: 'kimmerer-sweetgrass', authors: 'Robin Wall Kimmerer', title: 'Braiding Sweetgrass: Indigenous Wisdom, Scientific Knowledge and the Teachings of Plants', publication: 'Milkweed Editions',
    date: '2013', type: 'book', url: 'https://milkweed.org/book/braiding-sweetgrass',
    findings: 'A botanist and Potawatomi citizen shows how Indigenous knowledge and scientific ecology can complement each other, with reciprocity and responsibility built into knowing.',
    limitations: 'Essayistic; draws on particular nations\' traditions that should not be generalised as "Indigenous knowledge" in the singular.',
  },
  // ── Embodiment, craft, flourishing, wisdom ─────────────────────────────────────────────
  {
    id: 'varela-embodied', authors: 'Francisco J. Varela, Evan Thompson and Eleanor Rosch', title: 'The Embodied Mind: Cognitive Science and Human Experience (rev. ed.)', publication: 'MIT Press',
    date: '1991/2016', type: 'book', url: 'https://mitpress.mit.edu/9780262529365/the-embodied-mind/',
    findings: 'Founding text of enactive cognitive science: cognition arises from the history of a body acting in a world; it also brings Buddhist contemplative traditions into dialogue with cognitive science.',
    limitations: 'Theoretical framework; empirical support for strong "embodied" claims varies across domains.',
  },
  {
    id: 'polanyi-tacit', authors: 'Michael Polanyi', title: 'The Tacit Dimension', publication: 'University of Chicago Press',
    date: '1966', type: 'book', url: 'https://press.uchicago.edu/ucp/books/book/chicago/T/bo6035368.html',
    findings: 'We can know more than we can tell: skilled knowing rests on tacit, embodied integration that resists full articulation.',
    limitations: 'Philosophical argument; how much tacit knowledge machine learning can capture is now an open empirical question.',
  },
  {
    id: 'sennett-craftsman', authors: 'Richard Sennett', title: 'The Craftsman', publication: 'Yale University Press',
    date: '2008', type: 'book', url: 'https://yalebooks.yale.edu/book/9780300151190/the-craftsman/',
    findings: 'Craftsmanship, the desire to do a job well for its own sake, links hand and head; skill develops through repetition, resistance and correction.',
    limitations: 'Interpretive social theory built on historical examples, not systematic measurement.',
  },
  {
    id: 'vanderweele-flourishing', authors: 'Tyler J. VanderWeele', title: 'On the Promotion of Human Flourishing', publication: 'PNAS 114(31): 8148–8156',
    date: '2017', type: 'peer-reviewed', url: 'https://doi.org/10.1073/pnas.1702996114',
    findings: 'Proposes five domains of flourishing (happiness and life satisfaction; health; meaning and purpose; character and virtue; close social relationships) plus financial and material stability, and reviews pathways such as family, work, education and religious community.',
    limitations: 'Mostly observational evidence from high-income countries; causal claims are limited.',
  },
  {
    id: 'ryan-deci-sdt', authors: 'Richard M. Ryan and Edward L. Deci', title: 'Self-Determination Theory and the Facilitation of Intrinsic Motivation, Social Development, and Well-Being', publication: 'American Psychologist 55(1): 68–78',
    date: '2000', type: 'peer-reviewed', url: 'https://doi.org/10.1037/0003-066X.55.1.68',
    findings: 'Autonomy, competence and relatedness are basic psychological needs; environments that support them foster intrinsic motivation and well-being.',
    limitations: 'Cross-cultural generality of the needs has been debated, though much later research supports it.',
  },
  {
    id: 'jahoda-marienthal', authors: 'Marie Jahoda, Paul F. Lazarsfeld and Hans Zeisel', title: 'Marienthal: The Sociography of an Unemployed Community', publication: 'Aldine (1971); Transaction/Routledge reprint',
    date: '1933 (English 1971)', type: 'book', url: 'https://www.routledge.com/products/9780765809445',
    findings: 'Mass unemployment in an Austrian village led not to revolt but to resignation and the collapse of time structure: evidence that employment provides more than income.',
    limitations: 'Involuntary unemployment in poverty and stigma differs from a funded, chosen life without wage labour.',
  },
  {
    id: 'sternberg-wisdom', authors: 'Robert J. Sternberg', title: 'A Balance Theory of Wisdom', publication: 'Review of General Psychology 2(4): 347–365',
    date: '1998', type: 'peer-reviewed', url: 'https://doi.org/10.1037/1089-2680.2.4.347',
    findings: 'Wisdom is the application of tacit knowledge, guided by values, to balance intrapersonal, interpersonal and extrapersonal interests over the short and long term toward a common good; argues wisdom can be taught.',
    limitations: 'Theory-driven; evidence that school programmes increase wisdom is limited.',
  },
  {
    id: 'grossmann-wisdom', authors: 'Igor Grossmann, Nic M. Weststrate, Monika Ardelt et al.', title: 'The Science of Wisdom in a Polarized World: Knowns and Unknowns', publication: 'Psychological Inquiry 31(2): 103–133',
    date: '2020', type: 'peer-reviewed', url: 'https://doi.org/10.1080/1047840X.2020.1750917',
    findings: 'Expert consensus centres wisdom on perspectival metacognition (intellectual humility, recognising uncertainty, considering diverse perspectives, integrating them) in service of moral aims.',
    limitations: 'The authors themselves list open questions about measurement, cultural variation and trainability.',
  },
  {
    id: 'maska-power-wisdom', authors: 'Laura Maska, Dimitrios Kalamaras and Charalambos Tsekeris', title: 'The Power–Wisdom Gap: Reframing Higher Education for Human Flourishing in the Age of Artificial Intelligence', publication: 'Sustainability 18(14): 7076',
    date: '2026-07-10', type: 'peer-reviewed', url: 'https://doi.org/10.3390/su18147076',
    findings: 'Argues that higher education\'s central challenge is shifting from knowledge scarcity to power abundance; the deficit is one of formation, not of knowledge. Proposes "flourishing stewardship" as a first principle and a Flourishing Stewardship Transformation Model with six formation capacities and five institutional levers.',
    limitations: 'Conceptual design with a systematised scoping review: it offers propositions and indicators for testing, not empirical evidence that the model improves outcomes. Focused on higher education.',
  },
  // ── AI capability, automation and human oversight ─────────────────────────────────────
  {
    id: 'metr-2026-q4', authors: 'Megan Kinniment, Manish Shetty, Brian Goodrich, Matt Putz et al. (METR)', title: 'AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure', publication: 'METR blog',
    date: '2026-11-20', type: 'primary-research', url: 'https://metr.org/blog/2026-11-20-q4-2026-capability-update/',
    findings: 'Combined TH1.1 and TH2 50% time horizons double roughly every 3.61 months (95% CI 2.08–4.94). Naive extrapolation reaches the task set\'s 200-hour ceiling around July 2027. Models often match or beat skilled humans on coding and optimisation tasks with strong feedback, but appear to have worse judgment than experts where feedback loops are long or solutions must generalise. The composite METR Capability Index shows no obvious general acceleration.',
    limitations: 'Task horizons measure completion of benchmark tasks at a 50% success threshold, not general intelligence or job replacement. Human baselines directly support only a minority of time estimates; METR says its measures are becoming harder to interpret as tasks saturate.',
  },
  {
    id: 'metr-2025-horizons', authors: 'Thomas Kwa, Ben West, Joel Becker et al. (METR)', title: 'Measuring AI Ability to Complete Long Software Tasks', publication: 'METR blog / arXiv:2503.14499',
    date: '2025-03-19', type: 'primary-research', url: 'https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/',
    findings: 'Introduces the "time horizon" metric: the length of task, measured by how long it takes skilled humans, that a model completes with 50% reliability. Found a doubling time of around seven months over 2019–2025.',
    limitations: 'Software and research-engineering tasks only; tasks are cleaner than real work; reliability at higher thresholds (e.g. 80%) is much lower.',
  },
  {
    id: 'metr-2025-rct', authors: 'Joel Becker, Nate Rush, Elizabeth Barnes and David Rein (METR)', title: 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity', publication: 'METR blog / arXiv:2507.09089',
    date: '2025-07-10', type: 'primary-research', url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/',
    findings: 'In a randomised trial, experienced developers working in their own large repositories took 19% longer with early-2025 AI tools, while believing the tools had sped them up.',
    limitations: 'Sixteen developers in mature codebases with early-2025 tools; METR itself warns against generalising, and later redesigned the study.',
  },
  {
    id: 'good-ultraintelligent', authors: 'I. J. Good', title: 'Speculations Concerning the First Ultraintelligent Machine', publication: 'Advances in Computers 6: 31–88',
    date: '1965', type: 'peer-reviewed', url: 'https://doi.org/10.1016/S0065-2458(08)60418-0',
    findings: 'The original "intelligence explosion" argument: a machine that can design better machines could trigger recursive self-improvement.',
    limitations: 'A speculative argument, not a forecast with evidence; timing claims in the paper proved wrong.',
  },
  {
    id: 'ai-2027', authors: 'Daniel Kokotajlo, Scott Alexander, Thomas Larsen, Eli Lifland and Romeo Dean', title: 'AI 2027', publication: 'AI Futures Project',
    date: '2025-04-03', type: 'commentary', url: 'https://ai-2027.com/',
    findings: 'A detailed scenario in which automated AI research drives rapid capability gains in 2027, with branching outcomes depending on governance choices.',
    limitations: 'An explicit scenario built on judgmental forecasts; the authors present it as one plausible path, not a prediction.',
  },
  {
    id: 'grace-survey', authors: 'Katja Grace, Harlan Stewart, Julia Fabienne Sandkühler et al.', title: 'Thousands of AI Authors on the Future of AI', publication: 'arXiv:2401.02843 (later in the Journal of Artificial Intelligence Research)',
    date: '2024', type: 'primary-research', url: 'https://arxiv.org/abs/2401.02843',
    findings: 'Survey of 2,778 published AI researchers; aggregate forecasts for full automation of all occupations sit far later than for "high-level machine intelligence", and estimates are highly sensitive to question framing.',
    limitations: 'Expert opinion, not measurement; framing effects show how unstable these forecasts are.',
  },
  {
    id: 'bainbridge-ironies', authors: 'Lisanne Bainbridge', title: 'Ironies of Automation', publication: 'Automatica 19(6): 775–779',
    date: '1983', type: 'peer-reviewed', url: 'https://doi.org/10.1016/0005-1098(83)90046-8',
    findings: 'The more automated a system, the more crucial and the harder the human supervisor\'s role: operators lose the practised skill they need precisely when automation fails.',
    limitations: 'Based on industrial process control; its ironies are argued, not measured, though widely confirmed since.',
  },
  {
    id: 'parasuraman-bias', authors: 'Raja Parasuraman and Dietrich H. Manzey', title: 'Complacency and Bias in Human Use of Automation: An Attentional Integration', publication: 'Human Factors 52(3): 381–410',
    date: '2010', type: 'peer-reviewed', url: 'https://doi.org/10.1177/0018720810376055',
    findings: 'Reviews evidence that people over-rely on automated aids (automation bias and complacency), affecting experts as well as novices, and that training alone only partly prevents it.',
    limitations: 'Studies mostly predate generative AI; how the effects scale to language-model agents is still being measured.',
  },
  {
    id: 'long-magerko-literacy', authors: 'Duri Long and Brian Magerko', title: 'What is AI Literacy? Competencies and Design Considerations', publication: 'Proceedings of CHI 2020',
    date: '2020', type: 'peer-reviewed', url: 'https://doi.org/10.1145/3313831.3376727',
    findings: 'Defines AI literacy as competencies that let people critically evaluate AI, communicate and collaborate with it, and use it as a tool; proposes 17 competencies.',
    limitations: 'Predates large language model agents; the competencies are a literature synthesis, not validated outcomes.',
  },
  // ── Economics and post-labor ─────────────────────────────────────────────────────────
  {
    id: 'keynes-grandchildren', authors: 'John Maynard Keynes', title: 'Economic Possibilities for Our Grandchildren', publication: 'Essays in Persuasion (Economics Network archive)',
    date: '1930', type: 'classical', url: 'https://www.economicsnetwork.ac.uk/archive/keynes_persuasion/Economic_Possibilities_for_our_Grandchildren.htm',
    findings: 'Predicts that within a century the "economic problem" could be solved and the real problem would become how to use freedom from pressing economic cares; names "technological unemployment".',
    limitations: 'Its 15-hour week did not arrive: productivity gains were taken mostly as consumption, not leisure.',
  },
  {
    id: 'autor-jobs', authors: 'David H. Autor', title: 'Why Are There Still So Many Jobs? The History and Future of Workplace Automation', publication: 'Journal of Economic Perspectives 29(3): 3–30',
    date: '2015', type: 'peer-reviewed', url: 'https://doi.org/10.1257/jep.29.3.3',
    findings: 'Automation substitutes for some tasks but complements others, raising demand for labour that is hard to automate; the strongest mainstream case against simple job-loss narratives.',
    limitations: 'Written before generative AI, whose task coverage is broader than previous automation.',
  },
  {
    id: 'acemoglu-restrepo-tasks', authors: 'Daron Acemoglu and Pascual Restrepo', title: 'Automation and New Tasks: How Technology Displaces and Reinstates Labor', publication: 'Journal of Economic Perspectives 33(2): 3–30',
    date: '2019', type: 'peer-reviewed', url: 'https://doi.org/10.1257/jep.33.2.3',
    findings: 'Labour demand depends on a race between automation that displaces workers from tasks and the creation of new tasks that reinstates them; in recent US decades displacement has outpaced reinstatement.',
    limitations: 'Task-based accounting framework; whether new-task creation can keep pace with general-purpose AI is unresolved.',
  },
  {
    id: 'acemoglu-johnson-power', authors: 'Daron Acemoglu and Simon Johnson', title: 'Power and Progress: Our Thousand-Year Struggle over Technology and Prosperity', publication: 'PublicAffairs',
    date: '2023', type: 'book', url: 'https://www.hachettebookgroup.com/titles/daron-acemoglu/power-and-progress/9781541702554/',
    findings: 'Historical argument that technology\'s gains are shared only when institutions and countervailing power direct them; the direction of technology is a choice.',
    limitations: 'Broad historical synthesis; contested by economists who see stronger automatic diffusion of gains.',
  },
  {
    id: 'shapiro-enterprise', authors: 'David Shapiro', title: 'The "Post-Labor Enterprise"', publication: 'Substack',
    date: '2025-10-31', type: 'commentary', url: 'https://daveshap.substack.com/p/the-post-labor-enterprise',
    findings: 'Argues that AI and robotics refactor rather than abolish the firm: labour drops out as the main input, while land, capital and liability remain; scarcity shifts to physical bottlenecks of mass, distance, time and heat, and ownership of infrastructure becomes a deep moat.',
    limitations: 'Scenario and strategy writing on a newsletter, not peer-reviewed measurement.',
  },
  {
    id: 'shapiro-ple-pt1', authors: 'David Shapiro', title: 'Post-Labor Economics pt. I: The Rise of Automation', publication: 'Substack',
    date: '2025-07-19', type: 'commentary', url: 'https://daveshap.substack.com/p/post-labor-economics-pt-i-the-rise',
    findings: 'Frames automation as proceeding wherever machines are better, faster, cheaper or safer; traces the historical shedding of agricultural, industrial and service labour; distinguishes cognitive "hyper-abundance" from post-scarcity and calls for new distribution institutions.',
    limitations: 'Commentary; several figures in the post are unsourced, and physical limits are treated as engineering problems rather than measured.',
  },
  {
    id: 'shapiro-what-ple', authors: 'David Shapiro', title: 'What do I mean when I say "Post-Labor Economics" anyways?', publication: 'Substack',
    date: '2024-11-17', type: 'commentary', url: 'https://daveshap.substack.com/p/what-do-i-mean-when-i-say-post-labor',
    findings: 'Defines post-labor economics as the decoupling of economic growth from human labour; names an "economic agency paradox" (less wage income, less demand); rejects post-scarcity because physics and logistics still bind; proposes investment-based participation.',
    limitations: 'Commentary; its tokenisation proposals are speculative and untested.',
  },
  {
    id: 'shapiro-capitalism', authors: 'David Shapiro', title: 'These Two Things Will DESTROY CAPITALISM (The Structural End of Capitalism: Why AI Breaks the Wage-Labor Link)', publication: 'Substack',
    date: '2026-01-22', type: 'commentary', url: 'https://daveshap.substack.com/p/techno-feudalism-and-the-neo-bourgeoises',
    findings: 'Argues that when wages stop distributing purchasing power, a "realisation crisis" follows and the default drifts toward techno-feudalism; proposes non-wage demand through dividends on machine rents and "sovereign equity" in automated infrastructure.',
    limitations: 'Commentary and scenario; the URL slug differs from the published title.',
  },
  {
    id: 'shapiro-slowing', authors: 'David Shapiro', title: 'Why AI is slowing down in 2026', publication: 'Substack',
    date: '2026-01-29', type: 'commentary', url: 'https://daveshap.substack.com/p/why-ai-is-slowing-down-in-2026',
    findings: 'Argues that 2026 frictions are physical and operational (grid interconnection, transformers, memory, packaging, deployment) rather than regulatory; calls the period a "digestion phase" before acceleration resumes around 2028.',
    limitations: 'Commentary aggregating third-party figures that we have not independently verified.',
  },
  {
    id: 'plw', authors: 'The Post-Labor Wiki', title: 'Post-Labor Wiki: a source-first guide to post-labor economics', publication: 'Sister project',
    date: '2026', type: 'reference', url: 'https://post-labor-wiki.technoir.cloud/',
    findings: 'Evidence pages on labour share, automation, cash-transfer trials, ownership models and Shapiro\'s framework, with empirical, forecast and normative claims kept apart.',
    limitations: 'A secondary guide; follow its citations to the primary sources.',
  },
];

export const byId = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
