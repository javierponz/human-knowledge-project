# Research document: The Human Knowledge Project

Version 0.1 · 22 November 2026 · Live: https://human-knowledge-project.technoir.cloud

This document records the research behind the site, the final taxonomy, the capabilities framework, the significant
conceptual decisions and the technical architecture. The canonical data is `src/data/framework.mjs` (taxonomy) and
`src/data/sources.mjs` (bibliography); the tables below were generated from them on the date above.

## 1. Research governance

Every substantive passage on the site is tagged with one of four categories, rendered as a coloured rule and label:

| Code | Category | Standard |
|---|---|---|
| A | Historical fact | Reliable historical sources: primary texts in scholarly translation, or established scholarship |
| B | Empirical evidence | Documented research or measurement, reported with the study's own caveats |
| C | Philosophical proposition | Conceptual or normative argument |
| D | Future scenario | Conditional projection with explicit assumptions |

Sources are typed: classical text, book, peer-reviewed, primary research (institute reports such as METR), reference
work, intergovernmental report, commentary. Commentary (including David Shapiro's essays) supports scenarios and
frameworks only, never measured facts.

**Planning assumption.** 90% project-level confidence that advanced AI will substantially automate cognitive work and
progressively challenge the necessity of human labour across much of the economy. This is an editorial planning
assumption, not an empirical probability, and is not attributed to any researcher.

## 2. Findings by research area

### 2.1 Classical and medieval foundations (A)
- Greek *paideia*: formation of the whole person. Plato's *Republic* VII sets arithmetic, geometry, astronomy and harmonics
  before dialectic; Aristotle's *Politics* VIII argues for public education aimed at the right use of leisure (*scholē*).
- Roman *artes liberales*; Varro's nine disciplines included medicine and architecture; Seneca (Letter 88) doubted that the
  liberal arts make anyone good.
- Martianus Capella (5th c.) fixed the seven arts; Boethius (c. 500) used *quadrivium*; the arts course preceded the
  higher faculties of theology, law and medicine in the medieval university (Rashdall).
- Hugh of St Victor's *Didascalicon* (1120s–1130s) adds seven mechanical arts.

### 2.2 Renaissance and early modern (A, C)
- *Studia humanitatis* (grammar, rhetoric, poetry, history, moral philosophy) with physical formation (Kallendorf ed.).
- *Uomo universale* as Burckhardt's 1860 interpretation, Alberti as exemplar; now regarded as overstated in its
  medieval/Renaissance contrast. Leonardo (Kemp) is used as an illustration of observation and drawing as inquiry, not as
  a template.
- Comenius (universal schooling, pansophia) and the *Encyclopédie* tree (memory, reason, imagination) as precedents for
  mapping knowledge.

### 2.3 The historical transition (A, C)
- Mass schooling with the modern state: Prussia 1763 (Melton), Massachusetts 1852, England 1870.
- Specialisation and social-efficiency curriculum (Bobbitt 1918), contested by Newman and Dewey.
- Conclusion (C): modern education was never purely vocational; its *public justification* shifted towards employability,
  credentials and competitiveness, which AI now weakens.

### 2.4 Modern educational philosophy (A, C)
Dewey (education as reconstruction of experience; against the liberal/vocational split), Arendt (education as
responsibility for a common world; labour/work/action), Illich (schooling is not learning), Pieper (leisure as the basis
of culture), Newman, UNESCO's *Learning to Be* (1972) and Delors report (1996), Sen and Nussbaum (capabilities).

### 2.5 Non-Western traditions (A)
Confucian six arts; Kautilya's four fields of learning (philosophy/reasoning, Vedas, economics, government); al-Farabi's
*Enumeration of the Sciences*; Ibn Khaldun on crafts and sciences as social products; Indigenous relational knowledge
(Kimmerer). These shaped the taxonomy: bodily arts (PRAXIS), economics and government as fields of learning (CIVITAS),
mechanics and music within mathematics (MATHEMATICA, ARS).

### 2.6 METR, AI capability trajectories (B)
Source: METR, "AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure",
20 November 2026 (Kinniment, Shetty, Goodrich, Putz et al.). Read directly from metr.org on 22 November 2026.

- Combined TH1.1 + TH2 50% time-horizon doubling ≈ **3.61 months (95% CI 2.08–4.94)**; prior TH1.1 trend 105 days.
- TH2 verifiable subset alone: 1.65 months (CI 0.79–3.99), which METR treats cautiously.
- Naive extrapolation: 50% horizon of **200 hours** (the longest threshold in the task set) around **July 2027**.
- Models often match or beat skilled humans on coding and metric optimisation with strong feedback; public frontier
  models reach up to ~27 hours on the verifiable TH2 subset.
- Models appear to have **worse judgment than experts** where feedback loops are long or solutions must generalise;
  AI judges over-score work by similarly strong models.
- METR Capability Index: **no obvious general acceleration** (weak-to-moderate evidence against general acceleration,
  moderate evidence against deceleration).
- METR's caveats: human baselines directly support only a minority (9%) of time estimates; measures are getting harder to
  interpret; evidence is insufficient to rule out drastic AI R&D acceleration in the next couple of years.
- Earlier METR work used for context: the 2025 time-horizon paper (~7-month doubling, 2019–2025) and the 2025 developer
  RCT (experienced developers 19% slower with early-2025 tools).

Distinctions the site enforces: task horizon ≠ general intelligence; task ≠ profession; 50% success ≠ reliability; lab
results ≠ workplace results.

### 2.7 Dave Shapiro, post-labor economics (D, commentary)
All five essays named in the brief were read directly (22 November 2026):

| Essay | Date | Use on the site |
|---|---|---|
| The "Post-Labor Enterprise" | 31 Oct 2025 | Firm refactored to land, capital, liability; physical bottlenecks of mass, distance, time, heat; ownership as moat |
| Post-Labor Economics pt. I: The Rise of Automation | 19 Jul 2025 | Better/faster/cheaper/safer automation; hyper-abundance ≠ post-scarcity |
| What do I mean when I say "Post-Labor Economics" anyways? | 17 Nov 2024 | Definition (decoupling of growth from labour); economic agency paradox |
| These Two Things Will DESTROY CAPITALISM | 22 Jan 2026 | Realisation crisis, techno-feudalism default, dividends and sovereign equity |
| Why AI is slowing down in 2026 | 29 Jan 2026 | Physical/operational frictions; "digestion phase" to ~2028 |

Note: the fourth essay's URL slug mentions "neo-bourgeoises" but the published title differs and the term does not
appear in the text; the site cites it under its published title.

### 2.8 The Power–Wisdom Gap (B for the paper's existence and claims; C for our use)
Maska, Kalamaras & Tsekeris (2026), *Sustainability* 18(14): 7076, doi:10.3390/su18147076. The publisher page blocks
automated access; title, authors, date and abstract were taken from Crossref. Core claim: higher education's challenge
shifts from knowledge scarcity to power abundance; the deficit is formation. Contribution: flourishing stewardship and a
Flourishing Stewardship Transformation Model (six formation capacities, five institutional levers). **Assessment:**
conceptual with a systematised scoping review; no outcome evidence; higher-education scope only; wisdom measurement is
weak (see Sternberg 1998; Grossmann et al. 2020); treats power as a single quantity where it is distributed and owned.

### 2.9 Human development (B, C)
VanderWeele's flourishing domains; self-determination theory (autonomy, competence, relatedness); Marienthal (loss of
work without income or purpose produces resignation); embodied cognition (Varela, Thompson, Rosch); tacit knowledge
(Polanyi); craftsmanship (Sennett); automation bias (Parasuraman & Manzey) and the ironies of automation (Bainbridge);
AI literacy competencies (Long & Magerko).

