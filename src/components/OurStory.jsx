// src/components/OurStory.jsx
import storyImg from "../assets/our-story.png";

export default function OurStory({ image = storyImg }) {
  return (
    <section className="story" aria-labelledby="our-story-title">
      <style>{`
        .story { 
          position: relative; 
          background: #fff; 
          padding: 60px 0; 
        }

        .story .container { 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 0 24px;
          display: grid; 
          grid-template-columns: 500px 1fr; 
          gap: 56px; 
          align-items: center; 
        }

        /* === Image styling === */
        .story-img {
          width: 100%; 
          height: auto; 
          max-height: 580px; /* ✅ makes image taller to balance text */
          object-fit: cover; 
          border-radius: 26px; 
          display: block;
          box-shadow: 0 24px 60px rgba(2,6,23,.18);
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        .story-img:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 28px 70px rgba(2,6,23,.22);
        }

        /* === Text === */
        .story h2 {
          font-size: 42px; 
          margin: 0 0 16px; 
          font-weight: 900; 
          color: #142033;
        }
        .story p {
          color: #3a4a5d;
          line-height: 1.9;
          font-size: 18px;
          margin: 14px 0;
          max-width: 720px; /* ✅ narrower for better readability */
        }
        .story strong { color: #0f2a4a; }
        .story-emph { font-weight: 800; }

        /* === Background glow === */
        .story::before {
          content:""; 
          position:absolute; 
          left:-10%; 
          top:10%; 
          width:30vw; 
          height:30vw;
          background: radial-gradient(40% 40% at 50% 50%, rgba(174,203,255,.45), rgba(255,255,255,0));
          filter: blur(30px); 
          z-index:0;
        }
        .story .container > * { position: relative; z-index: 1; }

        /* === Responsive === */
        @media (max-width: 1100px) {
          .story .container { 
            grid-template-columns: 1fr; 
            text-align: center;
          }
          .story-img { 
            max-width: 480px; 
            margin: 0 auto 28px; 
          }
          .story h2 { font-size: 36px; }
          .story p { font-size: 17px; max-width: 90%; margin: 12px auto; }
        }

        @media (max-width: 560px) {
          .story h2 { font-size: 28px; }
          .story p { font-size: 16px; line-height: 1.8; }
          .story-img { max-width: 100%; }
        }
      `}</style>

      <div className="container">
        <img
          className="story-img"
          src={image}
          alt="Our story"
          loading="lazy"
        />
        <div>
          <h2 id="our-story-title">Our Story</h2>
          <p>
            <strong>Founded in 1994</strong>, Compunnel began with a clear mission:
            connecting people, technology, and opportunity. For decades, we were the trusted
            partner, the dependable vendor, the team that always got things done. But the
            world changed and so did we.
          </p>
         
          <p>
            We’re not layering AI on top. We’re rebuilding from the core. Our systems learn,
            adapt, and orchestrate. From <span className="story-emph">hiring intelligence</span> to
            <span className="story-emph"> digital engineering</span>, from <span className="story-emph">cloud-native platforms</span> to
            <span className="story-emph"> enterprise-grade security</span>, AI and <span className="story-emph">compliance</span> are now at the
            heart of every solution we deliver.
          </p>
          <p>This isn’t a pivot. It’s a re-platforming.</p>
          <p>
            <strong>Not a vendor. Not a system. A force. A partner. The mind behind the magic.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
