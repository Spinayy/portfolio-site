// ============================================================
//  SITE CONFIG — edit this file to make the site your own.
//  Nothing else needs to change for basic customization.
// ============================================================
window.SITE_CONFIG = {
  brand: '',

  githubUsername: 'Spinayy', // used to pull the live contribution graph + repo stats

  // This is a STATIC site (GitHub Pages) — there's no backend to email the contact
  // form for you, so it posts directly to Formspree instead.
  // 1. Go to https://formspree.io, sign up free, create a form
  // 2. Copy the endpoint it gives you (looks like https://formspree.io/f/xxxxabcd)
  // 3. Paste it below
  formspreeEndpoint: 'https://formspree.io/f/xdeoonap',

  hero: {
    greeting: "Hello! I'm",
    name: 'Giorgos Natsiopoulos',
    tagline: 'Junior Developer • Linux Enthusiast • Problem Solver',
    description:
      "I craft elegant solutions to complex problems with clean code and innovative thinking. Welcome to my personal workspace where ideas come to life.",
    terminal: {
      user: 'spinayy@workspace',
      lines: [
        { label: 'OS', value: 'Ubuntu 22.04.4 LTS' },
        { label: 'Host', value: 'Personal Machine' },
        { label: 'Kernel', value: '6.5.0-28-generic' },
        { label: 'Uptime', value: '4 days, 18 hours' },
        { label: 'Languages', value: 'JavaScript, Python, Go, Bash' },
        { label: 'Interests', value: 'Web Dev, Linux, Networking, Security' },
        { label: 'Location', value: 'Kozani, Greece' },
      ],
    },
  },

  socials: [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/Spinayy' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com/in/giorgos-natsiopoulos-220114426' },
    { label: 'Email', icon: 'mail', url: 'mailto:natsgiorgos2@gmail.com' },
  ],

  techMarquee: [
    'JavaScript', 'React', 'Node.js', 'Python', 'HTML5', 'CSS3',
    'SASS', 'Git', 'Docker', 'AWS', 'Bootstrap', 'Vue.js', 'Angular',
  ],

  about: {
    paragraphs: [
      "I'm 18 years old and a passionate developer from Kozani, Greece.",
      'I love building things, solving problems and working with Linux systems.',
      'I enjoy backend development, system administration and building secure, reliable applications.',
      'Always learning. Always building.',
    ],
    location: 'Kozani, Greece',
    age: 18,
    email: 'natsgiorgos2@gmail.com',
  },

  skills: [
    { title: 'Programming', icon: 'code', items: 'JavaScript, Python, HTML, CSS, SQL, Go, Bash' },
    { title: 'Linux', icon: 'terminal', items: 'Ubuntu, Debian, Shell Scripting, System Management' },
    { title: 'Servers', icon: 'server', items: 'Ubuntu Servers, SSH, FTP, Nginx, Service Management' },
    { title: 'Networking', icon: 'globe', items: 'TCP/IP, DNS, Firewall, Port Forwarding, VPN' },
    { title: 'Tools', icon: 'wrench', items: 'Git, Docker, VS Code, Postman, Figma, Linux CLI' },
  ],

  // Shown if the live GitHub repos API call fails or returns nothing
  projectsFallback: [
    {
      title: 'Authentication System',
      description:
        'A secure authentication system with user registration, login, password hashing, email verification and JWT based sessions.',
      icon: 'lock',
      tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Bcrypt'],
      githubUrl: 'https://github.com/giorgosnats/auth-system',
      liveUrl: '',
      snippet: `app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ msg: 'User not found' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ msg: 'Invalid credentials' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
  res.json({ token });
});`,
    },
    {
      title: 'Network Monitor',
      description:
        'A lightweight dashboard for tracking uptime, latency and bandwidth across self-hosted services on a home lab.',
      icon: 'activity',
      tags: ['Python', 'Flask', 'SQLite', 'Chart.js'],
      githubUrl: 'https://github.com/giorgosnats/network-monitor',
      liveUrl: '',
      snippet: `def ping_host(host):
    result = subprocess.run(
        ["ping", "-c", "1", host],
        capture_output=True, text=True
    )
    return result.returncode == 0`,
    },
  ],

  education: [
    { title: '2o EPAL Kozanis', subtitle: 'High School Diploma (EPAL)', period: '2023 - 2026' },
  ],

  languages: [
    { name: 'Greek', level: 'Native' },
    { name: 'English', level: 'Proficiency' },
  ],

  contact: {
    heading: "I'm open to new opportunities and exciting projects.",
    subheading: "Let's build something amazing together!",
    email: 'natsgiorgos2@gmail.com',
    githubUrl: 'https://github.com/giorgosnats',
    linkedinUrl: 'https://linkedin.com/in/giorgos-natsiopoulos-220114426',
  },

  footer: {
    year: new Date().getFullYear(),
    name: 'Giorgos Natsiopoulos',
  },
};
