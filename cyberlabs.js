 import { supabase } from './supabase-client.js';

const TRACKS = {
  herops: {
    title: 'CYBERSECURITY / HEROPS',
    description: 'Build practical cybersecurity skills, from digital safety and OSINT to defensive investigation.',
    modules: [
      'Cybersecurity Fundamentals',
      'OSINT & Digital Footprints',
      'Social Engineering Awareness',
      'Networking Fundamentals',
      'Linux & Security Tools',
      'Web Security Fundamentals',
      'SQL Injection & XSS',
      'Blue Team & Incident Response'
    ]
  },
  vibecoding: {
  title: 'VIBE CODING & AI DEVELOPMENT',

  description:
    'Learn AI-assisted coding, build interactive websites, ' +
    'work with GitHub and deploy your own digital projects.',

  modules: [
    'Introduction to Vibe Coding',
    'Prompt Engineering for Builders',
    'HTML & Website Structure',
    'CSS & Responsive Design',
    'JavaScript & Interactivity',
    'AI-Assisted Development',
    'GitHub & Deployment',
    'Final Project — Ship Your Website'
   ]
  }
};

/* ==========================================
   HEROPS / CAREER ROADMAP CATALOGUE
   HCR-02
========================================== */

// These modules already exist in HerOps.
// All specialised modules remain PLANNED
// until their actual lessons or labs are built.

const CAREER_FOUNDATIONS = {
  basics: {
    title: 'Cybersecurity Fundamentals',
    skills: 'CIA triad, threats, risk, ethics and authorised testing.',
    status: 'available',
    href: './herops.html'
  },

  network: {
    title: 'Networking Fundamentals',
    skills: 'TCP/IP, DNS, ports, HTTP, HTTPS and network troubleshooting.',
    status: 'available',
    href: './herops.html'
  },

  linux: {
    title: 'Linux & Security Tools',
    skills: 'Terminal navigation, permissions, least privilege and logs.',
    status: 'available',
    href: './herops.html'
  },

  web: {
    title: 'Web Security Fundamentals',
    skills: 'HTTP, authentication, sessions, access control and safe input handling.',
    status: 'available',
    href: './herops.html'
  },

  webThreats: {
    title: 'SQL Injection & XSS',
    skills: 'Injection concepts, safe queries, output encoding and defensive review.',
    status: 'available',
    href: './herops.html'
  },

  blue: {
    title: 'Blue Team & Incident Response',
    skills: 'Alert triage, evidence preservation and incident reporting.',
    status: 'available',
    href: './herops.html'
  },

  osint: {
    title: 'OSINT & Digital Footprints',
    skills: 'Public-source research, verification and ethical information handling.',
    status: 'available',
    href: './herops.html'
  },

  social: {
    title: 'Social Engineering Awareness',
    skills: 'Phishing detection, impersonation and reporting.',
    status: 'available',
    href: './herops.html'
  },

  loginLab: {
    title: 'Login Defence Lab 01',
    skills: 'Build and test defensive login controls in a safe JavaScript lab.',
    status: 'available',
    href: './herops-practical-preview.html'
  }
};

const careerPlanned = (title, skills) => ({
  title,
  skills,
  status: 'planned'
});

