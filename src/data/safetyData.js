export const HELPLINES = [
  {
    id: 'emergency-112',
    number: '112',
    title: 'National Emergency Response Support (ERSS)',
    category: 'Emergency',
    availability: '24/7 • Toll-Free',
    description:
      'Single unified emergency number connecting immediately to Police, Ambulance, and Fire services with automated GPS location routing.',
    languages: 'All Major Languages',
    priority: true,
    actionHint: 'Call or use 112 India SOS app',
  },
  {
    id: 'women-181',
    number: '181',
    title: 'Women Helpline (Domestic & Distress Support)',
    category: 'Women Support',
    availability: '24/7 • Toll-Free',
    description:
      'Dedicated nationwide helpline for women facing violence, domestic abuse, harassment, or seeking immediate shelter, counseling, and rescue.',
    languages: 'Multi-lingual',
    priority: true,
    actionHint: '24-hour crisis & shelter coordination',
  },
  {
    id: 'police-women-1091',
    number: '1091',
    title: 'Women Police Safety Helpline',
    category: 'Emergency',
    availability: '24/7 • Toll-Free',
    description:
      'Direct line to specialized Women Police PCR vans and anti-harassment response units for immediate street or transit intervention.',
    languages: 'Regional & English',
    priority: true,
    actionHint: 'Immediate police dispatch for women',
  },
  {
    id: 'cyber-1930',
    number: '1930',
    title: 'National Cyber Crime & Digital Harassment',
    category: 'Cyber Safety',
    availability: '24/7 • Toll-Free',
    description:
      'Report online stalking, morphing/deepfake abuse, financial sextortion, impersonation, and cyber fraud via cybercrime.gov.in.',
    languages: 'Hindi, English & Regional',
    priority: true,
    actionHint: 'Also file at cybercrime.gov.in',
  },
  {
    id: 'ncw-7827170170',
    number: '7827170170',
    title: 'NCW 24x7 Women Distress Helpline',
    category: 'Women Support',
    availability: '24/7 • Dedicated Desk',
    description:
      'National Commission for Women emergency helpline offering legal intervention, police escalation, and One Stop Centre referrals.',
    languages: 'Hindi & English',
    priority: false,
    actionHint: 'Escalation for unresolved complaints',
  },
  {
    id: 'police-100',
    number: '100',
    title: 'Police Control Room (Legacy Emergency)',
    category: 'Emergency',
    availability: '24/7 • Toll-Free',
    description:
      'Direct emergency line to local police dispatch centers across districts (automatically bridges with 112 in most states).',
    languages: 'Regional & English',
    priority: false,
    actionHint: 'Immediate local police dispatch',
  },
  {
    id: 'railway-139',
    number: '139',
    title: 'Railway Security & Women Transit Help (RPF)',
    category: 'Travel & Transit',
    availability: '24/7 • Toll-Free',
    description:
      'Meri Saheli & Railway Protection Force assistance for women traveling alone on trains or at railway stations.',
    languages: 'Multi-lingual',
    priority: false,
    actionHint: 'Share coach & berth number when calling',
  },
  {
    id: 'highway-1033',
    number: '1033',
    title: 'National Highway Emergency & Patrol',
    category: 'Travel & Transit',
    availability: '24/7 • Toll-Free',
    description:
      'Rapid highway patrol, ambulance, and vehicle breakdown assistance along national highways for stranded travelers.',
    languages: 'Multi-lingual',
    priority: false,
    actionHint: 'Use highway kilometer marker or GPS',
  },
  {
    id: 'nalsa-15100',
    number: '15100',
    title: 'NALSA Free Legal Aid & Rights Helpline',
    category: 'Legal Aid',
    availability: '24/7 • Toll-Free',
    description:
      'Free legal representation, FIR assistance, protection order guidance, and representation through District Legal Services Authorities.',
    languages: 'Multi-lingual',
    priority: false,
    actionHint: 'Free legal counsel for every woman',
  },
  {
    id: 'telemanas-14416',
    number: '14416',
    title: 'Tele-MANAS Mental Health & Trauma Support',
    category: 'Mental Health',
    availability: '24/7 • Free & Confidential',
    description:
      'Confidential trauma counseling, panic recovery, and psychological support from trained mental health professionals.',
    languages: '20+ Languages',
    priority: false,
    actionHint: 'Confidential emotional & trauma care',
  },
  {
    id: 'childline-1098',
    number: '1098',
    title: 'Childline Emergency (Minors & Young Girls)',
    category: 'Women Support',
    availability: '24/7 • Toll-Free',
    description:
      'Immediate protection, rescue, and counseling for minors and teenage girls facing abuse, trafficking, or unsafe environments.',
    languages: 'All Major Languages',
    priority: false,
    actionHint: 'Rapid outreach for minors under 18',
  },
  {
    id: 'ambulance-108',
    number: '108',
    title: 'Emergency Medical & Trauma Ambulance',
    category: 'Emergency',
    availability: '24/7 • Toll-Free',
    description:
      'Free emergency medical response and ambulance transport to the nearest trauma care or hospital facility.',
    languages: 'Multi-lingual',
    priority: false,
    actionHint: 'Medical emergencies & assault care',
  },
];

