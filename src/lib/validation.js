// Pure helper functions (no React inside) used by several pages.

// "+91 98765-43210" -> "9876543210"
export function cleanMobile(text) {
  return text.replace(/[\s-]/g, '').replace(/^\+91/, '');
}

// Optional +91, then 10 digits starting with 6-9
export function isValidMobile(text) {
  return /^[6-9]\d{9}$/.test(cleanMobile(text));
}

// Returns a list of the password rules that are NOT met yet
export function passwordProblems(password) {
  const problems = [];
  if (password.length < 8) problems.push('8+ characters');
  if (!/[A-Z]/.test(password)) problems.push('a capital letter');
  if (!/[a-z]/.test(password)) problems.push('a small letter');
  if (!/[0-9]/.test(password)) problems.push('a number');
  return problems;
}

// "5 ft 6 in" -> 66 inches. Also understands "5'6", "5.6" and "168 cm".
export function toInches(text) {
  const numbers = text.match(/\d+/g) || [];
  if (numbers.length === 0) return 0;
  if (/cm/i.test(text)) return Math.round(Number(numbers[0]) / 2.54);
  return Number(numbers[0]) * 12 + Number(numbers[1] || 0);
}

// 66 -> "5 ft 6 in"
export function showHeight(inches) {
  return Math.floor(inches / 12) + ' ft ' + (inches % 12) + ' in';
}

// Does an age fit a range such as "27–32" or "39+"?
export function ageInRange(age, range) {
  if (range === 'Any') return true;
  const limits = range.match(/\d+/g).map(Number);
  return limits.length === 1 ? age >= limits[0] : age >= limits[0] && age <= limits[1];
}

// "Riya Sharma" -> "RS"
export function initials(name) {
  return name.split(' ').map(function (word) { return word[0]; }).join('').slice(0, 2).toUpperCase();
}