const HEROPS_CAREERS = [
  
{
  id: 'ethical-hacker',
  title: 'Ethical Hacker / Penetration Tester',
  category: 'OFFENSIVE SECURITY',
  level: 'BEGINNER TO ADVANCED',

  summary:
    'Develop broad offensive security knowledge across web, ' +
    'network, identity, endpoint, cloud and emerging threats. ' +
    'Learn to assess authorised systems and recommend defences.',

  progression: [
    'Junior Ethical Hacker',
    'Penetration Tester',
    'Senior / Lead Penetration Tester'
  ],

  tools: [
    'Linux',
    'Nmap',
    'Wireshark',
    'Burp Suite',
    'OWASP ZAP',
    'sqlmap',
    'Metasploit (isolated lab)',
    'Ghidra'
  ],

  modules: [
    // PHASE 01 / EXISTING FOUNDATION
    'basics',
    'network',
    'linux',
    'osint',
    'social',
    'web',
    'webThreats',
    'blue',

    // PHASE 02 / ATTACK SURFACE
    careerPlanned(
      'Attack Surface & MITRE ATT&CK',
      'Threat modelling, attack chains, initial access, ' +
      'privilege escalation, lateral movement and impact.'
    ),

    careerPlanned(
      'Nmap & Network Enumeration',
      'Host discovery, ports, services, network mapping ' +
      'and interpreting authorised scan results.'
    ),

    // PHASE 03 / NETWORK & WIRELESS
    careerPlanned(
      'Network Attacks — MITM, ARP & DNS',
      'Man-in-the-middle concepts, traffic interception, ' +
      'ARP spoofing, DNS poisoning and defensive controls.'
    ),

    careerPlanned(
      'Wireless Security Attacks',
      'Wi-Fi authentication, rogue access points, ' +
      'evil twin attacks and wireless protection.'
    ),

    // PHASE 04 / WEB & API
    careerPlanned(
      'Web & API Attack Vectors',
      'SQLi, XSS, CSRF, SSRF, IDOR/BOLA, path traversal, ' +
      'XXE, SSTI, insecure file uploads and API abuse.'
    ),

    careerPlanned(
      'Advanced Web Exploitation Concepts',
      'Insecure deserialization, command injection, ' +
      'remote code execution, authentication bypass, ' +
      'business logic flaws and secure remediation.'
    ),

    // PHASE 05 / IDENTITY & INFRASTRUCTURE
    careerPlanned(
      'Authentication & Account Takeover',
      'Password spraying, credential stuffing, ' +
      'session theft, token abuse and MFA attacks.'
    ),

    careerPlanned(
      'Enterprise Network & Active Directory',
      'Directory security, Kerberos and NTLM concepts, ' +
      'misconfigurations, privilege escalation ' +
      'and lateral movement.'
    ),

    // PHASE 06 / ENDPOINT & MALWARE
    careerPlanned(
      'Endpoint Exploitation & Persistence',
      'Local privilege escalation, exposed services, ' +
      'execution chains, persistence indicators ' +
      'and endpoint hardening.'
    ),

    careerPlanned(
      'Malware & Ransomware Attack Chains',
      'Malware delivery, ransomware lifecycle, ' +
      'file indicators, detection and containment.'
    ),

    // PHASE 07 / SOCIAL ENGINEERING
    careerPlanned(
      'Social Engineering Attack Vectors',
      'Phishing, spear phishing, smishing, vishing, ' +
      'business email compromise, QR phishing ' +
      'and defensive awareness.'
    ),

    // PHASE 08 / CLOUD & SOFTWARE SUPPLY CHAIN
    careerPlanned(
      'Cloud & Container Security Attacks',
      'Exposed cloud storage, IAM misconfigurations, ' +
      'container risks, metadata exposure ' +
      'and least-privilege controls.'
    ),

    careerPlanned(
      'Software Supply Chain Attacks',
      'Dependency compromise, typosquatting, ' +
      'secrets exposure, CI/CD risks ' +
      'and software integrity verification.'
    ),

    // PHASE 09 / AVAILABILITY & INTEGRITY
    careerPlanned(
      'DoS & DDoS Attack Concepts',
      'Resource exhaustion, volumetric attacks, ' +
      'application-layer availability risks ' +
      'and defensive capacity planning.'
    ),

    careerPlanned(
      'Website Defacement & Integrity Attacks',
      'Unauthorised content modification, ' +
      'file integrity monitoring, access-control ' +
      'failures and restoration procedures.'
    ),

    careerPlanned(
      'Data Exfiltration & Impact',
      'Data exposure paths, unauthorised collection, ' +
      'exfiltration indicators and prevention.'
    ),

    // PHASE 10 / SPECIALISED ENVIRONMENTS
    careerPlanned(
      'IoT, OT & Physical Attack Surfaces',
      'Embedded device risks, industrial security ' +
      'boundaries, insecure interfaces ' +
      'and safe threat modelling.'
    ),

    // PHASE 11 / ADVANCED RESEARCH
    careerPlanned(
      'Zero-Day & Vulnerability Research',
      'CVE and CWE concepts, known versus unknown flaws, ' +
      'vulnerability lifecycles, isolated research, ' +
      'responsible disclosure and mitigation.'
    ),

    careerPlanned(
      'Detection & Defence Evasion Concepts',
      'How suspicious activity appears in security logs, ' +
      'common evasion patterns, detection engineering ' +
      'and defensive validation.'
    ),

    // PHASE 12 / PROFESSIONAL ASSESSMENT
    careerPlanned(
      'Penetration Testing Capstone',
      'Complete an authorised simulated security ' +
      'assessment across multiple attack surfaces.'
    ),

    careerPlanned(
      'Professional Security Reporting',
      'Document scope, evidence, severity, impact, ' +
      'remediation and retesting recommendations.'
    )
  ]
},

  {
    id: 'soc-analyst',
    title: 'SOC Analyst',
    category: 'BLUE TEAM',
    level: 'BEGINNER TO ADVANCED',
    summary: 'Monitor security events, investigate alerts and escalate potential incidents.',
    progression: [
      'SOC Analyst L1',
      'SOC Analyst L2',
      'Senior SOC Analyst / L3'
    ],
    tools: ['Wazuh', 'Splunk', 'Sysmon', 'Wireshark', 'Sigma'],
    modules: [
      'basics',
      'network',
      'linux',
      'blue',
      'loginLab',
      careerPlanned(
        'Windows & Linux Security Logs',
        'Understand authentication events, system activity and useful event fields.'
      ),
      careerPlanned(
        'SIEM Fundamentals',
        'Search and correlate fictional events using a training SIEM.'
      ),
      careerPlanned(
        'Alert Triage & Escalation',
        'Validate suspicious activity and prepare an analyst handover.'
      )
    ]
  },

  {
    id: 'digital-forensics',
    title: 'Digital Forensics Analyst',
    category: 'FORENSICS',
    level: 'FOUNDATION TO SPECIALIST',
    summary: 'Preserve and examine digital evidence to reconstruct events.',
    progression: [
      'Junior Forensics Analyst',
      'Digital Forensics Analyst',
      'Senior DFIR Specialist'
    ],
    tools: ['Autopsy', 'FTK Imager', 'Volatility', 'SHA-256'],
    modules: [
      'basics',
      'linux',
      careerPlanned(
        'Evidence Handling & Chain of Custody',
        'Document collection, preservation, integrity and authorised access.'
      ),
      careerPlanned(
        'Disk & File System Forensics',
        'Review a synthetic disk image and recover relevant artifacts.'
      ),
      careerPlanned(
        'Memory Forensics',
        'Investigate a prepared memory image using Volatility.'
      ),
      careerPlanned(
        'Forensic Investigation Report',
        'Build an evidence timeline and separate findings from assumptions.'
      )
    ]
  },

  {
    id: 'incident-responder',
    title: 'Incident Responder',
    category: 'BLUE TEAM',
    level: 'FOUNDATION TO SPECIALIST',
    summary: 'Coordinate technical response, containment and recovery during incidents.',
    progression: [
      'Junior Incident Analyst',
      'Incident Responder',
      'Senior Incident Response Lead'
    ],
    tools: ['Wireshark', 'Sysmon', 'Velociraptor', 'MITRE ATT&CK'],
    modules: [
      'basics',
      'network',
      'blue',
      careerPlanned(
        'Incident Response Lifecycle',
        'Preparation, identification, containment, eradication and recovery.'
      ),
      careerPlanned(
        'Host & Network Investigation',
        'Analyse fictional system and network evidence.'
      ),
      careerPlanned(
        'Containment & Recovery Exercise',
        'Choose safe response actions in a simulated incident.'
      ),
      careerPlanned(
        'Incident Postmortem',
        'Write a timeline, impact summary and corrective action plan.'
      )
    ]
  },

  {
    id: 'threat-hunter',
    title: 'Threat Hunter',
    category: 'DETECTION & RESPONSE',
    level: 'INTERMEDIATE TO ADVANCED',
    summary: 'Proactively investigate suspicious behaviour using evidence-based hypotheses.',
    progression: [
      'SOC / Detection Analyst',
      'Threat Hunter',
      'Senior Threat Hunting Lead'
    ],
    tools: ['MITRE ATT&CK', 'Sigma', 'KQL', 'Sysmon', 'Splunk'],
    modules: [
      'network',
      'linux',
      'blue',
      careerPlanned(
        'Threat Hunting Methodology',
        'Define hypotheses, scope and expected evidence.'
      ),
      careerPlanned(
        'ATT&CK Technique Mapping',
        'Connect fictional activity to documented adversary techniques.'
      ),
      careerPlanned(
        'Hunting Queries & Detection Rules',
        'Write and test defensive searches against prepared logs.'
      ),
      careerPlanned(
        'Threat Hunt Report',
        'Document results, false positives and detection opportunities.'
      )
    ]
  },

  {
    id: 'threat-intelligence',
    title: 'Threat Intelligence Analyst',
    category: 'CYBER INTELLIGENCE',
    level: 'BEGINNER TO ADVANCED',
    summary: 'Turn verified threat information into useful security intelligence.',
    progression: [
      'Junior CTI Analyst',
      'Threat Intelligence Analyst',
      'Senior Intelligence Analyst'
    ],
    tools: ['MISP', 'VirusTotal', 'MITRE ATT&CK', 'Maltego'],
    modules: [
      'basics',
      'osint',
      careerPlanned(
        'Cyber Threat Intelligence Lifecycle',
        'Plan collection, evaluate sources, analyse and communicate findings.'
      ),
      careerPlanned(
        'Indicators & Adversary Behaviour',
        'Understand IOCs, tactics, techniques and procedures.'
      ),
      careerPlanned(
        'Intelligence Analysis',
        'Assess reliability, confidence, relevance and uncertainty.'
      ),
      careerPlanned(
        'Threat Intelligence Briefing',
        'Produce a concise intelligence report with defensive recommendations.'
      )
    ]
  },

  {
    id: 'malware-analyst',
    title: 'Malware Analyst',
    category: 'MALWARE RESEARCH',
    level: 'INTERMEDIATE TO ADVANCED',
    summary: 'Examine suspicious software in controlled environments to understand its behaviour.',
    progression: [
      'Junior Malware Analyst',
      'Malware Analyst',
      'Senior Malware Researcher'
    ],
    tools: ['Ghidra', 'YARA', 'PEStudio', 'Wireshark'],
    modules: [
      'basics',
      'linux',
      careerPlanned(
        'Files, Processes & Executables',
        'Understand executable formats, processes and system behaviour.'
      ),
      careerPlanned(
        'Safe Static Analysis',
        'Inspect harmless training samples, hashes and file properties.'
      ),
      careerPlanned(
        'YARA & Detection Concepts',
        'Create detection rules using benign training artifacts.'
      ),
      careerPlanned(
        'Malware Investigation Report',
        'Summarise indicators, behaviour and defensive recommendations.'
      )
    ]
  },

  {
    id: 'appsec-engineer',
    title: 'Application Security Engineer',
    category: 'APPLICATION SECURITY',
    level: 'BEGINNER TO ADVANCED',
    summary: 'Build security into applications through testing, review and engineering.',
    progression: [
      'Junior AppSec Analyst',
      'Application Security Engineer',
      'Senior / Lead AppSec Engineer'
    ],
    tools: ['Burp Suite', 'OWASP ZAP', 'Semgrep', 'Postman'],
    modules: [
      'basics',
      'web',
      'webThreats',
      'loginLab',
      careerPlanned(
        'API Security Testing',
        'Review endpoints, authentication and object-level authorisation.'
      ),
      careerPlanned(
        'Secure Code Review',
        'Identify unsafe data handling and design secure fixes.'
      ),
      careerPlanned(
        'Application Threat Modelling',
        'Map trust boundaries, attack surfaces and mitigations.'
      )
    ]
  },

  {
    id: 'cloud-security',
    title: 'Cloud Security Engineer',
    category: 'CLOUD SECURITY',
    level: 'FOUNDATION TO ADVANCED',
    summary: 'Protect cloud identities, services, configurations and workloads.',
    progression: [
      'Junior Cloud Security Analyst',
      'Cloud Security Engineer',
      'Senior Cloud Security Architect'
    ],
    tools: ['AWS IAM', 'CloudTrail', 'Azure', 'Prowler'],
    modules: [
      'basics',
      'network',
      'linux',
      careerPlanned(
        'Cloud Fundamentals & Shared Responsibility',
        'Understand cloud architecture, resources and security ownership.'
      ),
      careerPlanned(
        'Identity & Access Management',
        'Implement least privilege, MFA and service identity controls.'
      ),
      careerPlanned(
        'Cloud Logging & Configuration Review',
        'Inspect synthetic cloud events and common configuration mistakes.'
      ),
      careerPlanned(
        'Cloud Security Assessment',
        'Write a secure architecture and remediation plan.'
      )
    ]
  },

  {
    id: 'security-engineer',
    title: 'Security Engineer',
    category: 'SECURITY ENGINEERING',
    level: 'FOUNDATION TO ADVANCED',
    summary: 'Design, deploy and maintain protective security controls.',
    progression: [
      'Junior Security Engineer',
      'Security Engineer',
      'Senior Security Engineer'
    ],
    tools: ['Linux', 'Wireshark', 'Firewalls', 'Wazuh', 'OpenSCAP'],
    modules: [
      'basics',
      'network',
      'linux',
      'blue',
      careerPlanned(
        'System & Network Hardening',
        'Apply secure configurations and least-privilege controls.'
      ),
      careerPlanned(
        'Endpoint & Network Defence',
        'Configure and validate defensive monitoring in a lab.'
      ),
      careerPlanned(
        'Security Architecture Review',
        'Recommend controls for a fictional organisation.'
      )
    ]
  },

  {
    id: 'devsecops',
    title: 'DevSecOps Engineer',
    category: 'SECURE DEVELOPMENT',
    level: 'FOUNDATION TO ADVANCED',
    summary: 'Integrate security checks into software development and delivery.',
    progression: [
      'Junior DevSecOps Engineer',
      'DevSecOps Engineer',
      'Senior Platform Security Engineer'
    ],
    tools: ['GitHub Actions', 'Semgrep', 'Trivy', 'Gitleaks', 'Docker'],
    modules: [
      'basics',
      'linux',
      'web',
      careerPlanned(
        'Git & CI/CD Fundamentals',
        'Understand repositories, pipelines and deployment workflows.'
      ),
      careerPlanned(
        'SAST, Dependency & Secret Scanning',
        'Detect vulnerable dependencies, risky code patterns and exposed secrets.'
      ),
      careerPlanned(
        'Container Security',
        'Build, scan and harden a training container image.'
      ),
      careerPlanned(
        'Secure Delivery Pipeline',
        'Design a CI pipeline with appropriate security gates.'
      )
    ]
  },

  {
    id: 'grc-analyst',
    title: 'GRC / Cyber Risk Analyst',
    category: 'GOVERNANCE & RISK',
    level: 'BEGINNER TO ADVANCED',
    summary: 'Help organisations manage cybersecurity risk, policies and compliance.',
    progression: [
      'Junior GRC Analyst',
      'Cyber Risk / GRC Analyst',
      'Senior GRC / Risk Manager'
    ],
    tools: ['NIST CSF', 'ISO 27001', 'Risk Register', 'Control Matrix'],
    modules: [
      'basics',
      'social',
      careerPlanned(
        'Risk Assessment Fundamentals',
        'Identify assets, threats, likelihood, impact and treatment options.'
      ),
      careerPlanned(
        'Security Frameworks & Controls',
        'Understand NIST CSF, ISO 27001 and control selection.'
      ),
      careerPlanned(
        'Policies, Compliance & Evidence',
        'Review fictional policies and organise audit evidence.'
      ),
      careerPlanned(
        'Cyber Risk Assessment Report',
        'Prepare a risk register and prioritised treatment recommendations.'
      )
    ]
  }
];


