"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Gamepad2, MoveRight, Pause, Play, Plus, X } from "lucide-react";

const Scanner = dynamic(() => import("./BugSpotter").catch(() => ({
  default: () => <p>Couldn’t load the scanner. <Link className="text-link" href="/work">Browse case studies</Link></p>,
})), { loading: () => <p role="status">Loading the scanner…</p> });

const stations = [
  { name: "Test bench", x: 50, y: 63, action: "", href: "", info: "" },
  { name: "Evidence terminal", x: 22, y: 18, action: "View work", href: "/work", info: "Follow three projects from the risks I identified to the checks, CI runs and documented limits." },
  { name: "Dev workbench", x: 78, y: 18, action: "See services", href: "/services", info: "Explore how I test workflows and APIs, report defects and build responsive websites." },
  { name: "Career archive", x: 17, y: 63, action: "About me", href: "/about", info: "Read about my experience at Zencommerce India and Word Publishing, my QA approach and the tools I use." },
  { name: "Creator studio", x: 83, y: 63, action: "Visit Rajesh Talks", href: "/rajesh-talks", info: "Step into the creator side of my work with Rajesh Talks on Instagram, YouTube and Threads." },
  { name: "Comms console", x: 50, y: 86, action: "Get in touch", href: "/contact", info: "Have a role or project in mind? Find my email, professional profiles and freelance contact options." },
];

function Scene({ active, onPick, failed, onFailure, still }: {
  active?: number;
  onPick: (index: number) => void;
  failed: boolean;
  onFailure: () => void;
  still: boolean;
}) {
  const world = useRef<HTMLDivElement>(null);
  function move(x: number, y: number) {
    const style = world.current?.style;
    style?.setProperty("--dx", x + "px");
    style?.setProperty("--dy", y + "px");
  }

  function track(event: PointerEvent<HTMLDivElement>) {
    if (still || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    move(((event.clientX - box.x) / box.width - .5) * 19, ((event.clientY - box.y) / box.height - .5) * 14);
  }

  return (
    <div className="scene" ref={world} onPointerMove={track} onPointerLeave={() => move(0, 0)}>
      {!failed && <>
        <div className="world" data-stop={active}>
          <Image unoptimized loading="eager" src="/lab.svg" alt="" width={900} height={720} onError={onFailure} />
          <div className="companion">
            <Image unoptimized loading="eager" src="/companion.svg" alt="" width={340} height={340} onError={onFailure} />
          </div>
        </div>
        {stations.map(({ name, x, y }, i) =>
          <button type="button" key={name} className="pin" aria-label={name}
            // In the dialog the labelled station list supplies the same controls.
            tabIndex={active === undefined ? 0 : -1}
            aria-pressed={active === undefined ? undefined : active === i}
            aria-haspopup={active === undefined ? "dialog" : undefined}
            onClick={() => onPick(i)} style={{ left: x + "%", top: y + "%" }}>
            <Plus size={15} aria-hidden /><span>{name}</span>
          </button>)}
      </>}
      {failed && <div className="scene-fallback"><Gamepad2 size={44} aria-hidden />QA Lab · Station list</div>}
    </div>
  );
}

export default function Lab() {
  const modal = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const [still, setStill] = useState(false);
  const options = { failed, onFailure: () => setFailed(true), still };
  const selected = stations[active ?? 0];

  function explore(index: number) {
    setActive(index);
    modal.current?.showModal();
  }

  return (
    <div className="lab" data-still={still}>
      <Scene {...options} onPick={explore} />
      <div className="scene-tools">
        <button type="button" className="explore" onClick={() => explore(0)} aria-haspopup="dialog">
          <Gamepad2 size={21} aria-hidden />Explore Lab<MoveRight size={17} aria-hidden />
        </button>
        <button type="button" className="motion-toggle" aria-pressed={still} aria-label="Static lab" title={still ? "Enable motion" : "Skip intro and pause motion"} onClick={() => setStill(!still)}>
          {still ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
        </button>
      </div>
      <dialog ref={modal} aria-labelledby="lab-title" onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target as Element).closest("a")) modal.current?.close();
        }}>
        <div className="explorer">
          <header>
            <h2 id="lab-title"><Gamepad2 size={24} aria-hidden />Rajesh’s QA Lab</h2>
            <button type="button" className="exit" onClick={() => modal.current?.close()}><X size={19} aria-hidden /> Exit lab</button>
          </header>
          {active !== null && <div className="tour">
            <div>
              {!failed && <Scene {...options} active={active} onPick={setActive} />}
              <div className="station-list" role="group" aria-label="Choose a station" onKeyDown={event => {
                if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
                event.preventDefault();
                const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
                const index = buttons.indexOf(event.target as HTMLButtonElement);
                const next = (index + (event.key === "ArrowLeft" ? -1 : 1) + buttons.length) % buttons.length;
                buttons[next].focus();
                setActive(next);
              }}>
                {stations.map(({name}, i) => <button type="button" aria-pressed={active === i} key={name} onClick={() => setActive(i)}>{name}</button>)}
              </div>
            </div>
            <div className="station-detail">
              <p className="eyebrow">{active === 0 ? "Visitor simulation" : "Explore the portfolio"}</p>
              <h3 aria-live="polite" aria-atomic="true">{selected.name}</h3>
              {active === 0 ? <Scanner /> : <>
                <p>{selected.info}</p>
                <Link className="button button-primary" href={selected.href}>{selected.action}<ArrowUpRight size={17} aria-hidden /></Link>
              </>}
            </div>
          </div>}
        </div>
      </dialog>
    </div>
  );
}
