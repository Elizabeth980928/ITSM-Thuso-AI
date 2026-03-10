import { useEffect, useMemo, useRef, useState } from "react";
import sitaLogo from "./assets/sita-logo.jpg";

const API_URL = "http://127.0.0.1:8000/chat";

const roles = [{ value: "general", label: "General", icon: "👤" }];

const starterPrompts = [
  "How do I log an incident?",
  "I need help with password reset",
  "Take me through a service request",
  "Troubleshoot application access",
];

function RobotIllustration() {
  return (
    <div className="robot-wrap" aria-hidden="true">
      <div className="robot-shadow" />
      <div className="robot-head">
        <div className="robot-antenna" />
        <div className="robot-face">
          <span className="robot-eye left" />
          <span className="robot-eye right" />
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
  );
}

export default function App() {
  const [sessionId] = useState("web");
  const [role, setRole] = useState("general");
  const [usePdfs, setUsePdfs] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const [activeChatId, setActiveChatId] = useState("1");
  const [showWelcome, setShowWelcome] = useState(true);

  const [recentChats, setRecentChats] = useState([
    { id: "1", title: "New conversation" },
    { id: "2", title: "Password reset guidance" },
    { id: "6", title: "VPN troubleshooting" },
    { id: "7", title: "User onboarding support" },
  ]);

  const [log, setLog] = useState([
    {
      who: "Assistant",
      text: "Hello — I’m your ITSM AI Assistant. Ask about incidents, requests, SOP steps, troubleshooting, or escalation.",
      ts: new Date().toISOString(),
    },
  ]);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const welcomeRef = useRef(null);

  const roleMeta = useMemo(() => roles.find((r) => r.value === role) ?? roles[0], [role]);
  const canSend = msg.trim().length > 0 && !loading;

  function focusComposer() {
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function scrollToBottom() {
    requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    });
  }

  useEffect(() => {
    scrollToBottom();
  }, [log.length, loading]);

  async function send(messageOverride) {
    const raw = typeof messageOverride === "string" ? messageOverride : msg;
    const userMsg = raw.trim();
    if (!userMsg || loading) return;

    setShowWelcome(false);
    setMsg("");
    setLog((l) => [...l, { who: "You", text: userMsg, ts: new Date().toISOString() }]);
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-API-Key": "dev-key" },
        body: JSON.stringify({ session_id: sessionId, role, message: userMsg, use_pdfs: usePdfs }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLog((l) => [
          ...l,
          {
            who: "System",
            text: data?.detail ?? "Request failed. Check backend logs.",
            ts: new Date().toISOString(),
          },
        ]);
      } else {
        setLog((l) => [
          ...l,
          {
            who: "Assistant",
            text: data?.answer ?? "No answer returned.",
            ts: new Date().toISOString(),
          },
        ]);
      }
    } catch (err) {
      setLog((l) => [
        ...l,
        {
          who: "System",
          text: "Backend not reachable. Is your server running on http://127.0.0.1:8000 ?",
          ts: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
      focusComposer();
      scrollToBottom();
    }
  }

  function startNewChat() {
    const id = String(Date.now());
    setActiveChatId(id);
    setRecentChats((prev) => [{ id, title: "New conversation" }, ...prev]);

    setShowWelcome(true);
    setMsg("");
    setLog([
      {
        who: "Assistant",
        text: "Welcome 👋 Choose a prompt below or type your own question to continue.",
        ts: new Date().toISOString(),
      },
    ]);

    requestAnimationFrame(() => {
      welcomeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      focusComposer();
    });
  }

  function selectChat(id) {
    setActiveChatId(id);
    setShowWelcome(true);
    setMsg("");
    setLog([
      {
        who: "Assistant",
text: "Welcome back 👋 Choose a prompt or type your next question.",        ts: new Date().toISOString(),
      },
    ]);

    requestAnimationFrame(() => {
      welcomeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      focusComposer();
    });
  }

  function choosePrompt(prompt) {
    setMsg(prompt);
    focusComposer();
  }

  function openPromptAndSend(prompt) {
    setMsg(prompt);
    send(prompt);
  }

  return (
    <div className="page">
      <style>{`
        :root{
          --sita-blue:#0B3A6E;
          --sita-blue-2:#0B5CAB;
          --sita-blue-3:#106EBE;
          --sita-teal:#0E6A78;
          --sita-green:#00A36C;

          --ink:#1f1f1f;
          --muted:#605e5c;

          --line:#edebe9;
          --soft:#f3f2f1;
          --white:#ffffff;

          --panel-bg:rgba(255,255,255,.92);
          --shadow:0 8px 24px rgba(0,0,0,.10);
        }

        *{ box-sizing:border-box; }

        html, body, #root{
          min-height:100%;
          width:100%;
          margin:0;
        }

        body{
          margin:0;
          font-family:
            "Segoe UI",
            "Segoe UI Variable Text",
            "Segoe UI Variable",
            -apple-system,
            BlinkMacSystemFont,
            Roboto,
            Arial,
            sans-serif;
          -webkit-font-smoothing:antialiased;
          -moz-osx-font-smoothing:grayscale;
          background:transparent;
          color:var(--ink);
        }

        .page{
  min-height:100vh;
  width:100%;
  padding:22px;
  display:flex;
  flex-direction:column;
  gap:18px;

  background:
    radial-gradient(circle at 18% 8%, rgba(16,110,190,0.16) 0%, transparent 30%),
    radial-gradient(circle at 82% 14%, rgba(11,92,171,0.12) 0%, transparent 26%),
    radial-gradient(circle at 50% 100%, rgba(0,163,108,0.14) 0%, transparent 34%),
    linear-gradient(
      180deg,
      #dff0ff 0%,
      #cfe8ff 20%,
      #dff1ff 48%,
      #e8f7f4 74%,
      #d8f3e8 100%
    );

  background-repeat:no-repeat;
  background-size:cover;
}

        .app-shell{
          width:100%;
          max-width:1320px;
          margin:0 auto;
          display:grid;
          grid-template-columns:300px 1fr;
          gap:18px;
          align-items:stretch;
          flex:1;
        }

        .panel{
  background:rgba(255,255,255,0.94);
  border:1px solid rgba(255,255,255,0.7);
  backdrop-filter:blur(12px);
  box-shadow:0 10px 30px rgba(0,0,0,.08);
  border-radius:20px;
}

        .sidebar,
        .main-panel{
          min-height:820px;
          display:flex;
          flex-direction:column;
          overflow:hidden;
        }

        .sidebar{
          background:
            linear-gradient(180deg, rgba(255,255,255,.96), rgba(250,252,255,.94));
        }

        .sidebar-top{
          padding:18px;
          border-bottom:1px solid var(--line);
          background:
            linear-gradient(180deg, rgba(16,110,190,.08), rgba(16,110,190,0));
        }

        .brand-row{
          display:flex;
          align-items:center;
          gap:12px;
          margin-bottom:14px;
        }

        .brand-logo{
          width:52px;
          height:52px;
          border-radius:14px;
          overflow:hidden;
          display:grid;
          place-items:center;
          background:#fff;
          border:1px solid var(--line);
        }

        .brand-logo img{
          width:92%;
          height:92%;
          object-fit:contain;
        }

        .brand-title{
          margin:0;
          font-size:19px;
          line-height:1.2;
          font-weight:600;
          color:#0f3b6d;
          letter-spacing:0;
        }

        .brand-sub{
          margin:4px 0 0;
          font-size:13px;
          line-height:1.4;
          color:var(--muted);
          font-weight:400;
        }

        .new-chat-btn{
          width:100%;
          border:none;
          border-radius:12px;
          padding:12px 14px;
          color:#fff;
          font-weight:600;
          font-size:14px;
          cursor:pointer;
          background:linear-gradient(135deg, #106ebe, #0b5cab);
          box-shadow:0 8px 18px rgba(16,110,190,.22);
          transition:transform .15s ease, filter .15s ease;
          position:relative;
          overflow:hidden;
          font-family:inherit;
        }

        .btn-hover{ transition:transform .15s ease, filter .15s ease; }
        .btn-hover:hover{ transform:translateY(-1px); filter:saturate(1.03); }
        .btn-hover:active{ transform:translateY(0); }

        .shine::after{
          content:"";
          position:absolute;
          inset:-2px;
          background:linear-gradient(120deg, transparent 0%, rgba(255,255,255,.22) 45%, transparent 60%);
          transform:translateX(-130%);
          transition:transform .55s ease;
          pointer-events:none;
        }

        .shine:hover::after{ transform:translateX(130%); }

        .sidebar-body{
          padding:16px 14px 14px;
          overflow:auto;
          flex:1;
        }

        .side-label{
          margin:0 0 10px;
          font-size:12px;
          font-weight:600;
          text-transform:uppercase;
          letter-spacing:.04em;
          color:#605e5c;
        }

        .chat-list{
          display:flex;
          flex-direction:column;
          gap:8px;
        }

        .chat-item{
          border:1px solid var(--line);
          background:rgba(255,255,255,.92);
          border-radius:12px;
          padding:10px 12px;
          cursor:pointer;
          transition:.15s ease;
        }

        .chat-item:hover{
          border-color:rgba(16,110,190,.26);
          background:rgba(16,110,190,.05);
        }

        .chat-item.active{
          border-color:rgba(16,110,190,.34);
          background:linear-gradient(135deg, rgba(16,110,190,.10), rgba(14,106,120,.06));
        }

        .chat-item-title{
          margin:0;
          font-size:14px;
          line-height:1.35;
          font-weight:600;
          color:var(--ink);
        }

        .sidebar-footer{
          padding:14px;
          border-top:1px solid var(--line);
          display:grid;
          gap:10px;
          background:rgba(255,255,255,.80);
        }

        .control,
        .pdf-toggle{
          width:100%;
          border:1px solid #d1d1d1;
          border-radius:10px;
          background:#fff;
          padding:11px 12px;
          font-size:14px;
          color:var(--ink);
          font-family:inherit;
        }

        .pdf-toggle{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          font-weight:600;
        }

        .side-links{
          display:grid;
          gap:10px;
          margin-top:4px;
        }
 
        .side-link{
          display:flex;
          align-items:center;
          gap:10px;
          font-size:13.5px;
          color:var(--muted);
          font-weight:500;
          user-select:none;
        }

        .main-panel{
          background:rgba(255,255,255,.90);
        }

        .main-header{
          padding:18px 20px;
          border-bottom:1px solid var(--line);
          display:flex;
          justify-content:space-between;
          gap:14px;
          align-items:center;
          flex-wrap:wrap;
          background:
            linear-gradient(180deg, rgba(16,110,190,.08), rgba(16,110,190,0));
        }

        .main-title{
          font-size:18px;
          font-weight:600;
          color:#201f1e;
          margin:0;
          line-height:1.3;
        }

        .main-subtitle{
          margin:4px 0 0;
          font-size:13px;
          color:var(--muted);
          line-height:1.4;
        }

        .header-tools{
          display:flex;
          gap:10px;
          align-items:center;
        }

        .guest-pill{
          border:1px solid var(--line);
          background:#fff;
          border-radius:999px;
          padding:7px 12px;
          display:flex;
          align-items:center;
          gap:8px;
          font-size:13px;
          font-weight:500;
          color:var(--muted);
        }

        .guest-avatar{
          width:26px;
          height:26px;
          border-radius:999px;
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          color:#fff;
          display:grid;
          place-items:center;
          font-size:11px;
          font-weight:600;
        }

       .welcome-card{
  margin:18px 18px 0;
  border-radius:16px;
  border:1px solid rgba(255,255,255,.35);
  background:linear-gradient(135deg, #0f78c9, #2f8fd8 55%, #22a183 100%);
  color:#fff;
  padding:24px;
  display:grid;
  grid-template-columns:170px 1fr;
  gap:18px;
  align-items:center;
  min-height:184px;
  box-shadow:0 12px 28px rgba(16,110,190,.14);
}

        .welcome-title{
          font-size:20px;
          line-height:1.25;
          margin:0;
          font-weight:600;
          color:#fff;
          letter-spacing:0;
        }

        .welcome-sub{
          margin:8px 0 0;
          font-size:14px;
          color:rgba(255,255,255,.90);
          line-height:1.6;
          font-weight:400;
        }

        .prompt-grid{
          margin:18px;
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:12px;
        }

        .prompt-card{
          border:1px solid var(--line);
          background:#fff;
          border-radius:12px;
          padding:14px;
          cursor:pointer;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:10px;
          transition:.15s ease;
          text-align:left;
          box-shadow:0 4px 12px rgba(0,0,0,.04);
          font-family:inherit;
        }

        .prompt-card.active-prompt{
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          color:#fff;
          border-color:transparent;
          box-shadow:0 12px 24px rgba(16,110,190,.18);
        }

        .prompt-card:not(.active-prompt):hover{
          border-color:rgba(16,110,190,.24);
          background:rgba(16,110,190,.04);
        }

        .prompt-text{
          font-size:14px;
          font-weight:600;
          line-height:1.45;
        }

        .chat-area{
          margin:0 18px;
          border:1px solid var(--line);
          border-radius:16px;
          background:
            linear-gradient(180deg, rgba(255,255,255,.94), rgba(248,250,253,.96));
          height:300px;
          overflow:auto;
          padding:16px;
        }

        .msg-row{
          display:flex;
          margin-bottom:12px;
        }

        .msg-row.user{
          justify-content:flex-end;
        }

        .msg-wrap{
          max-width:76%;
        }

        .msg-who{
          font-size:12px;
          color:#605e5c;
          font-weight:600;
          margin-bottom:6px;
        }

        .msg-bubble{
          border-radius:14px;
          padding:12px 14px;
          font-size:14px;
          line-height:1.6;
          border:1px solid var(--line);
          background:#fff;
          color:var(--ink);
          box-shadow:0 4px 12px rgba(0,0,0,.04);
          white-space:pre-wrap;
          word-break:break-word;
          font-weight:400;
        }

        .msg-row.user .msg-bubble{
          background:linear-gradient(135deg, rgba(16,110,190,.15), rgba(14,106,120,.10));
          border-color:rgba(16,110,190,.16);
        }

        .typing{
          display:inline-flex;
          align-items:center;
          gap:8px;
          border:1px solid var(--line);
          background:#fff;
          color:var(--muted);
          border-radius:14px;
          padding:10px 12px;
          font-size:14px;
          font-weight:500;
        }

        .dot{
          width:8px;
          height:8px;
          border-radius:999px;
          background:var(--sita-teal);
          animation:pulse 1.1s ease-in-out infinite;
        }

        .composer{
          margin:16px 18px 18px;
          display:grid;
          grid-template-columns:28px 1fr 46px;
          gap:10px;
          align-items:center;
        }

        .attach-btn{
          width:28px;
          height:28px;
          display:grid;
          place-items:center;
          color:var(--muted);
          font-size:18px;
          user-select:none;
        }

        .input-wrap{
          border:1px solid #d1d1d1;
          background:#fff;
          border-radius:12px;
          padding:0 12px;
          height:46px;
          display:flex;
          align-items:center;
          box-shadow:0 4px 10px rgba(0,0,0,.03);
        }

        .composer-input{
          width:100%;
          border:none;
          outline:none;
          background:transparent;
          font-size:14px;
          color:var(--ink);
          font-family:inherit;
          font-weight:400;
        }

        .composer-input::placeholder{
          color:#8a8886;
        }

        .primary-send{
          width:46px;
          height:46px;
          border-radius:12px;
          border:none;
          cursor:pointer;
          color:#fff;
          font-weight:700;
          background:linear-gradient(135deg, #106ebe, #0b5cab);
          box-shadow:0 10px 18px rgba(16,110,190,.18);
          position:relative;
          overflow:hidden;
          font-family:inherit;
        }

        .primary-send:disabled{
          opacity:.55;
          cursor:not-allowed;
        }

        .promo-row{
          margin:0 18px 18px;
          display:flex;
          justify-content:flex-start;
        }

        .promo-btn{
          border:none;
          border-radius:12px;
          padding:10px 14px;
          color:#fff;
          font-weight:600;
          font-size:14px;
          cursor:pointer;
          background:linear-gradient(135deg, #106ebe, #0b5cab);
          box-shadow:0 10px 18px rgba(16,110,190,.16);
          position:relative;
          overflow:hidden;
          width:220px;
          max-width:100%;
          font-family:inherit;
        }

        .robot-wrap{
          width:150px;
          margin:0 auto;
          position:relative;
          display:grid;
          place-items:center;
        }

        .robot-shadow{
          width:95px;
          height:18px;
          border-radius:999px;
          background:rgba(15,23,42,.12);
          filter:blur(4px);
          position:absolute;
          bottom:-10px;
        }

        .robot-head{
          width:96px;
          height:84px;
          border-radius:30px;
          background:linear-gradient(180deg, #f9fbff, #dfe7f3);
          border:1px solid #d8e1ef;
          display:grid;
          place-items:center;
          box-shadow:0 18px 28px rgba(15,23,42,.10);
          position:relative;
          z-index:3;
        }

        .robot-antenna{
          position:absolute;
          top:-8px;
          width:18px;
          height:18px;
          border-radius:999px;
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          box-shadow:0 0 0 4px rgba(16,110,190,.10);
        }

        .robot-face{
          width:76px;
          height:46px;
          border-radius:18px;
          background:linear-gradient(180deg, #102031, #143248);
          position:relative;
          display:flex;
          align-items:center;
          justify-content:center;
          gap:14px;
          box-shadow:inset 0 -6px 12px rgba(0,0,0,.20);
        }

        .robot-eye{
          width:10px;
          height:10px;
          border-radius:999px;
          background:#54f0ff;
          box-shadow:0 0 12px rgba(84,240,255,.8);
        }

        .robot-mouth{
          position:absolute;
          bottom:10px;
          width:20px;
          height:6px;
          border-radius:999px;
          background:#54f0ff;
          opacity:.9;
          box-shadow:0 0 10px rgba(84,240,255,.7);
        }

        .robot-neck{
          width:22px;
          height:14px;
          background:linear-gradient(180deg, #edf3fb, #dbe4f1);
          border-left:1px solid #d8e1ef;
          border-right:1px solid #d8e1ef;
          margin-top:-2px;
          z-index:2;
        }

        .robot-body{
          position:relative;
          margin-top:-2px;
          width:140px;
          height:120px;
          display:grid;
          place-items:center;
        }

        .robot-torso{
          width:88px;
          height:96px;
          border-radius:30px 30px 34px 34px;
          background:linear-gradient(180deg, #f8fbff, #dfe7f3);
          border:1px solid #d8e1ef;
          box-shadow:0 16px 24px rgba(15,23,42,.08);
          position:relative;
          z-index:2;
          display:grid;
          place-items:center;
        }

        .robot-core{
          width:20px;
          height:20px;
          border-radius:999px;
          background:linear-gradient(135deg, #106ebe, #0e6a78);
          box-shadow:0 0 0 6px rgba(16,110,190,.08);
        }

        .robot-arm{
          position:absolute;
          top:18px;
          width:28px;
          height:76px;
          border-radius:18px;
          background:linear-gradient(180deg, #f8fbff, #dde6f3);
          border:1px solid #d8e1ef;
          z-index:1;
        }

        .robot-arm.left{ left:12px; transform:rotate(14deg); }
        .robot-arm.right{ right:12px; transform:rotate(-14deg); }

        @keyframes pulse{
          0%,100%{ transform:scale(1); opacity:.85; }
          50%{ transform:scale(1.18); opacity:1; }
        }

      .footer{
  width:100%;
  max-width:1320px;
  margin:0 auto;
  border-radius:18px;
  padding:18px 20px;
  border:1px solid rgba(255,255,255,.45);
  background:linear-gradient(135deg, rgba(15,120,201,.92), rgba(49,145,212,.86), rgba(34,161,131,.78));
  color:rgba(255,255,255,.96);
  box-shadow:0 14px 34px rgba(0,0,0,.10);
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  gap:18px;
  flex-wrap:wrap;
}

        .footer h4{
          margin:0;
          font-size:15px;
          font-weight:600;
          line-height:1.3;
        }

        .footer p{
          margin:8px 0 0;
          font-size:13px;
          line-height:1.55;
          color:rgba(255,255,255,.88);
          font-weight:400;
        }

        .footer a{
          color:rgba(255,255,255,.94);
          text-decoration:none;
          font-size:13px;
          font-weight:500;
        }

        .footer a:hover{
          text-decoration:underline;
        }

        .footer-col{
          min-width:240px;
          flex:1;
        }

        .footer-badges{
          display:flex;
          gap:10px;
          flex-wrap:wrap;
          margin-top:10px;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          gap:8px;
          padding:8px 10px;
          border-radius:999px;
          border:1px solid rgba(255,255,255,.22);
          background:rgba(255,255,255,.10);
          font-size:12.5px;
          font-weight:600;
          color:#fff;
        }

        @media (max-width: 1100px){
          .app-shell{
            grid-template-columns:1fr;
          }

          .sidebar,
          .main-panel{
            min-height:auto;
          }
        }

        @media (max-width: 820px){
          .page{
            padding:14px;
          }

          .welcome-card{
            grid-template-columns:1fr;
          }

          .prompt-grid{
            grid-template-columns:1fr;
          }

          .msg-wrap{
            max-width:88%;
          }

          .composer{
            grid-template-columns:1fr 46px;
          }

          .attach-btn{
            display:none;
          }

          .promo-btn{
            width:100%;
          }
        }
      `}</style>

      <div className="app-shell">
        <aside className="panel sidebar">
          <div className="sidebar-top">
            <div className="brand-row">
              <div className="brand-logo">
                <img src={sitaLogo} alt="SITA" />
              </div>
              <div>
                <p className="brand-title">SITA AI Assistant</p>
                {/* <p className="brand-sub">ITSM guidance • SOP support</p> */}
              </div>
            </div>

            <button className="new-chat-btn shine btn-hover" onClick={startNewChat}>
              + New chat
            </button>
          </div>

          <div className="sidebar-body">
            <p className="side-label">Recent chats</p>

            <div className="chat-list">
              {recentChats.map((chat) => (
                <div
                  key={chat.id}
                  className={`chat-item ${activeChatId === chat.id ? "active" : ""}`}
                  onClick={() => selectChat(chat.id)}
                >
                  <div className="chat-item-title">{chat.title}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-footer">
            <select className="control" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role">
              {roles.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.icon} {r.label}
                </option>
              ))}
            </select>

            <div className="pdf-toggle">
              <span>Use SOP PDFs</span>
              <input
                type="checkbox"
                checked={usePdfs}
                onChange={(e) => setUsePdfs(e.target.checked)}
                style={{ transform: "scale(1.05)" }}
              />
            </div>

            <div className="side-links">
              <div className="side-link">⚙️ Settings</div>
              <div className="side-link">❔ Help</div>
            </div>
          </div>
        </aside>

        <section className="panel main-panel">
          <div className="main-header">
            <div>
              <p className="main-title">Conversation</p>
              <p className="main-subtitle">
                Started {new Date().toLocaleDateString()} • Profile: <b>{roleMeta.label}</b>
              </p>
            </div>

            <div className="header-tools">
              <div className="guest-pill">
                <div className="guest-avatar">G</div>
                <span>Guest</span>
              </div>
            </div>
          </div>

          {showWelcome ? (
            <>
              <div ref={welcomeRef} className="welcome-card">
                <RobotIllustration />

                <div>
                  <h2 className="welcome-title">Let’s get started with ITSM support</h2>
                  <p className="welcome-sub">
                    I can help with incidents, requests, troubleshooting, SOP guidance, and escalation.
                    Choose an option below or type your message to begin.
                  </p>
                </div>
              </div>

              <div className="prompt-grid">
                {starterPrompts.map((prompt, index) => (
                  <button
                    key={prompt}
                    className={`prompt-card ${index === 2 ? "active-prompt" : ""} btn-hover`}
                    onClick={() => choosePrompt(prompt)}
                    type="button"
                  >
                    <span className="prompt-text">{prompt}</span>
                    <span>→</span>
                  </button>
                ))}
              </div>

              <div className="chat-area">
                {log.map((m, i) => (
                  <div key={i} className={`msg-row ${m.who === "You" ? "user" : ""}`}>
                    <div className="msg-wrap">
                      <div className="msg-who">{m.who}</div>
                      <div className="msg-bubble">{m.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="composer">
                <div className="attach-btn">📎</div>

                <div className="input-wrap">
                  <input
                    ref={inputRef}
                    className="composer-input"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder="Type your message or choose a prompt above"
                    aria-label="Message"
                  />
                </div>

                <button className="primary-send shine btn-hover" onClick={() => send()} disabled={!canSend} title="Send">
                  ➤
                </button>
              </div>

              <div className="promo-row">
                <button
                  className="promo-btn shine btn-hover"
                  onClick={() => openPromptAndSend("Hi, please help me with ITSM. What can you do?")}
                  type="button"
                >
                  Open Assistant
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="chat-area" ref={scrollRef} style={{ marginTop: 18, height: "580px" }}>
                {log.map((m, i) => (
                  <div key={i} className={`msg-row ${m.who === "You" ? "user" : ""}`}>
                    <div className="msg-wrap">
                      <div className="msg-who">{m.who}</div>
                      <div className="msg-bubble">{m.text}</div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="msg-row">
                    <div className="msg-wrap">
                      <div className="msg-who">Assistant</div>
                      <div className="typing">
                        <span className="dot" />
                        Thinking…
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="composer">
                <div className="attach-btn">📎</div>

                <div className="input-wrap">
                  <input
                    ref={inputRef}
                    className="composer-input"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder="Type your message"
                    aria-label="Message"
                  />
                </div>

                <button className="primary-send shine btn-hover" onClick={() => send()} disabled={!canSend} title="Send">
                  ➤
                </button>
              </div>
            </>
          )}
        </section>
      </div>

      <footer className="footer" role="contentinfo">
        <div className="footer-col">
          <h4>SITA ITSM AI Assistant</h4>
          {/* <p>
            Front-end prototype UI for ITSM guidance, SOP assistance, and support workflows.
            Styled closer to the SITA SharePoint experience.
          </p> */}
          {/* <div className="footer-badges">
            <span className="badge">🔒 Secure UI</span>
            <span className="badge">⚡ Fast Assist</span>
            <span className="badge">📘 SOP Mode</span>
          </div> */}
        </div>

        <div className="footer-col">
          <h4>Quick links</h4>
          <p style={{ display: "grid", gap: 8, marginTop: 10 }}>
            <a href="#top" onClick={(e) => e.preventDefault()}>
              Home
            </a>
            <a
              href="#new"
              onClick={(e) => {
                e.preventDefault();
                startNewChat();
              }}
            >
              Start new chat
            </a>
            <a href="#help" onClick={(e) => e.preventDefault()}>
              Help / Support
            </a>
          </p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>
            Service Desk • Mon–Fri 08:00–17:00
            <br />
            Email: support@sita.co.za
            <br />
           SITA 2026
          </p>
        </div>
      </footer>
    </div>
  );
}