/* ==========================================
   KD HEROPS / SHARED ATTACK VECTOR LIBRARY
   HCR-07A

   Central topic catalogue for all 12 careers.
   This is curriculum metadata, NOT lab access
   or verified learning progress.
========================================== */

const HEROPS_ATTACK_LIBRARY = {

  reconnaissance: {
    title: 'Reconnaissance & Enumeration',
    type: 'ATTACK LIFECYCLE STAGE',
    topics: [
      'OSINT', 'Nmap', 'DNS enumeration',
      'Service discovery', 'Attack surface mapping'
    ],
    objective: 'Identify and document authorised attack surfaces.'
  },

  web_api: {
    title: 'Web Application & API Attacks',
    type: 'ATTACK FAMILY',
    topics: [
      'SQL Injection', 'XSS', 'CSRF',
      'SSRF', 'IDOR / BOLA', 'XXE',
      'SSTI', 'Path traversal',
      'Command injection', 'Insecure deserialization',
      'Authentication bypass', 'API abuse'
    ],
    objective: 'Understand web vulnerabilities and secure remediation.'
  },

  network: {
    title: 'Network Interception & Protocol Attacks',
    type: 'ATTACK FAMILY',
    topics: [
      'MITM', 'ARP spoofing', 'DNS poisoning',
      'Session interception', 'Protocol downgrade',
      'Network segmentation failures'
    ],
    objective: 'Recognise network threats and validate protective controls.'
  },

  wireless: {
    title: 'Wireless Security Attacks',
    type: 'ATTACK SURFACE',
    topics: [
      'Evil twin', 'Rogue access point',
      'Wi-Fi authentication weaknesses',
      'Wireless impersonation'
    ],
    objective: 'Assess wireless risks and recommend secure configurations.'
  },

  identity: {
    title: 'Identity & Authentication Attacks',
    type: 'ATTACK FAMILY',
    topics: [
      'Credential stuffing', 'Password spraying',
      'Account takeover', 'Session hijacking',
      'Token abuse', 'MFA fatigue',
      'Authentication misconfiguration'
    ],
    objective: 'Protect identities, sessions and authentication flows.'
  },

  enterprise: {
    title: 'Enterprise Infrastructure Attacks',
    type: 'ATTACK SURFACE',
    topics: [
      'Active Directory', 'Kerberos weaknesses',
      'NTLM risks', 'Privilege escalation',
      'Lateral movement', 'Excessive permissions'
    ],
    objective: 'Identify enterprise identity and access-control weaknesses.'
  },

  endpoint: {
    title: 'Endpoint & Operating System Attacks',
    type: 'ATTACK SURFACE',
    topics: [
      'Local privilege escalation',
      'Insecure services', 'Persistence',
      'Execution chains', 'Endpoint misconfiguration'
    ],
    objective: 'Understand endpoint compromise indicators and hardening.'
  },

  malware: {
    title: 'Malware & Ransomware',
    type: 'THREAT FAMILY',
    topics: [
      'Trojans', 'Ransomware', 'Spyware',
      'Worms', 'Malicious macros',
      'Command-and-control indicators'
    ],
    objective: 'Analyse safe training artifacts and detection opportunities.'
  },

  social: {
    title: 'Social Engineering Attacks',
    type: 'ATTACK FAMILY',
    topics: [
      'Phishing', 'Spear phishing', 'Smishing',
      'Vishing', 'Business email compromise',
      'QR phishing', 'Impersonation'
    ],
    objective: 'Recognise manipulation and improve reporting procedures.'
  },

  cloud: {
    title: 'Cloud & Container Attacks',
    type: 'ATTACK SURFACE',
    topics: [
      'Cloud IAM abuse', 'Public storage exposure',
      'Insecure cloud APIs', 'Container misconfiguration',
      'Exposed secrets', 'Cloud logging gaps'
    ],
    objective: 'Detect cloud misconfigurations and apply least privilege.'
  },

  supply_chain: {
    title: 'Software Supply Chain Attacks',
    type: 'ATTACK FAMILY',
    topics: [
      'Dependency compromise', 'Typosquatting',
      'Malicious packages', 'CI/CD compromise',
      'Build integrity', 'Secrets leakage'
    ],
    objective: 'Protect dependencies, build pipelines and software integrity.'
  },

  availability: {
    title: 'Denial of Service & Availability Attacks',
    type: 'ATTACK / IMPACT CATEGORY',
    topics: [
      'DoS', 'DDoS', 'Resource exhaustion',
      'Application-layer flooding',
      'Availability monitoring'
    ],
    objective: 'Understand availability threats and defensive resilience.'
  },

  integrity: {
    title: 'Website Defacement & Data Integrity',
    type: 'ATTACK OUTCOME',
    topics: [
      'Website defacement',
      'Unauthorised content changes',
      'File integrity violations',
      'Recovery and restoration'
    ],
    objective: 'Detect unauthorised changes and protect system integrity.'
  },

  exfiltration: {
    title: 'Data Exfiltration & Information Exposure',
    type: 'ATTACK OUTCOME',
    topics: [
      'Sensitive data exposure',
      'Unauthorised data transfer',
      'Exfiltration indicators',
      'Data loss prevention'
    ],
    objective: 'Recognise data exposure risks and containment priorities.'
  },

  iot_ot: {
    title: 'IoT & Operational Technology Security',
    type: 'ATTACK SURFACE',
    topics: [
      'Embedded device weaknesses',
      'Insecure device interfaces',
      'Industrial network segmentation',
      'OT safety boundaries'
    ],
    objective: 'Understand connected-device risks through safe simulations.'
  },

  mobile: {
    title: 'Mobile Application Security',
    type: 'ATTACK SURFACE',
    topics: [
      'Insecure mobile storage',
      'Mobile API weaknesses',
      'Insecure transport',
      'Excessive permissions',
      'Mobile authentication'
    ],
    objective: 'Evaluate mobile security controls and application risks.'
  },

  cryptography: {
    title: 'Cryptographic & Transport Weaknesses',
    type: 'VULNERABILITY FAMILY',
    topics: [
      'Weak encryption configuration',
      'TLS misconfiguration',
      'Certificate validation',
      'Poor key management',
      'Insecure randomness'
    ],
    objective: 'Recognise weak cryptographic implementation and configuration.'
  },

  zero_day: {
    title: 'Zero-Day & Vulnerability Research',
    type: 'RESEARCH TOPIC',
    topics: [
      'CVE', 'CWE', 'Vulnerability discovery',
      'Unknown vulnerabilities',
      'Patch gaps', 'Responsible disclosure'
    ],
    objective: 'Understand vulnerability lifecycles and safe research practices.'
  },

  ai_security: {
    title: 'AI & LLM Security',
    type: 'EMERGING ATTACK SURFACE',
    topics: [
      'Prompt injection',
      'Sensitive information disclosure',
      'Insecure tool permissions',
      'AI supply chain risks',
      'Unsafe agent actions'
    ],
    objective: 'Assess AI application trust boundaries and protective controls.'
  },

  insider: {
    title: 'Insider Threats & Misuse',
    type: 'THREAT SOURCE',
    topics: [
      'Privilege misuse',
      'Excessive internal access',
      'Unauthorised data handling',
      'Insider risk indicators'
    ],
    objective: 'Understand insider risk, monitoring and access governance.'
  }
};

