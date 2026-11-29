export interface LearningTopic {
  topic: string;
  status: 'Exploring' | 'Learning' | 'Next up';
  focus: string;
}

export const learningTopics: LearningTopic[] = [
  {
    topic: 'Linux & system internals',
    status: 'Learning',
    focus: 'Permissions, processes, memory layout, and shell tooling.',
  },
  {
    topic: 'Cybersecurity fundamentals',
    status: 'Exploring',
    focus:
      'TCP/IP, DNS, HTTP/HTTPS, web application security, and OWASP Top 10 concepts in authorized environments.',
  },
  {
    topic: 'Computer networking',
    status: 'Learning',
    focus: 'Packet flow, socket programming basics, and protocol behavior.',
  },
  {
    topic: 'Backend architecture',
    status: 'Learning',
    focus: 'API design, relational data modeling, and reliable service boundaries.',
  },
  {
    topic: 'Data structures & algorithms',
    status: 'Learning',
    focus: 'Core problem-solving patterns and complexity trade-offs in C/C++.',
  },
  {
    topic: 'Docker & containerization',
    status: 'Next up',
    focus: 'Reproducible development environments and service packaging.',
  },
  {
    topic: 'Distributed systems fundamentals',
    status: 'Next up',
    focus: 'Consistency, replication, and fault tolerance basics.',
  },
];