export const HELPLINE_CATEGORIES = [
  'All',
  'Emergency',
  'Women Support',
  'Cyber Safety',
  'Travel & Transit',
  'Legal Aid',
  'Mental Health',
];

export const AWARENESS_PILLARS = [
  {
    id: 'commute',
    category: 'Commute & Transit',
    badge: 'Daily Travel',
    color: 'primary',
    title: 'Smart Commute & Ride-Share Protocols',
    summary:
      'Turn everyday transit into a predictable, verifiable routine without sacrificing independence.',
    points: [
      'Verify driver photo, license plate, and child-lock status before entering any cab or auto.',
      'Share live trip links with a trusted contact and sit diagonally behind the driver for wider visibility.',
      'Keep one ear free from noise-canceling headphones in transit hubs, dimly lit streets, and parking decks.',
      'If a route deviates unexpectedly, insist on stopping near a lit public storefront or fuel station immediately.',
    ],
  },
  {
    id: 'digital',
    category: 'Digital & AI Safety',
    badge: '2026 Focus',
    color: 'teal',
    title: 'Digital Privacy, AI Deepfakes & Anti-Doxxing',
    summary:
      'Modern safety extends to screens—protecting biometric data, metadata, and personal identity online.',
    points: [
      'Strip EXIF location metadata from photos before posting publicly and avoid real-time check-ins at frequent routines.',
      'Enable hardware passkeys or app-based 2FA on banking, cloud photo libraries, and primary email accounts.',
      'Audit Bluetooth, AirTag/tracker alerts, and shared Google/Apple family location permissions monthly.',
      'Never pay blackmail or sextortion demands—preserve screenshots with URLs and report immediately on 1930.',
    ],
  },
  {
    id: 'workplace',
    category: 'Workplace & Campus',
    badge: 'Know Your Rights',
    color: 'accent',
    title: 'Workplace Dignity & Campus Safeguards',
    summary:
      'Recognize early boundary violations and use institutional protections backed by law.',
    points: [
      'Every organization with 10+ employees must maintain an Internal Complaints Committee (ICC) under POSH guidelines.',
      'Document inappropriate messages, dates, witnesses, and context in a timestamped private log.',
      'Request safe late-hour transport policies, well-lit campus escorts, and verified buddy check-ins.',
      'You have the legal right to file a Zero FIR at any police station regardless of where an incident occurred.',
    ],
  },
  {
    id: 'travel',
    category: 'Solo Travel & Stays',
    badge: 'Accommodation',
    color: 'amber',
    title: 'Hotel, Hostel & Solo Travel Readiness',
    summary:
      'Practical security habits that keep solo trips empowering, calm, and prepared.',
    points: [
      'Request rooms between the 2nd and 5th floors—away from ground-floor street access yet reachable by rescue ladders.',
      'Use a portable door wedge or travel door lock inside hotel rooms and verify peephole callers via the front desk.',
      'Save offline maps, local emergency numbers, and nearest 24-hour hospital/embassy details before arrival.',
      'Never announce room numbers aloud at check-in or leave hotel keycards with room numbers visible.',
    ],
  },
  {
    id: 'financial',
    category: 'Financial & Legal',
    badge: 'Independence',
    color: 'primary',
    title: 'Financial Safety & Legal Awareness',
    summary:
      'Economic autonomy and legal literacy are foundational pillars of long-term personal safety.',
    points: [
      'Keep independent digital copies of ID proofs, bank cards, and emergency cash stored safely away from shared devices.',
      'Review privacy permissions on UPI, banking, and shared family cloud accounts to avoid coerced surveillance.',
      'Know your right to privacy during police statements and female officer presence during questioning.',
      'Contact NALSA (15100) for free legal aid, restraining/protection orders, and court navigation.',
    ],
  },
  {
    id: 'bystander',
    category: 'Community & Allies',
    badge: 'Active Bystander',
    color: 'teal',
    title: 'The 5Ds of Safe Bystander Intervention',
    summary:
      'Safer cities happen when witnesses act safely and decisively rather than staying silent.',
    points: [
      'Direct: Ask the targeted person calmly, "Do you know this person?" or offer to walk with them.',
      'Distract: Interrupt the situation indirectly—ask for directions or drop keys to break fixation.',
      'Delegate: Alert transit staff, store security, or dial 112 immediately with exact landmarks.',
      'Document & Delay: Record safely from a distance if helpful, and check in with the person afterward.',
    ],
  },
];

