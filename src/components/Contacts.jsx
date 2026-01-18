function Contacts() {
  return (
    <div className="page-container">
      <h2>Contacts</h2>
      
      <section>
        <h3>Get in Touch</h3>
        <p>
          Have questions, suggestions, or found a bug? We'd love to hear from you!
        </p>
      </section>

      <section>
        <h3>Support Email</h3>
        <p>
          For general inquiries and support, please contact us at:
        </p>
        <p className="contact-info">
          <strong>support@arcloadout.local</strong>
        </p>
      </section>

      <section>
        <h3>Bug Reports</h3>
        <p>
          Found an issue? Please report bugs with:
        </p>
        <ul>
          <li>Description of the issue</li>
          <li>Steps to reproduce</li>
          <li>Browser and device information</li>
          <li>Screenshots if applicable</li>
        </ul>
        <p className="contact-info">
          <strong>bugs@arcloadout.local</strong>
        </p>
      </section>

      <section>
        <h3>Feature Requests</h3>
        <p>
          Have a great idea for the simulator? Let us know your suggestions:
        </p>
        <p className="contact-info">
          <strong>features@arcloadout.local</strong>
        </p>
      </section>

      <section>
        <h3>Social Media</h3>
        <p>
          Follow us on:
        </p>
        <ul>
          <li>Discord - Join our community server</li>
          <li>Reddit - r/ARCRaiders</li>
          <li>GitHub - Star our repository</li>
        </ul>
      </section>

      <section>
        <h3>Response Time</h3>
        <p>
          We aim to respond to all inquiries within 48 hours. Thank you for your patience!
        </p>
      </section>
    </div>
  );
}

export default Contacts;
