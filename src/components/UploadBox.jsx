import { useRef, useState } from 'react';
import { useToast } from '../context/ToastContext';

// A photo upload box. Shows the chosen file names. Accepts only images up to 5 MB.
export default function UploadBox({ id, label, maxFiles, multiple, children }) {
  const toast = useToast();
  const input = useRef(null);
  const [names, setNames] = useState([]);

  function handleChange() {
    const files = Array.from(input.current.files);

    const tooMany = files.length > maxFiles;
    const tooBig = files.some(function (f) { return f.size > 5 * 1024 * 1024; });
    const notImage = files.some(function (f) { return !f.type.startsWith('image/'); });

    if (tooMany || tooBig || notImage) {
      input.current.value = '';
      setNames([]);
      toast(tooMany ? 'Please choose up to ' + maxFiles + ' image(s).' : 'Only images up to 5 MB are allowed.');
      return;
    }
    setNames(files.map(function (f) { return f.name; }));
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <label className="upload-box" htmlFor={id}>
        {names.length > 0 ? '✓ ' + names.join(', ') : children}
      </label>
      <input type="file" id={id} accept="image/*" multiple={multiple} ref={input}
        onChange={handleChange} style={{ display: 'none' }} />
    </div>
  );
}