export const SAFETY_CHECKLIST = [
  {
    id: 'chk-sos',
    label: 'Configured Emergency SOS shortcut (5x or 3x power button) on phone',
    category: 'Device',
  },
  {
    id: 'chk-contacts',
    label: 'Added 3 ICE (In Case of Emergency) contacts accessible from lock screen',
    category: 'Device',
  },
  {
    id: 'chk-helplines',
    label: 'Saved 112, 181, 1091, and 1930 in phone speed-dial favorites',
    category: 'Helplines',
  },
  {
    id: 'chk-2fa',
    label: 'Enabled 2FA & turned off live public location sharing on social apps',
    category: 'Digital',
  },
  {
    id: 'chk-commute',
    label: 'Shared regular commute routes with a trusted family member or friend',
    category: 'Travel',
  },
  {
    id: 'chk-kit',
    label: 'Carry a loud whistle/personal alarm and keep phone battery above 25%',
    category: 'Readiness',
  },
  {
    id: 'chk-rights',
    label: 'Familiar with Zero FIR rights and workplace/campus ICC reporting channel',
    category: 'Legal',
  },
  {
    id: 'chk-exit',
    label: 'Know nearby 24/7 safe havens (police booths, hospitals, lit pharmacies) on daily routes',
    category: 'Environment',
  },
];

export const MYTHS_VS_FACTS = [
  {
    myth: 'Harassment only happens in isolated, dark alleys late at night.',
    fact: 'Incidents frequently occur in familiar daytime settings—crowded transit, workplaces, or online spaces. Awareness matters everywhere, at every hour.',
  },
  {
    myth: 'You must file an FIR only at the police station nearest to where the crime occurred.',
    fact: 'Under Zero FIR rules, any police station anywhere in the country is legally required to register your complaint and transfer it to the proper jurisdiction.',
  },
  {
    myth: 'Self-protection means winning a prolonged physical fight against a stronger attacker.',
    fact: 'Effective self-protection prioritizes early recognition, assertive boundaries, creating a 2-second surprise window, and escaping to safety immediately.',
  },
  {
    myth: 'Online stalking or non-consensual AI image abuse cannot be traced.',
    fact: 'Cyber cells trace digital footprints, platform logs, and payment trails. Preserving evidence and reporting swiftly on 1930 dramatically improves takedown speed.',
  },
];

