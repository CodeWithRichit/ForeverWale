// The six sample profiles shown on the Find Matches page.
// height is stored in inches (65 = 5 ft 5 in).

export const SAMPLE_PROFILES = [
  { name: 'Riya Sharma', gender: 'Bride', age: 27, religion: 'Hindu', caste: 'Punjabi', city: 'Chandigarh',
    job: 'Software Engineer', edu: 'B.Tech', height: 65,
    bio: 'Loves classical dance and weekend trekking. Looking for a grounded, family-oriented partner.',
    gradient: 'linear-gradient(135deg, var(--rose), var(--red))' },
  { name: 'Aman Kapoor', gender: 'Groom', age: 30, religion: 'Hindu', caste: 'Punjabi', city: 'Delhi',
    job: 'Chartered Accountant', edu: 'CA', height: 70,
    bio: 'Enjoys cooking and cricket. Comes from a close-knit nuclear family, values honesty above all.',
    gradient: 'linear-gradient(135deg, var(--red), var(--red-deep))' },
  { name: 'Simran Kaur', gender: 'Bride', age: 26, religion: 'Sikh', caste: 'Punjabi', city: 'Mohali',
    job: 'Doctor', edu: 'MBBS', height: 64,
    bio: 'Passionate about community health work. Seeking someone kind, ambitious, and family-first.',
    gradient: 'linear-gradient(135deg, var(--rose), var(--red-deep))' },
  { name: 'Nikhil Verma', gender: 'Groom', age: 29, religion: 'Hindu', caste: 'Kayastha', city: 'Mumbai',
    job: 'Product Manager', edu: 'MBA', height: 69,
    bio: 'Loves travel photography and quiet weekends. Looking for a warm, communicative partner.',
    gradient: 'linear-gradient(135deg, var(--red-deep), var(--rose))' },
  { name: 'Priya Nair', gender: 'Bride', age: 28, religion: 'Hindu', caste: 'Nair', city: 'Bengaluru',
    job: 'Architect', edu: 'B.Arch', height: 63,
    bio: "Enjoys sketching and Sunday farmers' markets. Values calm, thoughtful conversation.",
    gradient: 'linear-gradient(135deg, var(--rose), var(--red))' },
  { name: 'Karan Mehta', gender: 'Groom', age: 31, religion: 'Jain', caste: 'Gujarati', city: 'Ahmedabad',
    job: 'Entrepreneur', edu: 'B.Des', height: 72,
    bio: 'Runs a small design studio. Looking for a confident, easygoing partner who loves to laugh.',
    gradient: 'linear-gradient(135deg, var(--red), var(--rose))' }
];

// Profiles posted by users get this background
export const POSTED_GRADIENT = 'linear-gradient(135deg, var(--rose), var(--red))';
