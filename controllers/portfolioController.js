exports.getPortfolio = (req, res) => {
  const portfolio = {
    profile: {
      name: 'Your Name',
      title: 'Full-Stack Engineer',
      tagline: 'Building responsive web experiences with Node.js, Express, and MongoDB.',
      location: 'Remote / Anywhere',
      about:
        'I deliver polished frontend interfaces and backend APIs backed by reliable databases. I focus on maintainable architecture, security, and performance.',
    },
    skills: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'Responsive Design',
    ],
    projects: [
      {
        title: 'Portfolio Website',
        description: 'A fully responsive website with dynamic content served from a backend API.',
        tags: ['Reactive UI', 'Node.js', 'Express', 'MongoDB'],
        url: '#projects',
      },
      {
        title: 'Task Manager API',
        description: 'RESTful backend for task tracking with authentication-ready architecture.',
        tags: ['API Design', 'Express', 'Mongoose'],
        url: '#projects',
      },
      {
        title: 'Marketing Landing Page',
        description: 'Mobile-first landing page built with modern CSS and accessible structure.',
        tags: ['Responsive', 'CSS Grid', 'Performance'],
        url: '#projects',
      },
    ],
  };

  res.json(portfolio);
};