/* ==========================================
   ATTACK TOPICS BY CAREER SPECIALISATION

   These selections are learning priorities,
   not claims that each module is released.
========================================== */

const HEROPS_ROLE_VECTOR_IDS = {

  'ethical-hacker': [
    'reconnaissance', 'web_api', 'network',
    'wireless', 'identity', 'enterprise',
    'endpoint', 'malware', 'social',
    'cloud', 'supply_chain', 'availability',
    'integrity', 'exfiltration', 'iot_ot',
    'mobile', 'cryptography', 'zero_day',
    'ai_security', 'insider'
  ],

  'soc-analyst': [
    'network', 'identity', 'enterprise',
    'endpoint', 'malware', 'social',
    'cloud', 'availability', 'exfiltration',
    'integrity', 'insider'
  ],

  'digital-forensics': [
    'endpoint', 'malware', 'exfiltration',
    'integrity', 'cloud', 'mobile', 'insider'
  ],

  'incident-responder': [
    'network', 'identity', 'enterprise',
    'endpoint', 'malware', 'social',
    'cloud', 'availability', 'exfiltration'
  ],

  'threat-hunter': [
    'reconnaissance', 'network', 'identity',
    'enterprise', 'endpoint', 'malware',
    'exfiltration', 'cloud', 'insider'
  ],

  'threat-intelligence': [
    'reconnaissance', 'social', 'malware',
    'supply_chain', 'zero_day',
    'cloud', 'ai_security'
  ],

  'malware-analyst': [
    'malware', 'endpoint', 'enterprise',
    'exfiltration', 'zero_day'
  ],

  'appsec-engineer': [
    'web_api', 'identity', 'mobile',
    'cryptography', 'supply_chain',
    'ai_security', 'zero_day'
  ],

  'cloud-security': [
    'cloud', 'identity', 'network',
    'supply_chain', 'cryptography',
    'exfiltration'
  ],

  'security-engineer': [
    'network', 'wireless', 'identity',
    'enterprise', 'endpoint', 'malware',
    'cloud', 'availability', 'insider'
  ],

  'devsecops': [
    'web_api', 'supply_chain', 'cloud',
    'identity', 'cryptography',
    'ai_security', 'zero_day'
  ],

  'grc-analyst': [
    'identity', 'social', 'cloud',
    'supply_chain', 'availability',
    'integrity', 'exfiltration',
    'insider', 'ai_security'
  ]
};