## 3. Final knowledge taxonomy (v0.1)

| # | Domain | Question | Family | Lineage | Disciplines |
|---|---|---|---|---|---|
| I | **LOGOS**: Language, Meaning & Interpretation | How do humans construct, interpret and communicate meaning? | Word & Reason | Grammar, Rhetoric | Linguistics, Grammar, Literature, Semiotics, Communication, Narrative, Translation, Cultural interpretation |
| II | **RATIO**: Logic, Computation & Systems | How do we reason, model systems and solve problems? | Word & Reason | Logic | Formal logic, Computer science, Algorithms, Systems theory, Cybernetics, Complexity, Computational thinking, Artificial intelligence |
| III | **MATHEMATICA**: Mathematical Structures & Quantitative Reality | What mathematical structures underlie reality? | Number & Nature | Arithmetic, Geometry | Mathematics, Arithmetic, Geometry, Probability, Statistics, Mathematical modelling, Information theory, Abstract structures |
| IV | **PHYSICA**: Matter, Energy & Cosmos | What is the physical universe and how does it work? | Number & Nature | Astronomy, Philosophy | Physics, Chemistry, Astronomy, Cosmology, Earth sciences, Materials science, Energy systems, Engineering foundations |
| V | **BIOS**: Life, Mind & Living Systems | What is life, mind and consciousness? | Number & Nature | Medicine, Philosophy | Biology, Evolution, Genetics, Neuroscience, Psychology, Medicine, Ecology, Cognitive science, Consciousness research |
| VI | **PRAXIS**: Embodiment, Action & Practical Wisdom | How do humans translate knowledge into meaningful action? | Making & Doing | Mechanical arts | Embodied cognition, Physical competence, Craft and making, Applied problem-solving, Practical judgment, Physical education, Care, Experimental practice, Environmental competence, Human-AI collaboration in the physical world |
| VII | **ARS**: Art, Beauty & Creation | How do humans create, express and transform the world? | Making & Doing | Music, Poetry | Visual arts, Music, Architecture, Design, Literature as creative practice, Craftsmanship, Performance, Aesthetics, Creative experimentation |
| VIII | **CIVITAS**: Society, Economics & Civilisation | How do humans organise collective life and build civilisations? | Common Life | Law, Rhetoric | History, Economics, Sociology, Anthropology, Political science, Law, Institutions, Governance, International relations, Post-labor economics, Ownership and distribution |
| IX | **ETHOS**: Ethics, Philosophy & Human Values | How should we live and what should we value? | Common Life | Theology, Philosophy | Moral philosophy, Political philosophy, Metaphysics, Philosophy of mind, Aesthetics, Comparative philosophical traditions, Religious and contemplative traditions, Existential inquiry, Responsibility |
| X | **EPISTEME**: Knowledge, Science & Inquiry | What can we know, how do we know it and how do we distinguish knowledge from error? | Word & Reason | Philosophy, Logic | Epistemology, Scientific methodology, Philosophy of science, Research methods, Evidence evaluation, Information literacy, Uncertainty, Metacognition |

