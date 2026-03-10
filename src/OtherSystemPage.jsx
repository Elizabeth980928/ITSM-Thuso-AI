import React from "react";
import FloatingRobotLauncher from "./FloatingRobotLauncher";

export default function OtherSystemPage() {
  return (
    <>
      <style>{`
        body{
          margin:0;
          font-family:
            "Segoe UI",
            -apple-system,
            BlinkMacSystemFont,
            Roboto,
            Arial,
            sans-serif;
        }

        .system-page{
          min-height:100vh;
          background:
            linear-gradient(
              180deg,
              #eaf3fb 0%,
              #d8eafc 40%,
              #e8f7f2 100%
            );
          display:flex;
          flex-direction:column;
        }

        .system-header{
          height:70px;
          background:#0B3A6E;
          color:white;
          display:flex;
          align-items:center;
          padding:0 24px;
          font-size:18px;
          font-weight:600;
          box-shadow:0 4px 12px rgba(0,0,0,.15);
        }

        .system-content{
          flex:1;
          padding:40px;
          max-width:1100px;
          margin:auto;
        }

        .card{
          background:white;
          border-radius:14px;
          padding:28px;
          box-shadow:0 10px 30px rgba(0,0,0,.08);
          border:1px solid #e6e6e6;
        }

        .card h2{
          margin-top:0;
          color:#0B3A6E;
        }

        .card p{
          line-height:1.6;
          color:#444;
        }
      `}</style>

      <div className="system-page">

        <div className="system-header">
       Dashboard
        </div>

        <div className="system-content">
          <div className="card">
            <h2>Example System Page</h2>

            <p>
              This is a dummy page representing another system where the
              SITA AI Assistant will be embedded.
            </p>

            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi magnam laborum ex ea tempore? Inventore consequatur illo aperiam cumque provident blanditiis eveniet? Cupiditate, quos earum perferendis voluptate vel iste nulla?
            </p>

            <p>
           Lorem ipsum, dolor sit amet consectetur adipisicing elit. Officia provident excepturi, aspernatur dolorum veniam sunt suscipit aperiam exercitationem eligendi odit error! Similique quisquam neque voluptas, a deleniti dolorem dolor obcaecati!
            </p>
          </div>
        </div>

        {/* Floating AI Robot */}
        <FloatingRobotLauncher />

      </div>
    </>
  );
}