// Google Apps Script — portfolio contact form mailer (free, runs as the owner).
var RECIPIENT = 'premchandp.cse@gmail.com';

function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return json({ ok: false, error: 'Unable to process this submission.' });

    var name = String(data.name || '').trim();
    var email = String(data.email || '').trim();
    var subject = String(data.subject || '').trim().replace(/[\r\n]+/g, ' ');
    var message = String(data.message || '').trim();
    if (name.length < 2 || subject.length < 2 || message.length < 10 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length > 4000) {
      return json({ ok: false, error: 'Please fill in all fields correctly.' });
    }

    var when = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, hh:mm a') + ' IST';
    var body = 'New portfolio contact message\n\n' +
      'Name: ' + name + '\nEmail: ' + email + '\nSubject: ' + subject +
      '\nSubmitted: ' + when + '\n\nMessage:\n' + message;

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: email,
      name: 'Portfolio Contact',
      subject: '[Portfolio Contact] ' + subject,
      body: body
    });
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: 'Email delivery failed. Please try again shortly.' });
  }
}

function doGet() { return json({ ok: true, status: 'Contact mailer is running.' }); }

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