Ring order (neighbours share most): LOGOS → RATIO → MATHEMATICA → PHYSICA → BIOS → PRAXIS → ARS → CIVITAS → ETHOS →
EPISTEME → (LOGOS). Four contiguous families: Word & Reason, Number & Nature, Making & Doing, Common Life. 23 links, each
naming shared disciplines (see `/framework/`).

### Cross-domain fields

| Field | Spans |
|---|---|
| Engineering | PHYSICA, MATHEMATICA, RATIO, PRAXIS |
| Medicine & care | BIOS, PHYSICA, ETHOS, PRAXIS |
| Education | EPISTEME, BIOS, ETHOS, CIVITAS |
| Artificial intelligence | RATIO, MATHEMATICA, BIOS, ETHOS, CIVITAS |
| Architecture & the built world | ARS, PHYSICA, MATHEMATICA, CIVITAS |
| Environmental stewardship | PHYSICA, BIOS, CIVITAS, PRAXIS |
| Religious & contemplative studies | ETHOS, LOGOS, CIVITAS, ARS |

### Taxonomy validation decisions
1. **Missing categories.** Checked against the medieval arts and faculties, al-Farabi, the *Encyclopédie* tree and
   Kautilya. Added explicitly: religious and contemplative traditions (ETHOS), care (PRAXIS).
2. **Overlaps.** RATIO = reasoning and systems as processes; MATHEMATICA = abstract structure and quantity. EPISTEME =
   how we know; ETHOS = what we value. Boundary overlaps are drawn as links, not hidden.
3. **Engineering** stays distributed (PHYSICA, MATHEMATICA, RATIO, PRAXIS) and is made visible as a field.
4. **Education** is transversal: a field plus the metacognition capability.
5. **Spirituality** now explicit in ETHOS and as a field; whether it deserves a domain is an open question.
6. **Extensibility.** New disciplines enter as domain members, links or fields; a new domain needs a new fundamental
   question. Ten is a result, not a rule.

## 4. Human capabilities framework

