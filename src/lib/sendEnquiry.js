// Sends a form submission to webbiezinfotech@gmail.com.
// 1) With VITE_WEB3FORMS_KEY in .env  -> Web3Forms (recommended).
// 2) Without a key                    -> FormSubmit.co fallback (first submission sends a one-time
//    activation email to webbiezinfotech@gmail.com: open it and click "Activate").
const KEY = import.meta.env.VITE_WEB3FORMS_KEY
const TO = 'webbiezinfotech@gmail.com'

async function viaWeb3Forms({ subject, replyTo, name, fields }) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: KEY,
      subject,
      from_name: 'Webbiez Infotech Website',
      name,
      email: replyTo,
      botcheck: '',
      ...fields
    })
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'web3forms-failed')
  return data
}

async function viaFormSubmit({ subject, replyTo, name, fields }) {
  const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: subject,
      _replyto: replyTo,
      _template: 'table',
      _captcha: 'false',
      name,
      email: replyTo,
      ...fields
    })
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'formsubmit-failed')
  return data
}

export async function sendEnquiry(payload) {
  if (KEY) {
    try {
      return await viaWeb3Forms(payload)
    } catch (err) {
      console.error('Web3Forms failed, trying fallback:', err)
    }
  } else {
    console.warn('VITE_WEB3FORMS_KEY is empty - using the FormSubmit fallback.')
  }
  return viaFormSubmit(payload)
}
