import React from "react";
import { useNavigate } from "react-router-dom";

export default function FloatingRobotLauncher() {
  const navigate = useNavigate();

  function handleOpenChat() {
    navigate("/assistant");
  }

  return (
    <>
      <style>{`
        .robot-launcher{
          position:fixed;
          right:28px;
          bottom:28px;
          width:160px;
          height:160px;
          border:none;
          background:transparent;
          cursor:pointer;
          z-index:9999;
          padding:0;
        }

        .robot-launcher:focus-visible{
          outline:3px solid rgba(16,110,190,.35);
          outline-offset:6px;
          border-radius:999px;
        }

        .robot-launcher-wrap{
          position:relative;
          width:160px;
          height:160px;
          display:grid;
          place-items:center;
          animation:robotBob 3.2s ease-in-out infinite;
        }

        .robot-launcher-glow{
          position:absolute;
          width:130px;
          height:130px;
          border-radius:999px;
          background:radial-gradient(circle, rgba(16,110,190,.28), rgba(0,163,108,.10) 60%, transparent 72%);
          filter:blur(10px);
          animation:glowPulse 2.8s ease-in-out infinite;
        }

        .robot-launcher-ring{
          position:absolute;
          width:140px;
          height:140px;
          border-radius:999px;
          border:2px solid rgba(16,110,190,.18);
          animation:ringPulse 2.8s ease-in-out infinite;
        }

        .robot-launcher-badge{
          position:absolute;
          top:2px;
          right:10px;
          min-width:30px;
          height:30px;
          padding:0 8px;
          border-radius:999px;
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          color:#fff;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:12px;
          font-weight:700;
          box-shadow:0 10px 18px rgba(16,110,190,.22);
          animation:badgeBounce 2.6s ease-in-out infinite;
        }

        .robot-launcher-label{
          position:fixed;
          right:152px;
          bottom:54px;
          background:rgba(255,255,255,.97);
          border:1px solid rgba(255,255,255,.88);
          box-shadow:0 12px 24px rgba(0,0,0,.10);
          color:#1f1f1f;
          padding:10px 12px;
          border-radius:14px;
          font-size:13px;
          line-height:1.4;
          font-weight:600;
          white-space:nowrap;
          z-index:9998;
          animation:labelFloat 3.2s ease-in-out infinite;
        }

        .robot-launcher-label span{
          display:block;
          font-size:12px;
          font-weight:400;
          color:#605e5c;
          margin-top:2px;
        }

        .robot-wrap-mini{
          width:120px;
          position:relative;
          display:grid;
          place-items:center;
          transform-origin:center;
          transition:transform .2s ease;
        }

        .robot-launcher:hover .robot-wrap-mini{
          transform:scale(1.06);
        }

        .robot-launcher:hover .robot-launcher-glow{
          filter:blur(12px);
        }

        .robot-shadow{
          width:58px;
          height:12px;
          border-radius:999px;
          background:rgba(15,23,42,.14);
          filter:blur(4px);
          position:absolute;
          bottom:-7px;
        }

        .robot-head{
          width:60px;
          height:52px;
          border-radius:20px;
          background:linear-gradient(180deg, #f9fbff, #dfe7f3);
          border:1px solid #d8e1ef;
          display:grid;
          place-items:center;
          box-shadow:0 12px 18px rgba(15,23,42,.12);
          position:relative;
          z-index:3;
        }

        .robot-antenna{
          position:absolute;
          top:-7px;
          width:12px;
          height:12px;
          border-radius:999px;
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          box-shadow:0 0 0 4px rgba(16,110,190,.10);
        }

        .robot-face{
          width:46px;
          height:30px;
          border-radius:12px;
          background:linear-gradient(180deg, #102031, #143248);
          position:relative;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:8px;
          box-shadow:inset 0 -4px 8px rgba(0,0,0,.20);
        }

        .robot-eye{
          width:7px;
          height:7px;
          border-radius:999px;
          background:#54f0ff;
          box-shadow:0 0 10px rgba(84,240,255,.8);
          animation:eyeBlink 4s infinite;
        }

        .robot-mouth{
          position:absolute;
          bottom:5px;
          width:12px;
          height:4px;
          border-radius:999px;
          background:#54f0ff;
          opacity:.95;
          box-shadow:0 0 8px rgba(84,240,255,.7);
        }

        .robot-neck{
          width:14px;
          height:10px;
          background:linear-gradient(180deg, #edf3fb, #dbe4f1);
          border-left:1px solid #d8e1ef;
          border-right:1px solid #d8e1ef;
          margin-top:-1px;
          z-index:2;
        }

        .robot-body{
          position:relative;
          margin-top:-2px;
          width:88px;
          height:68px;
          display:grid;
          place-items:center;
        }

        .robot-torso{
          width:56px;
          height:60px;
          border-radius:18px 18px 22px 22px;
          background:linear-gradient(180deg, #f8fbff, #dfe7f3);
          border:1px solid #d8e1ef;
          box-shadow:0 12px 18px rgba(15,23,42,.08);
          position:relative;
          z-index:2;
          display:grid;
          place-items:center;
        }

        .robot-core{
          width:14px;
          height:14px;
          border-radius:999px;
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          box-shadow:0 0 0 5px rgba(16,110,190,.08);
        }

        .robot-arm{
          position:absolute;
          top:10px;
          width:16px;
          height:42px;
          border-radius:18px;
          background:linear-gradient(180deg, #f8fbff, #dde6f3);
          border:1px solid #d8e1ef;
          z-index:1;
        }

        .robot-arm.left{
          left:9px;
          transform:rotate(14deg);
          animation:waveLeft 3.2s ease-in-out infinite;
          transform-origin:top center;
        }

        .robot-arm.right{
          right:9px;
          transform:rotate(-14deg);
        }

        @keyframes robotBob{
          0%,100%{ transform:translateY(0); }
          50%{ transform:translateY(-8px); }
        }

        @keyframes glowPulse{
          0%,100%{ transform:scale(1); opacity:.75; }
          50%{ transform:scale(1.08); opacity:1; }
        }

        @keyframes ringPulse{
          0%{ transform:scale(.92); opacity:.35; }
          70%{ transform:scale(1.12); opacity:0; }
          100%{ transform:scale(1.12); opacity:0; }
        }

        @keyframes badgeBounce{
          0%,100%{ transform:translateY(0); }
          50%{ transform:translateY(-3px); }
        }

        @keyframes waveLeft{
          0%,100%{ transform:rotate(14deg); }
          50%{ transform:rotate(28deg); }
        }

        @keyframes labelFloat{
          0%,100%{ transform:translateY(0); }
          50%{ transform:translateY(-3px); }
        }

        @keyframes eyeBlink{
          0%,46%,50%,54%,100%{ transform:scaleY(1); }
          48%,52%{ transform:scaleY(.15); }
        }

        @media (max-width:768px){
          .robot-launcher{
            right:18px;
            bottom:18px;
            width:96px;
            height:96px;
          }

          .robot-launcher-wrap{
            width:96px;
            height:96px;
          }

          .robot-launcher-glow{
            width:80px;
            height:80px;
          }

          .robot-launcher-ring{
            width:88px;
            height:88px;
          }

          .robot-launcher-label{
            display:none;
          }

          .robot-wrap-mini{
            width:76px;
          }

          .robot-head{
            width:54px;
            height:46px;
          }

          .robot-body{
            width:76px;
            height:60px;
          }

          .robot-torso{
            width:48px;
            height:54px;
          }
        }
      `}</style>

      <div className="robot-launcher-label">
        Need assistance?
        <span> SITA AI Assistant</span>
      </div>

      <button
        className="robot-launcher"
        onClick={handleOpenChat}
        aria-label="Open SITA AI Assistant"
        title="Open SITA AI Assistant"
        type="button"
      >
        <div className="robot-launcher-wrap">
          <div className="robot-launcher-glow" />
          <div className="robot-launcher-ring" />

          <div className="robot-wrap-mini" aria-hidden="true">
            <div className="robot-shadow" />
            <div className="robot-head">
              <div className="robot-antenna" />
              <div className="robot-face">
                <span className="robot-eye" />
                <span className="robot-eye" />
                <span className="robot-mouth" />
              </div>
            </div>

            <div className="robot-neck" />

            <div className="robot-body">
              <div className="robot-arm left" />
              <div className="robot-arm right" />
              <div className="robot-torso">
                <div className="robot-core" />
              </div>
            </div>
          </div>

          <div className="robot-launcher-badge">Thuso</div>
        </div>
      </button>
    </>
  );
}