| # | Capability | Definition | Cultivated most in |
|---|---|---|---|
| 1 | Independent judgment | Forming one's own considered view and acting on it, rather than deferring by default to authority, crowds or machines. | EPISTEME, ETHOS, PRAXIS |
| 2 | Critical reasoning | Analysing arguments, evidence and assumptions; recognising fallacies, including one's own. | RATIO, EPISTEME, LOGOS |
| 3 | Epistemic humility | Calibrating confidence to evidence, recognising the limits of one's knowledge and changing one's mind for good reasons. | EPISTEME, MATHEMATICA, ETHOS |
| 4 | Creativity | Bringing something new and valuable into being, through play, discipline and the willingness to fail. | ARS, MATHEMATICA, PRAXIS |
| 5 | Ethical decision-making | Reasoning about right action under uncertainty and disagreement, and taking responsibility for the result. | ETHOS, CIVITAS, BIOS |
| 6 | Communication | Expressing ideas clearly and listening well, across languages, disciplines and cultures. | LOGOS, ARS, CIVITAS |
| 7 | Collaboration | Working with others towards shared ends: trust, coordination, disagreement handled well. | CIVITAS, PRAXIS, LOGOS |
| 8 | Physical and emotional self-development | Caring for one's body, attention and emotional life; building the resilience to live well. | BIOS, PRAXIS, ETHOS |
| 9 | Practical agency | The capacity to make things happen in the world: start, organise, build, repair and persist. | PRAXIS, PHYSICA, CIVITAS |
| 10 | Metacognition and lifelong learning | Knowing how one learns, monitoring one's understanding and continuing to learn throughout life. | EPISTEME, BIOS, RATIO |

AI fluency components: Capabilities and limitations; Working with AI; Delegation; Evaluating outputs; Supervising agents; Failure modes; Independent judgment; Human-AI collaboration; Technological governance.

AI fluency is transversal: it runs through every domain and capability, and is cultivated most directly in RATIO,
EPISTEME, ETHOS, CIVITAS and PRAXIS.

## 5. Significant conceptual decisions (decision log)

| Decision | Reason |
|---|---|
| Every domain gets a historical ancestor (seven arts, philosophy, higher faculties, mechanical arts, humanist poetry) | Makes the "Trivium. Quadrivium. Beyond." relationship concrete and checkable rather than decorative |
| Fields distinct from domains | Keeps the taxonomy small and extensible; avoids splitting engineering's science from its craft |
| PRAXIS equal in standing to the liberal domains | Rejects the medieval ranking of head over hand; embodied and practical knowledge grows in value under automation |
| Name kept: "The Human Knowledge Project" | Clear in English and Spanish, no invented Latin; no organisation found under the exact name, but .org and .com are held by others, so it remains provisional |
| Domain labels in Latin/Greek (LOGOS…) kept with plain-English titles | Brief's terms; each is paired with a plain title for accessibility |
| Robustness to timing as a design principle | Every element must be worth learning if the AI transition is slower or uneven |
| The 90% figure presented only as a project planning assumption | Brief's instruction; no researcher has published that probability |

## 6. Technical architecture

- **Stack:** Astro 7.4 static site (no client framework), plain `.astro` pages, data modules in `src/data/`.
  Self-hosted variable fonts via Fontsource (Fraunces, Source Serif 4, Public Sans, IBM Plex Mono). One small inline
  script per page; the constellation's script adds lenses to a server-rendered SVG that is readable without JavaScript.
- **Constellation:** geometry in `src/lib/geometry.mjs` (pure, tested); `Constellation.astro` renders the SVG and a detail
  panel (`aria-live`), lens buttons (`aria-pressed`), roving-tabindex keyboard navigation (Tab, arrows, Enter, Escape),
  and a `?domain=` deep link. Reduced motion respected.
- **Quality gates (`npm run check`, also CI):** `scripts/check.mjs` (WCAG contrast of colour tokens, no hard-coded
  colours), `node --test` (taxonomy integrity, bibliography completeness, geometry), `astro build` (fails on unknown
  citation ids), `scripts/check-dist.mjs` (internal links and anchors, `aria-labelledby` targets, one `h1`, title,
  description, canonical, Open Graph, `lang`, image `alt`, duplicate ids, required assets).
- **Online source check:** `npm run verify` (HTTP status and page title of every bibliography URL).
- **Hosting:** nginx container built on the VPS, Docker Swarm service on `dokploy-network` with a `/healthz` health
  check, Traefik route with HTTP→HTTPS and Let's Encrypt (`scripts/deploy.sh`).

## 7. Outstanding conceptual questions

See `/open-questions/` on the site. In short: whether contemplative practice needs its own domain; empirical test of the
ring order; transfer of transversal capabilities; sequencing across life stages; whether wisdom can be taught and
measured; long-term effects of AI use on human skill; who pays for post-labor education; what replaces the job as a
source of recognition; whose framework this is (non-Western authorship and review); name availability and trademark;
Spanish edition.
