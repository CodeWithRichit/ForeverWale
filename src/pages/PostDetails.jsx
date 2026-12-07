import { useState } from 'react';
import PageHero from '../components/PageHero';
import Alert from '../components/Alert';
import UploadBox from '../components/UploadBox';
import { useAuth } from '../context/AuthContext';
import { SECTIONS, emptyValues } from '../data/detailsForm';
import { load, save } from '../lib/storage';
import { isValidMobile, toInches } from '../lib/validation';
import { useTitle } from '../lib/useTitle';

// Age in years from a date of birth like "1998-05-21"
function ageFromBirthDate(text) {
  const born = new Date(text);
  if (isNaN(born)) return null;
  const today = new Date();
  let age = today.getFullYear() - born.getFullYear();
  const birthdayPassed = today.getMonth() > born.getMonth() ||
    (today.getMonth() === born.getMonth() && today.getDate() >= born.getDate());
  if (!birthdayPassed) age--;
  return age;
}

export default function PostDetails() {
  useTitle('Post Your Details — ForeverWale');
  const { user, requireLogin } = useAuth();

  const [values, setValues] = useState(emptyValues);
  const [message, setMessage] = useState(null);
  const [resetKey, setResetKey] = useState(0);        // changing it clears the upload boxes

  function change(event) {
    const { id, value } = event.target;
    const next = { ...values, [id]: value };
    // Age is worked out from the date of birth
    if (id === 'pd-dob') {
      const age = ageFromBirthDate(value);
      if (age !== null) next['pd-age'] = String(age);
    }
    setValues(next);
  }

  // Reset button: also clears the message and the file names
  function handleReset(event) {
    event.preventDefault();
    setValues(emptyValues());
    setMessage(null);
    setResetKey(resetKey + 1);
  }

  // Submit button: check, then save the profile
  function handleSubmit(event) {
    event.preventDefault();

    if (!requireLogin('Please sign in to post your details.')) return;

    const age = Number(values['pd-age']);
    if (!isValidMobile(values['pd-mobile'])) {
      return setMessage({ text: 'Enter a valid 10-digit mobile number.', type: 'error' });
    }
    if (age < 18 || age > 90) {
      return setMessage({ text: 'Age must be between 18 and 90.', type: 'error' });
    }

    // Save the profile (photos are not stored; they would go to a server)
    const bioParts = [values['pd-hobbies'].trim(), values['pd-interests'].trim()].filter(Boolean);
    const profiles = load('fw-profiles', []);
    profiles.push({
      owner: user.email,
      name: values['pd-name'].trim(),
      gender: { Male: 'Groom', Female: 'Bride' }[values['pd-gender']] || 'Other',
      age: age,
      height: toInches(values['pd-height']) || 60,
      religion: values['pd-religion'].trim() || '—',
      caste: values['pd-caste'].trim() || '—',
      city: values['pd-city'].trim() || '—',
      job: values['pd-occupation'].trim() || '—',
      edu: values['pd-education'].trim() || '—',
      bio: bioParts.length ? 'Enjoys ' + bioParts.join(', ') + '.' : 'New member of ForeverWale.'
    });
    save('fw-profiles', profiles);

    setValues(emptyValues());
    setResetKey(resetKey + 1);
    setMessage({ text: 'Profile saved! You can now see it on the Find Matches page.', type: 'success' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Draws one field (text box, drop-down, date ...) from its description in data/detailsForm.js
  function renderField(field) {
    return (
      <div className={'field' + (field.full ? ' full' : '')} key={field.id}>
        <label htmlFor={field.id}>{field.label}</label>
        {field.type === 'select' ? (
          <select id={field.id} value={values[field.id]} onChange={change}>
            {field.options.map(function (option) { return <option key={option}>{option}</option>; })}
          </select>
        ) : (
          <input type={field.type || 'text'} id={field.id} value={values[field.id]} onChange={change}
            placeholder={field.placeholder} min={field.min} max={field.max} required={field.required} />
        )}
      </div>
    );
  }

  return (
    <>
      <PageHero eyebrow="Create your profile" title="Post your details" crumb="Post Your Details"
        text="Tell us about yourself, your family, and what you're looking for. Verified and kept private by default." />

      <section>
        <div className="wrap">
          <div className="panel" style={{ maxWidth: '960px', margin: '0 auto' }}>
            <Alert message={message} />
            <form onSubmit={handleSubmit} onReset={handleReset}>
              {SECTIONS.map(function (section, index) {
                return (
                  <div className="form-section" key={section.title}>
                    <h3><span className="tag-num">{String(index + 1).padStart(2, '0')}</span> {section.title}</h3>
                    <div className="form-grid">{section.fields.map(renderField)}</div>
                  </div>
                );
              })}

              <div className="form-section">
                <h3><span className="tag-num">07</span> Uploads</h3>
                <div className="form-grid cols-2" key={resetKey}>
                  <UploadBox id="pd-photo" label="Profile Picture" maxFiles={1}>
                    <strong>Choose a file</strong> or drag it here — JPG/PNG, up to 5MB
                  </UploadBox>
                  <UploadBox id="pd-photos" label="Additional Photos" maxFiles={5} multiple>
                    <strong>Choose files</strong> or drag them here — up to 5 images
                  </UploadBox>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-solid">Submit</button>
                <button type="reset" className="btn">Reset</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
