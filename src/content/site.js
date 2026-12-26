// Everything personal on the site lives in src/content/. Components only render it.
//
// Placeholders are marked with `TODO:` — an empty string ('') means
// "not known yet", and the UI hides that link or entry until it's filled in.

export const profile = {
  name: 'Chandana Srinivasa Yatisha',
  firstName: 'Chandana',
  role: 'AI Engineer',
  location: 'Phoenix, Arizona',
  // Round photo under the name. Put the image in /public and use '/me.jpg'.
  // Leave empty to hide it.
  photo: '/me.jpg',
  email: 'sychandana@gmail.com',
  github: 'https://github.com/chandanasy',
  linkedin: 'https://www.linkedin.com/in/chandana-sy',
  vsco: 'https://vsco.co/chaan-d',
  resume: '', // TODO: add résumé URL (e.g. drop resume.pdf in /public and use '/resume.pdf')

  // The floating "leave a message" form from the previous design. Off by
  // default — the redesign keeps contact to plain links. Set to true to bring
  // it back; with no messageEndpoint it falls back to a mailto: link.
  messageWidget: false,
  messageEndpoint: '',
}

// Intro paragraphs. Wrap a word in *asterisks* to italicise it.
export const intro = [
  'Hi, I’m Chandana!',
  'I’m a software engineer currently based in Phoenix. I studied electronics before moving to New York to pursue my master’s in Computer Engineering at NYU.',
  'Over the years, I’ve worked across data science, NLP, search, and AI. These days, I work on conversational AI at American Express, where I previously worked on making search a little more intelligent. I also enjoy experimenting with AI through personal projects.',
  'Outside of work, I love lifting weights, finding new ways to move my body, and listening to music. I spend a disproportionate amount of time reading and thinking about the bookstore with a coffee shop I’ll open someday.',
  'Here, you’ll find a collection of my work, side projects, books I’ve read, and things I’m curious about.',
]

// Inline links under the intro. Entries with an empty href are hidden.
export const introLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Résumé', href: profile.resume },
  { label: 'VSCO', href: profile.vsco },
  { label: 'Email', href: `mailto:${profile.email}` },
]

// Work — professional experience, newest first. Facts and numbers are from
// the 2026 résumé. A job can have one `description`, or several `initiatives`
// ({ name, text }) when it spans distinct pieces of work.
export const experience = [
  {
    company: 'American Express',
    role: 'Engineer II',
    start: 'Sep 2024',
    end: 'Present',
    initiatives: [
      {
        name: 'Conversational AI',
        text: 'Building GenAI voicebots to replace the legacy phone IVR. Architected the Charge Verification journey on Decagon’s platform and extended it to Card Replacement, then built LLM-as-a-Judge simulation tests (~100 scenarios, 91% assertion pass rate) and benchmarked guardrails on 390 adversarial prompts before rollout.',
      },
      {
        name: 'GenAI Search',
        text: 'Semantic, hybrid, and NER-based search in the Amex mobile app across ~50K daily queries, lifting click-through by 18.8%. Led its expansion to Japan, Mexico, and Canada (English and French).',
      },
    ],
  },
  {
    company: '3UM Inc.',
    role: 'AI Analyst',
    start: 'Aug 2024',
    end: 'Sep 2024',
    description:
      'Built the company’s first RAG chatbot with Google Gemini, ChromaDB, and Python, and led the evaluation of vector databases and LLMs that chose its AI stack.',
  },
  {
    company: 'NYU Cognitive Development Lab',
    role: 'Research Assistant, NLP & Data Science',
    start: 'May 2023',
    end: 'Jul 2023',
    description:
      'Scraped and analyzed large-scale Reddit data, using topic modeling and sentiment analysis to study gender in occupation.',
  },
  {
    company: 'Accenture Research and Innovation',
    role: 'Application Development Associate, Data Scientist',
    start: 'Aug 2021',
    end: 'May 2022',
    description:
      'Built churn and upsell prediction models for a global optical retailer and automated customer segmentation pipelines, driving a 4.1% increase in retention.',
  },
]

// Things I've Built. `github` adds a GitHub link; leave it empty if there's no public repo.
export const projects = [
  {
    name: 'PaperLink',
    description:
      'An AI research assistant that combines arXiv search, Neo4j citation graphs, and RAG-based question answering to streamline literature discovery and help researchers avoid research rabbit holes.',
    stack: ['Python', 'LangChain', 'OpenAI', 'Claude', 'ChromaDB', 'Neo4j', 'RAG'],
    github: '', // TODO: add repo URL if public
  },
  {
    name: 'GNN-Based Fake News Detection',
    description:
      'Evaluated GraphSAGE, GAT, and GIN on GossipCop and PolitiFact, and modified the GraphSAGE MLP architecture to improve PolitiFact test accuracy from 84.97% to 85.52%.',
    stack: ['GraphSAGE', 'BERT', 'GAT', 'GIN', 'Optuna'],
    github: 'https://github.com/chandanasy/GNNFakeNews',
  },
]

// Education.
export const education = [
  {
    school: 'New York University',
    degree: 'MS, Computer Engineering',
    start: 'Sep 2022',
    end: 'May 2024',
    description: 'David C. and Cecilia M. Chang Student Leadership Award; NYU Academic Scholarship.',
  },
  {
    school: 'Visvesvaraya Technological University',
    degree: 'BE, Electronics & Communications',
    start: 'Sep 2017',
    end: 'Sep 2021',
  },
]

// "Currently" — leave a value empty to hide that line; leave them all empty
// to hide the section.
export const currently = [
  { label: 'Reading', value: 'Fruit Fly by Josh Silver' },
  { label: 'Learning', value: '' }, // TODO
  { label: 'Building', value: '' }, // TODO
  { label: 'Favourite song', value: '' }, // TODO
]