export const SELF_PROTECTION_COLOR_CODES = [
  {
    code: 'White',
    level: 'Unaware & Distracted',
    tone: 'muted',
    summary:
      'Head down in a phone, earbuds in both ears, unaware of exits or people approaching. Avoid this state in public or transit.',
    action: 'Shift out of Condition White the moment you step outside your locked home.',
  },
  {
    code: 'Yellow',
    level: 'Relaxed Alertness (Ideal Baseline)',
    tone: 'teal',
    summary:
      'Calm, confident posture with steady 360-degree scanning. You notice exits, lighting, and people around you without anxiety.',
    action: 'Maintain Condition Yellow daily—head up, shoulders relaxed, hands free whenever possible.',
  },
  {
    code: 'Orange',
    level: 'Focused Caution',
    tone: 'amber',
    summary:
      'Triggered when something feels off—someone matching your pace, a blocked exit, or persistent staring. Shift to a defensive plan.',
    action: 'Cross the street, enter an open store, ready your phone/alarm, and verbally set distance.',
  },
  {
    code: 'Red',
    level: 'Immediate Action & Escape',
    tone: 'emergency',
    summary:
      'A direct threat is confirmed. Hesitation disappears and you execute your escape plan immediately using voice, alarm, and distance.',
    action: 'Make loud specific noise ("Call 112!"), deploy deterrents if cornered, break grip, and run to a populated zone.',
  },
];

export const SELF_PROTECTION_PRINCIPLES = [
  {
    title: 'Posture & Confident Scanning',
    tag: 'Prevention',
    description:
      'Walk with purposeful stride, chin level, and periodic glances over shoulders. Opportunistic offenders consistently avoid targets who appear observant and difficult to surprise.',
    steps: [
      'Keep your dominant hand free—avoid carrying heavy bags on both arms.',
      'Identify two exits whenever entering elevators, cafes, or transit coaches.',
    ],
  },
  {
    title: 'The Power of Verbal Boundaries',
    tag: 'De-escalation',
    description:
      'Predators often test boundaries with small intrusions ("Can I hold your bag?", standing too close). Clear, loud, unemotional commands draw bystander attention fast.',
    steps: [
      'Use direct phrases: "Step back now!" or "Stop following me!" instead of polite apologies.',
      'Avoid smiling out of social politeness when someone makes you uncomfortable.',
    ],
  },
  {
    title: 'Target Vulnerable Points to Escape',
    tag: 'Breakaway',
    description:
      'Physical awareness is never about sparring—it is about stunning an attacker for 2 seconds so you can break contact and sprint toward safety.',
    steps: [
      'High-impact zones regardless of size: eyes, nose bridge, throat, groin, knees, and instep.',
      'Against wrist grabs, rotate toward the attacker’s thumb—the weakest point of any grip.',
    ],
  },
  {
    title: 'Voice as an Alarm System',
    tag: 'Attract Help',
    description:
      'Scream specific instructions rather than generic cries. People freeze when confused; clear commands activate bystander intervention.',
    steps: [
      'Shout "Fire!" or "You in the blue jacket, call 112 now!" to assign responsibility.',
      'Trigger a 120dB personal alarm or whistle continuously while moving toward bright public areas.',
    ],
  },
];

export const EMERGENCY_PROTOCOLS = [
  {
    id: 'street-threat',
    title: 'If You Are Being Followed or Cornered',
    badge: 'Physical Safety',
    steps: [
      'Do NOT go directly to your home or secluded apartment if you suspect someone is tailing you.',
      'Change direction twice—cross the road or enter a well-lit busy pharmacy, hospital, bank ATM lobby, or police booth.',
      'Dial 112 or 1091 on speakerphone so the person hears emergency dispatch is active.',
      'Use loud verbal commands and activate your personal alarm or phone siren while moving toward crowds.',
    ],
  },
  {
    id: 'transit-deviation',
    title: 'If a Ride-Share or Cab Deviates Off Route',
    badge: 'Transit Alert',
    steps: [
      'Immediately press the in-app SOS button and share live GPS with a trusted contact.',
      'Call 112 aloud and read the vehicle registration number and current landmark clearly.',
      'Wait until the vehicle slows at traffic or a turn; never jump from a high-speed car unless facing extreme imminent harm.',
      'Lower the window to alert nearby motorists or traffic police if door locks are engaged.',
    ],
  },
  {
    id: 'cyber-extortion',
    title: 'If Facing Cyber Harassment or Blackmail',
    badge: 'Digital Crisis',
    steps: [
      'Do NOT delete messages, block immediately before capturing evidence, or transfer any money.',
      'Take full screenshots showing usernames, profile URLs, timestamps, and bank/UPI handles.',
      'Lock down all social privacy settings and change primary email/banking passwords from a clean device.',
      'Call 1930 or file on cybercrime.gov.in immediately—rapid reporting enables swift account freezes and takedowns.',
    ],
  },
];
