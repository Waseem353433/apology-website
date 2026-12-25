import React, { useState, useRef } from "react";

export default function App() {
  // Steps:
  // 'envelope'      -> Initial letter + "Open" / "Not Accept" buttons
  // 'video1'        -> First video plays
  // 'apologyLetter' -> Full apology letter + "Accept the Apology" / "Not Accept" buttons
  // 'video2'        -> Second video plays after accepting
  // 'finalMessage'  -> Beautiful final message
  const [step, setStep] = useState("envelope");
  const [retryCount, setRetryCount] = useState(0);
  const [videoError, setVideoError] = useState("");
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);

  const handleOpen = () => {
    setVideoError("");
    setStep("video1");
  };

  const handleReject = () => {
    setRetryCount((prev) => prev + 1);
    setVideoError("");
    setStep("envelope");
  };

  const handleVideo1Ended = () => {
    setStep("apologyLetter");
  };

  const handleAccept = () => {
    setVideoError("");
    setStep("video2");
  };

  const handleVideo2Ended = () => {
    setStep("finalMessage");
  };

  return (
    <div className="app-container">
      {/* Decorative Ambient Background Elements */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      <div className="hearts-layer" aria-hidden="true">
        <span>&#10084;</span>
        <span>&#10084;</span>
        <span>&#10084;</span>
        <span>&#10084;</span>
        <span>&#10084;</span>
        <span>&#10084;</span>
      </div>

      <main className="content-wrapper">
        {/* STEP 1: Initial Sealed Letter */}
        {step === "envelope" && (
          <section className="card envelope-card fade-in">
            <div className="envelope-visual">
              <div className="envelope-body">
                <div className="envelope-flap"></div>
                <div className="wax-seal">
                  <span className="seal-heart">&#10084;</span>
                </div>
                <div className="envelope-letter-peek">
                  <p>For You</p>
                </div>
              </div>
            </div>

            {retryCount > 0 && (
              <div className="retry-banner">
                I won&apos;t give up on asking for your forgiveness. Please give
                this letter another chance.
              </div>
            )}

            <h1 className="heading">A Letter For You</h1>
            <p className="subtitle">
              I poured my heart into this. Will you please open it and hear me
              out?
            </p>

            <div className="button-group">
              <button className="btn btn-primary" onClick={handleOpen}>
                Open Letter
              </button>
              <button className="btn btn-secondary" onClick={handleReject}>
                Not Accept
              </button>
            </div>
          </section>
        )}

        {/* STEP 2: First Video */}
        {step === "video1" && (
          <section className="card video-card fade-in">
            <div className="step-badge">Please watch until the end</div>
            <h2 className="heading">Before You Read My Letter...</h2>

            <div className="video-frame">
              <video
                ref={video1Ref}
                src={`${import.meta.env.BASE_URL}videos/video1.MOV`}
                controls
                autoPlay
                playsInline
                onEnded={handleVideo1Ended}
                onError={() =>
                  setVideoError(
                    "Video not found! Please place your first video at public/videos/video1.mp4",
                  )
                }
              />
            </div>

            {videoError && (
              <div className="error-box">
                <p>{videoError}</p>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleVideo1Ended}
                >
                  Continue to Letter (Preview)
                </button>
              </div>
            )}
          </section>
        )}

        {/* STEP 3: Full Apology Letter */}
        {step === "apologyLetter" && (
          <section className="card letter-card fade-in">
            <div className="letter-ornament">&#10047;</div>
            <h2 className="heading letter-title">I Am Truly Sorry</h2>

            <div className="letter-body">
              <p className="salutation">Dearest,</p>
              <p>
                I have been sitting here thinking deeply about what happened,
                and my heart aches knowing that I hurt you. You mean more to me
                than words can ever properly express, and seeing you upset
                because of my mistake is something I deeply regret.
              </p>
              <p>
                There are no excuses for how I acted. I take full responsibility
                for my words and actions. You deserve kindness, patience, and
                respect—always—and I am sorry that I fell short of that.
              </p>
              <p>
                I value what we share more than anything, and I promise to learn
                from this and do better every single day. All I ask is for a
                chance to make things right again.
              </p>
              <p className="signature">
                With all my heart,
                <br />
                <span>Always Yours</span>
              </p>
            </div>

            <div className="letter-question">Will you accept my apology?</div>

            <div className="button-group">
              <button className="btn btn-primary" onClick={handleAccept}>
                Accept the Apology
              </button>
              <button className="btn btn-secondary" onClick={handleReject}>
                Not Accept
              </button>
            </div>
          </section>
        )}

        {/* STEP 4: Second Video */}
        {step === "video2" && (
          <section className="card video-card fade-in">
            <div className="step-badge">Thank you for forgiving me</div>
            <h2 className="heading">One Last Thing For You...</h2>

            <div className="video-frame">
              <video
                ref={video2Ref}
                src={`${import.meta.env.BASE_URL}videos/video2.MP4`}
                controls
                autoPlay
                playsInline
                onEnded={handleVideo2Ended}
                onError={() =>
                  setVideoError(
                    "Video not found! Please place your second video at public/videos/video2.mp4",
                  )
                }
              />
            </div>

            {videoError && (
              <div className="error-box">
                <p>{videoError}</p>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={handleVideo2Ended}
                >
                  See Final Message (Preview)
                </button>
              </div>
            )}
          </section>
        )}

        {/* STEP 5: Final Beautiful Message */}
        {step === "finalMessage" && (
          <section className="card final-card fade-in">
            <div className="final-heart">&#10084;</div>
            <h1 className="heading final-title">Thank You For Forgiving Me</h1>
            <div className="divider"></div>
            <p className="final-text">
              Your forgiveness means the world to me. I promise to cherish your
              trust, protect your smile, and never take you for granted. Thank
              you for giving me another chance to make beautiful memories
              together.
            </p>
            <p className="final-quote">
              &ldquo;Some people are worth melting for, worth fighting for, and
              worth every effort to keep close.&rdquo;
            </p>
            <button
              className="btn btn-secondary btn-sm replay-btn"
              onClick={() => {
                setRetryCount(0);
                setStep("envelope");
              }}
            >
              Read Again
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