// Shared lookup for the Career Explorer UI.

function getAttackTopicsForCareer(careerId) {
  const ids = HEROPS_ROLE_VECTOR_IDS[careerId] || [];

  return ids
    .filter(id =>
      Object.hasOwn(HEROPS_ATTACK_LIBRARY, id)
    )
    .map(id => ({
      id,
      ...HEROPS_ATTACK_LIBRARY[id]
    }));
}


const $ = id => document.getElementById(id);
const onboarding = $('lab-onboarding');
const dashboard = $('lab-dashboard');
const form = $('lab-interest-form');
const save = $('lab-save');
const status = $('lab-save-status');
let member = null;
let selected = [];

function chosen() {
  return [...form.querySelectorAll('input[name="interest"]:checked')].map(input => input.value);
}
function syncForm() {
  save.disabled = chosen().length === 0 || !member;
}
function showOnboarding() {
  onboarding.hidden = false;
  dashboard.hidden = true;
  form.querySelectorAll('input[name="interest"]').forEach(input => {
    input.checked = selected.includes(input.value);
  });
  syncForm();
}
function renderDashboard() {
  onboarding.hidden = true;
  dashboard.hidden = false;
  $('lab-track-count').textContent = String(selected.length);
  $('lab-module-count').textContent = String(selected.reduce((sum, key) => sum + TRACKS[key].modules.length, 0));
  const target = $('lab-paths');
  target.replaceChildren();
  for (const key of selected) {
    const track = TRACKS[key];
    const article = document.createElement('article');
    article.className = 'lab-path';
    const heading = document.createElement('header');
    const details = document.createElement('div');
    const kicker = document.createElement('div');
    kicker.className = 'lab-kicker';
    kicker.textContent = 'SELECTED LEARNING PATH';
    const title = document.createElement('h3');
    title.textContent = track.title;
    const desc = document.createElement('p');
    desc.textContent = track.description;
    details.append(kicker, title, desc);
    const tag = document.createElement('span');
    tag.className = 'lab-tag';
    tag.textContent = `${track.modules.length} MODULES`;
    heading.append(details, tag);
    const modules = document.createElement('div');
    modules.className = 'lab-module-list';
    track.modules.forEach((name, index) => {
      const row = document.createElement('div');
      row.className = 'lab-module';
      const number = document.createElement('span');
      number.className = 'lab-module-number';
      number.textContent = String(index + 1).padStart(2, '0');
      const label = document.createElement('span');
      label.className = 'lab-module-title';
      label.textContent = name;
      const state = document.createElement('span');
      state.className = 'lab-module-status';
      state.textContent = 'AVAILABLE';
      row.append(number, label, state);
      modules.append(row);
    });
    article.append(heading, modules);
    const launch = document.createElement('a');

launch.href =
  key === 'herops'
    ? './herops.html'
    : './vibecoding.html';

launch.className = 'lab-button';

launch.style.cssText =
  'display:inline-block;' +
  'margin-top:20px;' +
  'text-decoration:none';

launch.textContent =
  key === 'herops'
    ? 'CONTINUE HEROPS COURSE →'
    : 'START VIBE CODING COURSE →';

article.append(launch);
    target.append(article);
  }
}

form.addEventListener('change', syncForm);
$('lab-edit').addEventListener('click', showOnboarding);
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!member || chosen().length === 0) return;
  save.disabled = true;
  status.textContent = 'Saving preferences…';
  const next = chosen();
  // Phase 1: persist in Supabase Auth user metadata. Never use this for authorization or XP.
  const { error } = await supabase.auth.updateUser({ data: { herstacks_learning_interests: next } });
  if (error) {
    status.textContent = `Unable to save: ${error.message}`;
    syncForm();
    return;
  }
  selected = next;
  status.textContent = '';
  renderDashboard();
});

