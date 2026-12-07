// The green (success) or red (error) message box above a form.
// message = { text, type } or null
export default function Alert({ message }) {
  const className = 'form-alert' + (message ? ' ' + message.type + ' show' : '');
  return <div className={className}>{message ? message.text : ''}</div>;
}
