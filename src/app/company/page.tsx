export default function CompanyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">About Teklini Technologies</h1>

      <div className="prose dark:prose-invert max-w-none">
        <p>
          Teklini Technologies designs and ships secure, high-performance software for ambitious organizations in Africa and beyond.
        </p>

        <h2>Our Story</h2>
        <p>
          Founded in Nairobi, Teklini was born from a simple belief: technology should be clear, fast, and human-centered. 
          Too many African businesses struggle with unreliable software, slow integrations, and opaque vendors. 
          We’re here to change that.
        </p>

        <h2>Founder: Bravin Ouma</h2>
        <p>
          I’m Bravin Ouma, a senior software engineer and digital strategist with three decades of experience delivering reliable, secure, and elegant technology. 
          I’ve led teams, built platforms, and integrated systems across finance, healthcare, and logistics.
        </p>
        <p>
          At Teklini, I lead with a maker’s discipline and a strategist’s vision. I design with purpose, engineer for scale, and deploy with confidence.
        </p>

        <h2>Our Values</h2>
        <ul>
          <li><strong>Clarity:</strong> No jargon, no smoke — just honest communication.</li>
          <li><strong>Reliability:</strong> Secure, tested, and monitored from day one.</li>
          <li><strong>Local First:</strong> Built for Kenya, designed for Africa, ready for the world.</li>
          <li><strong>Ownership:</strong> We treat your project like our own.</li>
        </ul>

        <h2>Ways of Working</h2>
        <p>
          We work in short sprints, deliver early and often, and prioritize transparency. 
          You’ll get weekly updates, access to progress, and direct access to the engineer building your system.
        </p>

        <div className="mt-12 text-center">
          <a href="/careers" className="text-primary-600 font-medium">Join Our Network →</a>
        </div>
      </div>
    </div>
  );
}