async function initialize() {
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      $('lab-auth').innerHTML = 'MEMBER SIGN-IN REQUIRED // <a href="./account.html">Sign in to select your learning track →</a>';
      return;
    }
    member = data.user;
    selected = Array.isArray(member.user_metadata?.herstacks_learning_interests)
      ? [...new Set(member.user_metadata.herstacks_learning_interests.filter(key => Object.hasOwn(TRACKS, key)))]
      : [];
    $('lab-auth').textContent = `SIGNED IN // ${member.email || 'HERSTACKS MEMBER'}`;
    if (selected.length) renderDashboard();
    else showOnboarding();
  } catch (error) {
    $('lab-auth').textContent = `Could not load your member session: ${error.message}`;
  }
}
initialize();

/* ==========================================
   HEROPS / INTERACTIVE CAREER EXPLORER
   HCR-03
========================================== */

const careerSection = $('herops-career');
const careerSearch = $('herops-career-filter');
const careerRoles = $('herops-career-roles');
const careerRoadmap = $('herops-career-roadmap');
const careerModules = $('herops-career-modules');
const careerSave = $('herops-career-save');
const careerFeedback = $('herops-career-feedback');
const careerStatus = $('herops-career-status');

let careerUser = null;
let selectedCareerId = null;
let savedCareerId = null;

// Career preferences are separate from:
// - member learning interests
// - verified lesson progress
// - XP and certificates
// - staff/admin permissions

const CAREER_METADATA_KEY =
  'herstacks_herops_career_goal';

function careerElement(tag, text, className = '') {
  const node = document.createElement(tag);

  node.textContent = text;
  node.className = className;

  return node;
}

function getCareer(id) {
  return HEROPS_CAREERS.find(
    role => role.id === id
  ) || null;
}

// ==========================================
// RENDER SEARCHABLE CAREER CARDS
// ==========================================

const CAREER_ROLE_ICONS = {
  'ethical-hacker': 'bi-terminal',
  'soc-analyst': 'bi-shield-check',
  'digital-forensics': 'bi-search',
  'incident-responder': 'bi-exclamation-triangle',
  'threat-hunter': 'bi-bullseye',
  'threat-intelligence': 'bi-globe2',
  'malware-analyst': 'bi-bug',
  'appsec-engineer': 'bi-code-slash',
  'cloud-security': 'bi-cloud',
  'security-engineer': 'bi-shield-lock',
  'devsecops': 'bi-git',
  'grc-analyst': 'bi-clipboard-check'
};


function renderCareerCards() {
  const query = careerSearch.value
    .trim()
    .toLowerCase();

  careerRoles.replaceChildren();

  const matches = HEROPS_CAREERS.filter(role => {
    const searchable = [
      role.title,
      role.category,
      role.summary,
      role.level,
      ...role.tools,
      ...role.progression
    ].join(' ').toLowerCase();

    return searchable.includes(query);
  });

  if (!matches.length) {
    careerRoles.append(
      careerElement(
        'p',
        'No matching cybersecurity careers found.',
        'lab-muted'
      )
    );
    return;
  }

  for (const role of matches) {
    const card = careerElement(
      'article',
      '',
      'lab-path herops-career-card'
    );

    const category = careerElement(
      'div',
      role.category,
      'lab-kicker'
    );

    
const icon = document.createElement('i');

icon.className =
  'bi ' +
  (CAREER_ROLE_ICONS[role.id] || 'bi-shield');

icon.setAttribute('aria-hidden', 'true');

const cardHeader = document.createElement('div');
cardHeader.className = 'herops-career-card-top';

cardHeader.append(category, icon);


    const title = careerElement(
      'h3',
      role.title
    );

    const summary = careerElement(
      'p',
      role.summary
    );

    const level = careerElement(
      'p',
      'LEVEL / ' + role.level,
      'lab-muted'
    );

    const button = careerElement(
      'button',
      'EXPLORE ROADMAP →',
      'lab-button lab-button-outline'
    );

    button.type = 'button';

    button.setAttribute(
      'aria-pressed',
      String(selectedCareerId === role.id)
    );

    if (selectedCareerId === role.id) {
      card.classList.add('is-selected');
    }

    button.addEventListener('click', () => {
      selectCareer(role.id);
    });

    
card.append(
  cardHeader,
  title,
  summary,
  level,
  button
);


    careerRoles.append(card);
  }
}


/* ==========================================
   HCR-05 / VERIFIED HEROPS PROGRESS
========================================== */

const HEROPS_CAREER_MODULE_INDEX = {
  basics: 1,
  osint: 2,
  social: 3,
  network: 4,
  linux: 5,
  web: 6,
  webThreats: 7,
  blue: 8
};

let verifiedCareerLessons = null;
let careerProgressFailed = false;

function completedLessonsForModule(key) {
  if (!(verifiedCareerLessons instanceof Set)) {
    return null;
  }

  const index = HEROPS_CAREER_MODULE_INDEX[key];

  if (!index) return null;

  const moduleId =
    String(index).padStart(2, '0');

  let completed = 0;

  for (let lesson = 1; lesson <= 3; lesson++) {
    const lessonId =
      `m${moduleId}-l0${lesson}`;

    if (verifiedCareerLessons.has(lessonId)) {
      completed++;
    }
  }

  return completed;
}

function getCareerLearningStatus(entry) {
  if (typeof entry !== 'string') {
    return {
      label: 'PLANNED',
      icon: 'bi-clock'
    };
  }

  if (entry === 'loginLab') {
    return {
      label: 'AVAILABLE / PRACTICE',
      icon: 'bi-play-circle'
    };
  }

  if (!Object.hasOwn(
    HEROPS_CAREER_MODULE_INDEX,
    entry
  )) {
    return {
      label: 'AVAILABLE',
      icon: 'bi-book'
    };
  }

  if (!careerUser) {
    return {
      label: 'SIGN IN TO TRACK',
      icon: 'bi-person'
    };
  }

  const count = completedLessonsForModule(entry);

  if (count === null) {
    return {
      label: careerProgressFailed
        ? 'PROGRESS UNAVAILABLE'
        : 'CHECKING PROGRESS',
      icon: 'bi-hourglass'
    };
  }

  if (count === 3) {
    return {
      label: 'COMPLETED 3/3',
      icon: 'bi-check-circle-fill'
    };
  }

  if (count > 0) {
    return {
      label: `IN PROGRESS ${count}/3`,
      icon: 'bi-circle-half'
    };
  }

  return {
    label: 'NOT STARTED 0/3',
    icon: 'bi-circle'
  };
}

