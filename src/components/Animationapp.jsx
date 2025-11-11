import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./AnimationApp.css";

const fieldWidth = 800;
const fieldHeight = 600;
const ballDiameter = 120;

export default function AnimationApp() {
  const ballRef = useRef(null);
  const [running, setRunning] = useState(false);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [goRight, setGoRight] = useState(true);
  const [goDown, setGoDown] = useState(true);
  const [rotation, setRotation] = useState(0);
  const [background, setBackground] = useState({
    image: "none",
    color: "rgb(255, 115, 0)",
    border: "1px solid black",
  });

  const vx = 5;
  const vy = 5;

  const runClicked = () => setRunning((r) => !r);

  const setStyle = (img) => {
    if (img === "none")
      setBackground({
        image: "none",
        color: "rgb(255, 115, 0)",
        border: "1px solid black",
      });
    else
      setBackground({
        image: `url(${img})`,
        color: "transparent",
        border: "none",
      });
  };

  const calculate = () => {
    let newX = x;
    let newY = y;
    let newGoRight = goRight;
    let newGoDown = goDown;
    let newRotation = rotation;

    if (newGoRight) {
      newX += vx;
      if (newX >= fieldWidth - ballDiameter) {
        newGoRight = false;
        newRotation += 360;
      }
    } else {
      newX -= vx;
      if (newX <= 0) {
        newGoRight = true;
        newRotation += 360;
      }
    }

    if (newGoDown) {
      newY += vy;
      if (newY >= fieldHeight - ballDiameter) {
        newGoDown = false;
        newRotation += 360;
      }
    } else {
      newY -= vy;
      if (newY <= 0) {
        newGoDown = true;
        newRotation += 360;
      }
    }

    setX(newX);
    setY(newY);
    setGoRight(newGoRight);
    setGoDown(newGoDown);
    setRotation(newRotation);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (running) calculate();
    }, 25);
    return () => clearInterval(interval);
  });

  // keyboard shortcuts
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === " ") runClicked();
      else if (e.key === "0") setStyle("none");
      else if (e.key === "1") setStyle("/img/basketball.png");
      else if (e.key === "2") setStyle("/img/football.png");
      else if (e.key === "3") setStyle("/img/volleyball.png");
      else if (e.key === "4") setStyle("/img/human.png");
      else if (e.key === "5") setStyle("/img/cartoon.png");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <div className="anim-container">
      <div className="anim-field">
        <div
          ref={ballRef}
          className="anim-ball"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            transform: `rotate(${rotation}deg)`,
            backgroundImage: background.image,
            backgroundColor: background.color,
            border: background.border,
          }}
        ></div>
      </div>

      <div className="anim-control d-flex justify-content-between mt-2">
        <button
          className={`btn ${running ? "btn-warning" : "btn-success"}`}
          onClick={runClicked}
        >
          <span
            className={`bi ${
              running ? "bi-pause-circle" : "bi-play-circle"
            }`}
          ></span>{" "}
          {running ? "Pause" : "Run"}
        </button>

        <div>
          <button className="btn btn-secondary" onClick={() => setStyle("none")}>
            NONE
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setStyle("/img/basketball.png")}
          >
            BASKETBALL
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setStyle("/img/football.png")}
          >
            FOOTBALL
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setStyle("/img/volleyball.png")}
          >
            VOLLEYBALL
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setStyle("/img/human.png")}
          >
            HUMAN
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setStyle("/img/cartoon.png")}
          >
            CARTOON
          </button>
        </div>
      </div>
    </div>
  );
}
