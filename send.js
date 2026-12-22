/* שליחת טפסי האתר למרכז ההרשמות של סקויה (גיליון בחשבון הגוגל של המרכז) */
window.sakoyaLead = function (formData) {
  var API = 'https://script.google.com/macros/s/AKfycbwPoh2R1fBtzzj0r4vnxw7nfdUvAPf79vD0FzqVu7tirFvMXeSoqv1GPAuTZlG6_UHF/exec';
  var fields = {};
  formData.forEach(function (v, k) { if (v !== '') fields[k] = fields[k] ? fields[k] + ', ' + v : String(v); });
  return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow',
    body: JSON.stringify({ action: 'lead', page: location.pathname, fields: fields }) })
    .then(function (r) { return r.json(); })
    .then(function (d) { if (!d || !d.ok) throw new Error((d && d.error) || ''); return d; });
};