function renderCareerProgressSummary(role) {
  const foundationKeys = role.modules.filter(
    entry =>
      typeof entry === 'string' &&
      Object.hasOwn(
        HEROPS_CAREER_MODULE_INDEX,
        entry
      )
  );

  const total = foundationKeys.length * 3;

  const summary = document.createElement('div');
  summary.className = 'herops-progress-summary';

  if (!careerUser) {
    summary.textContent =
      'SIGN IN TO TRACK VERIFIED LESSON PROGRESS';

  } else if (!(verifiedCareerLessons instanceof Set)) {
    summary.textContent = careerProgressFailed
      ? 'LESSON PROGRESS UNAVAILABLE'
      : 'CHECKING VERIFIED LESSON PROGRESS...';

  } else {
    const completed = foundationKeys.reduce(
      (sum, key) =>
        sum + completedLessonsForModule(key),
      0
    );

    const percent = total
      ? Math.round((completed / total) * 100)
      : 0;

    const heading = careerElement(
      'strong',
      `${completed}/${total} LESSONS COMPLETE / ${percent}%`
    );

    const meter = document.createElement('progress');
    meter.max = Math.max(1, total);
    meter.value = completed;

    meter.setAttribute(
      'aria-label',
      `${role.title} foundation lesson progress`
    );

    const note = careerElement(
      'span',
      'Verified HerOps Fundamentals only. ' +
      'Planned modules and free lab preview ' +
      'are excluded.',
      'lab-muted'
    );

    summary.append(heading, meter, note);
  }

  careerModules.prepend(summary);
}

async function loadCareerLessonProgress() {
  if (!careerUser) return;

  try {
    const { data, error } = await supabase
      .from('herops_lesson_progress')
      .select('lesson_id')
      .eq('user_id', careerUser.id);

    if (error) throw error;

    verifiedCareerLessons = new Set(
      (data || [])
        .map(row => row.lesson_id)
        .filter(id =>
          typeof id === 'string' &&
          /^m0[1-8]-l0[1-3]$/.test(id)
        )
    );

    careerProgressFailed = false;

  } catch (error) {
    console.error(
      'HerOps career progress:',
      error
    );

    verifiedCareerLessons = null;
    careerProgressFailed = true;
  }

  if (selectedCareerId) {
    selectCareer(selectedCareerId, false);
  }
}


// ==========================================
// SELECT ROLE / BUILD PERSONALISED ROADMAP
// ==========================================

/* ==========================================
   HCR-07B / ATTACK VECTOR EXPLORER
========================================== */

const HEROPS_VECTOR_ICONS = {
  reconnaissance: 'bi-binoculars',
  web_api: 'bi-code-slash',
  network: 'bi-diagram-3',
  wireless: 'bi-wifi',
  identity: 'bi-key',
  enterprise: 'bi-hdd-network',
  endpoint: 'bi-pc-display',
  malware: 'bi-bug',
  social: 'bi-envelope-exclamation',
  cloud: 'bi-cloud',
  supply_chain: 'bi-git',
  availability: 'bi-speedometer2',
  integrity: 'bi-file-earmark-code',
  exfiltration: 'bi-database',
  iot_ot: 'bi-cpu',
  mobile: 'bi-phone',
  cryptography: 'bi-shield-lock',
  zero_day: 'bi-shield-exclamation',
  ai_security: 'bi-robot',
  insider: 'bi-person-exclamation'
};

