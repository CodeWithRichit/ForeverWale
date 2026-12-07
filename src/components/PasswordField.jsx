import { useState } from 'react';

// A password box with a Show / Hide button. Anything placed inside (like a hint) is shown below it.
export default function PasswordField({ id, label, value, onChange, children }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="field full field-password">
      <label htmlFor={id}>{label}</label>
      <input type={visible ? 'text' : 'password'} id={id} value={value} onChange={onChange} required />
      <button type="button" className="toggle-pass" onClick={function () { setVisible(!visible); }}>
        {visible ? 'Hide' : 'Show'}
      </button>
      {children}
    </div>
  );
}
