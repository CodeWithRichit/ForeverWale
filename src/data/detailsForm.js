// The Post Your Details form is described here as data, and the page draws it from this list.
// type: text (default) | select | date | number | tel | email.  full = spans the whole row.

const YES_NO = ['No', 'Occasionally', 'Yes'];

export const SECTIONS = [
  { title: 'Personal Details', fields: [
    { id: 'pd-name', label: 'Full Name', required: true },
    { id: 'pd-gender', label: 'Gender', type: 'select', options: ['Female', 'Male', 'Other'] },
    { id: 'pd-dob', label: 'Date of Birth', type: 'date' },
    { id: 'pd-age', label: 'Age', type: 'number', min: 18, max: 90, placeholder: 'e.g. 27' },
    { id: 'pd-height', label: 'Height', placeholder: 'e.g. 5 ft 6 in' },
    { id: 'pd-weight', label: 'Weight', placeholder: 'e.g. 60 kg' },
    { id: 'pd-marital', label: 'Marital Status', type: 'select',
      options: ['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'] },
    { id: 'pd-religion', label: 'Religion', placeholder: 'e.g. Hindu, Sikh, Muslim' },
    { id: 'pd-caste', label: 'Caste' },
    { id: 'pd-mother-tongue', label: 'Mother Tongue' },
    { id: 'pd-nationality', label: 'Nationality', placeholder: 'e.g. Indian' }
  ] },
  { title: 'Professional Details', fields: [
    { id: 'pd-occupation', label: 'Occupation' },
    { id: 'pd-company', label: 'Company' },
    { id: 'pd-income', label: 'Annual Income', placeholder: 'e.g. ₹12,00,000' },
    { id: 'pd-education', label: 'Education', placeholder: 'e.g. B.Tech, MBA' },
    { id: 'pd-college', label: 'College / University', full: true }
  ] },
  { title: 'Lifestyle', fields: [
    { id: 'pd-smoking', label: 'Smoking', type: 'select', options: YES_NO },
    { id: 'pd-drinking', label: 'Drinking', type: 'select', options: YES_NO },
    { id: 'pd-food', label: 'Food Preference', type: 'select',
      options: ['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan'] },
    { id: 'pd-hobbies', label: 'Hobbies', placeholder: 'e.g. Reading, Travel, Music' },
    { id: 'pd-interests', label: 'Interests', placeholder: 'e.g. Cooking, Fitness, Movies', full: true }
  ] },
  { title: 'Family Details', fields: [
    { id: 'pd-father', label: "Father's Name" },
    { id: 'pd-mother', label: "Mother's Name" },
    { id: 'pd-siblings', label: 'Siblings', placeholder: 'e.g. 1 brother, 1 sister' },
    { id: 'pd-family-type', label: 'Family Type', type: 'select', options: ['Nuclear', 'Joint'] }
  ] },
  { title: 'Contact Details', fields: [
    { id: 'pd-mobile', label: 'Mobile Number', type: 'tel', required: true },
    { id: 'pd-email', label: 'Email', type: 'email', required: true },
    { id: 'pd-city', label: 'City' },
    { id: 'pd-state', label: 'State' },
    { id: 'pd-country', label: 'Country' }
  ] },
  { title: 'Partner Preferences', fields: [
    { id: 'pp-age', label: 'Preferred Age', placeholder: 'e.g. 25–30' },
    { id: 'pp-height', label: 'Preferred Height', placeholder: 'e.g. 5 ft 4 in and above' },
    { id: 'pp-religion', label: 'Preferred Religion' },
    { id: 'pp-education', label: 'Preferred Education' },
    { id: 'pp-occupation', label: 'Preferred Occupation', full: true }
  ] }
];

// Starting value of every field: the first option for a drop-down, empty for the rest
export function emptyValues() {
  const values = {};
  SECTIONS.forEach(function (section) {
    section.fields.forEach(function (field) {
      values[field.id] = field.type === 'select' ? field.options[0] : '';
    });
  });
  return values;
}