function vectorIcon(name) {
  const icon = document.createElement('i');
  icon.className = 'bi ' + name;
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function renderAttackVectorExplorer(role) {
  const previous = document.getElementById(
    'herops-attack-explorer'
  );

  const sameRole =
    previous?.dataset.roleId === role.id;

  const wasOpen = sameRole && previous.open;

  const oldQuery = sameRole
    ? previous.querySelector('input')?.value || ''
    : '';

  const oldType = sameRole
    ? previous.querySelector('select')?.value || 'all'
    : 'all';

  previous?.remove();

  const topics = getAttackTopicsForCareer(role.id);
  if (!topics.length) return;

  const panel = document.createElement('details');
  panel.id = 'herops-attack-explorer';
  panel.className = 'herops-vector-explorer';
  panel.dataset.roleId = role.id;

  const summary = document.createElement('summary');
  summary.className = 'herops-vector-summary';

  const summaryTitle = careerElement(
    'strong',
    'ATTACK VECTOR LIBRARY'
  );

  const summaryCount = careerElement(
    'span',
    `${topics.length} TOPIC GROUPS`,
    'herops-vector-total'
  );

  const chevron = vectorIcon('bi-chevron-down');
  chevron.classList.add('herops-vector-chevron');

  const heading = document.createElement('span');
  heading.className = 'herops-vector-heading';

  heading.append(
    vectorIcon('bi-shield-exclamation'),
    summaryTitle
  );

  summary.append(heading, summaryCount, chevron);

  const content = document.createElement('div');
  content.className = 'herops-vector-content';

  const intro = careerElement(
    'p',
    'Security topics relevant to ' + role.title +
    '. Search attack methods or filter by category. ' +
    'These are curriculum references, not verified ' +
    'lab completions.',
    'herops-vector-intro'
  );

  const controls = document.createElement('div');
  controls.className = 'herops-vector-controls';

  const searchBox = document.createElement('div');
  searchBox.className = 'herops-vector-control';

  const searchLabel = careerElement(
    'label',
    'SEARCH ATTACK METHODS'
  );
  searchLabel.htmlFor = 'herops-vector-search';

  const search = document.createElement('input');
  search.id = 'herops-vector-search';
  search.type = 'search';
  search.placeholder = 'MITM, XSS, Zero-Day, Defacement...';
  search.value = oldQuery;

  searchBox.append(searchLabel, search);

  const typeBox = document.createElement('div');
  typeBox.className = 'herops-vector-control';

  const typeLabel = careerElement(
    'label',
    'TOPIC CATEGORY'
  );
  typeLabel.htmlFor = 'herops-vector-type';

  const typeSelect = document.createElement('select');
  typeSelect.id = 'herops-vector-type';

  const allOption = document.createElement('option');
  allOption.value = 'all';
  allOption.textContent = 'ALL CATEGORIES';
  typeSelect.append(allOption);

  const types = [...new Set(
    topics.map(topic => topic.type)
  )].sort();

  for (const type of types) {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = type;
    typeSelect.append(option);
  }

  typeSelect.value = types.includes(oldType)
    ? oldType
    : 'all';

  typeBox.append(typeLabel, typeSelect);
  controls.append(searchBox, typeBox);

  const count = careerElement(
    'p',
    '',
    'herops-vector-result-count'
  );
  count.setAttribute('role', 'status');

  const grid = document.createElement('div');
  grid.className = 'herops-vector-grid';

  function updateResults() {
    const query = search.value.trim().toLowerCase();
    const type = typeSelect.value;

    const filtered = topics.filter(topic => {
      const matchesType =
        type === 'all' || topic.type === type;

      const searchable = [
        topic.title,
        topic.type,
        topic.objective,
        ...topic.topics
      ].join(' ').toLowerCase();

      return matchesType && searchable.includes(query);
    });

    count.textContent =
      `SHOWING ${filtered.length} / ${topics.length} TOPIC GROUPS`;

    grid.replaceChildren();

    if (!filtered.length) {
      grid.append(
        careerElement(
          'p',
          'No matching topics. Try another keyword or category.',
          'lab-muted'
        )
      );
      return;
    }

    for (const topic of filtered) {
      const card = document.createElement('article');
      card.className = 'herops-vector-card';

      const top = document.createElement('div');
      top.className = 'herops-vector-card-top';

      const category = careerElement(
        'span',
        topic.type,
        'herops-vector-category'
      );

      top.append(
        category,
        vectorIcon(
          HEROPS_VECTOR_ICONS[topic.id] || 'bi-shield'
        )
      );

      const title = careerElement(
        'h4',
        topic.title
      );

      const objective = careerElement(
        'p',
        topic.objective
      );

      const tags = document.createElement('div');
      tags.className = 'herops-vector-tags';

      for (const name of topic.topics) {
        tags.append(
          careerElement(
            'span',
            name,
            'herops-vector-tag'
          )
        );
      }

      const note = careerElement(
        'small',
        'CURRICULUM REFERENCE',
        'herops-vector-note'
      );

      card.append(top, title, objective, tags, note);
      grid.append(card);
    }
  }

  search.addEventListener('input', updateResults);
  typeSelect.addEventListener('change', updateResults);

  content.append(intro, controls, count, grid);
  panel.append(summary, content);

  // Insert before the learning module list.
  careerModules.before(panel);

  panel.open = wasOpen;
  updateResults();
}

function selectCareer(id, scroll = true) {
  const role = getCareer(id);

  if (!role) return;

  selectedCareerId = role.id;

  $('herops-selected-role').textContent =
    role.title;

  $('herops-career-summary').textContent =
    role.summary;

  $('herops-career-level').textContent =
    'CAREER PROGRESSION / ' +
    role.progression.join(' → ');

  $('herops-career-tools').textContent =
    'TOOLS / ' + role.tools.join(' · ');

  careerModules.replaceChildren();

  role.modules.forEach((entry, index) => {
    const module =
      typeof entry === 'string'
        ? CAREER_FOUNDATIONS[entry]
        : entry;

    if (!module) return;

    const available =
      module.status === 'available' &&
      Boolean(module.href);

    const row = careerElement(
      'article',
      '',
      'lab-module herops-roadmap-step'
    );

    const number = careerElement(
      'span',
      String(index + 1).padStart(2, '0'),
      'lab-module-number'
    );

    const details = document.createElement('div');

    const title = careerElement(
      'strong',
      module.title,
      'lab-module-title'
    );

    const description = careerElement(
      'p',
      module.skills,
      'lab-muted'
    );

    details.append(title, description);

    if (available) {
      const link = careerElement(
        'a',
        'OPEN EXISTING MODULE →',
        'herops-module-link'
      );

      link.href = module.href;
      details.append(link);
    }

    
const progressState =
  getCareerLearningStatus(entry);

const state = careerElement(
  'span',
  progressState.label,
  'lab-module-status'
);

const progressIcon =
  document.createElement('i');

progressIcon.className =
  'bi ' + progressState.icon;

progressIcon.setAttribute(
  'aria-hidden',
  'true'
);

state.prepend(progressIcon, ' ');


    row.append(number, details, state);
    careerModules.append(row);
  });
  
  renderCareerProgressSummary(role);
  renderAttackVectorExplorer(role);

  careerRoadmap.hidden = false;


  careerSave.disabled =
    !careerUser ||
    savedCareerId === role.id;

  careerSave.textContent =
    savedCareerId === role.id
      ? 'CAREER GOAL SAVED ✓'
      : 'SAVE MY CAREER GOAL →';

  careerFeedback.textContent =
    savedCareerId === role.id
      ? 'This is your saved career goal.'
      : careerUser
        ? 'Save this role to your member account.'
        : 'Sign in to save your career preference.';

  renderCareerCards();

  if (scroll) {
    careerRoadmap.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// ==========================================
// SAVE CAREER PREFERENCE TO SUPABASE AUTH
// ==========================================

careerSave.addEventListener('click', async () => {
  if (!careerUser || !selectedCareerId) {
    careerFeedback.textContent =
      'Please sign in before saving.';
    return;
  }

  if (!getCareer(selectedCareerId)) return;

  careerSave.disabled = true;

  careerFeedback.textContent =
    'Saving career preference...';

  try {
    const { data, error } =
      await supabase.auth.updateUser({
        data: {
          [CAREER_METADATA_KEY]: selectedCareerId
        }
      });

    if (error) throw error;

    if (data?.user) {
      careerUser = data.user;
    }

    savedCareerId = selectedCareerId;

    careerFeedback.textContent =
      'CAREER GOAL SAVED SUCCESSFULLY.';

    careerSave.textContent =
      'CAREER GOAL SAVED ✓';

    renderCareerCards();

  } catch (error) {
    careerFeedback.textContent =
      'Unable to save career goal: ' +
      error.message;

    careerSave.disabled = false;
  }
});

// ==========================================
// SEARCH / FILTER
// ==========================================

careerSearch.addEventListener(
  'input',
  renderCareerCards
);

// ==========================================
// INITIALISE CAREER EXPLORER
// ==========================================

async function initializeCareerExplorer() {
  careerSection.hidden = false;

  renderCareerCards();

  careerStatus.textContent =
    '12 CAREER PATHWAYS / EXPLORE YOUR OPTIONS';

  try {
    const { data, error } =
      await supabase.auth.getUser();

    // Public browsing is allowed.
    // Only saving requires an account.
    if (error || !data?.user) {
      careerStatus.textContent =
        'PUBLIC ROADMAPS / SIGN IN TO SAVE YOUR GOAL';
      return;
    }

    careerUser = data.user;

    const storedId =
      careerUser.user_metadata?.[
        CAREER_METADATA_KEY
      ];

    if (typeof storedId === 'string') {
      const existing = getCareer(storedId);

      if (existing) {
        savedCareerId = existing.id;
        selectCareer(existing.id, false);
      }
    }

    
await loadCareerLessonProgress();

careerStatus.textContent =
  careerProgressFailed
    ? 'SIGNED IN / LESSON PROGRESS UNAVAILABLE'
    : 'SIGNED IN / VERIFIED PROGRESS LOADED';


  } catch (error) {
    careerStatus.textContent =
      'Career roadmaps available. ' +
      'Sign in to save your preference.';
  }
}

initializeCareerExplorer();
