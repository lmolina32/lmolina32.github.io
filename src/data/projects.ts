export interface Project {
  name: string;
  url: string;
  when: string;
  tools: string;
  summary: string;
  description: string;
}

export const projects: Project[] = [
  {
    name: 'Git clone',
    url: 'https://github.com/lmolina32/git-clone',
    when: '2025-2026',
    tools: 'C, zlib',
    summary: 'Implemented some of Git\'s core commands in C.',
    description:
      'I wanted to learn how Git worked underneath, so I decided to build it in C. This project took a lot of inspiration from Thibault Polge\'s <a href="https://wyag.thb.lt/">Write yourself a Git!</a> The clone can read and write Git repositories (objects, refs, index, and commits). Additionally, it supports the daily Git actions (init, add, status, commit, checkout).',
  },
  {
    name: 'Kagecal',
    url: 'https://github.com/lmolina32/Kagecal',
    when: 'Spring 2026',
    tools: 'Python, TCP/UDP',
    summary: 'A peer-to-peer shared calendar with no central server.',
    description:
      'This project was built with my partner <a href="https://sam.neisewander.com">Sam</a> in my Distributed Systems course. The project\'s goal was to learn more about consistency, availability, scalability, and fault tolerance in distributed systems. Kagecal is a shared calendar with no central server. Every peer keeps a full copy, and the peers elect a leader to put writes in order. If the leader disappears, the others notice and elect a new one. Each peer keeps a transaction log and checkpoints so it can recover after a crash.',
  },
  {
    name: 'HFT trading system',
    url: 'https://github.com/lmolina32/HFT-Trading-System-',
    when: 'Spring 2026',
    tools: 'Python, UDP multicast, TCP',
    summary: 'A market-making and arbitrage client for a simulated exchange.',
    description:
      'This project was built with my partners <a href="https://aynmk7.github.io/site/">Aynaz</a> and <a href="https://www.linkedin.com/in/marcotchernychev/">Marco</a> in my HFT course. The goal of this project was to learn more about HFT by doing. We built a trading client for NDFEX, the simulated exchange used in the course. It builds live order books from a multicast feed, sends orders over TCP, and checks every order against risk limits first. It runs two strategies: market making, and arbitrage between an ETF and its underlying basket.',
  },
  {
    name: 'Bitcoin prediction markets',
    url: 'https://github.com/lmolina32/HFT-Bitcoin-Project',
    when: 'Spring 2026',
    tools: 'Python, XGBoost, WebSocket',
    summary: 'Predicting short-term Bitcoin contracts from live trade data.',
    description:
      'This project was built with my partners <a href="https://aynmk7.github.io/site/">Aynaz</a> and <a href="https://www.linkedin.com/in/marcotchernychev/">Marco</a> in my HFT course. We studied how Bitcoin\'s price on Coinbase relates to Polymarket\'s short-term up/down contracts. We collected live trades from both, trained four models on five-minute windows, and backtested each one against a simulated bankroll.',
  },
  {
    name: 'B-Minor compiler',
    url: 'https://github.com/lmolina32/lmolina3-compiler',
    when: 'Fall 2025',
    tools: 'C, Flex, Bison',
    summary: 'A compiler for a small C-like language.',
    description:
      'This project was built for my Compilers and Language Design course. It compiles B-Minor, a small C-like teaching language. It goes all the way from source text to x86 assembly: scanning, parsing, name resolution, type checking, and code generation.',
  },
  {
    name: 'Sign language recognition',
    url: 'https://github.com/lmolina32/Sign-Language-Recognition',
    when: 'Spring 2026',
    tools: 'Python, PyTorch, scikit-learn',
    summary: 'Classifying hand signs with an SVM and a CNN.',
    description:
      'This project was built with my partner <a href="https://alphons.us">Alphonsus</a> in my Computer Vision course. In the project, we built two classifiers, an SVM and a small CNN, for 36 static hand signs. The CNN reached 77% on validation data, then 12% on photos we took with our own phones. Most of the write-up is about why: the training images were tightly cropped, and ours weren\'t.',
  },
];
