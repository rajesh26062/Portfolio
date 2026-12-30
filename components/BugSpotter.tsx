"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw, ScanLine, ArrowUpRight } from "lucide-react";

const unitPrice = 400;

export default function BugSpotter() {
  const [quantity, setQuantity] = useState(2);
  const [scanned, setScanned] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [report, setReport] = useState(false);
  const primary = useRef<HTMLButtonElement>(null);
  const expected = unitPrice * quantity;
  const observed = fixed ? expected : unitPrice;
  const defect = scanned && expected !== observed;

  function reset() {
    setQuantity(2);
    setScanned(false);
    setFixed(false);
    setReport(false);
    primary.current?.focus();
  }

  return (
    <div className="scanner">
      <p>Test a sample checkout with free shipping and no tax.</p>
      <div className="quantity" role="group" aria-label="Quantity">
        Quantity
        <span>{[1, 2, 3].map(value => (
          <button type="button" key={value} aria-pressed={value === quantity} onClick={() => {
            setQuantity(value);
            setScanned(false);
            setFixed(false);
            setReport(false);
          }}>{value}</button>
        ))}</span>
      </div>
      <div className="receipt" data-scanned={scanned} data-fixed={scanned && !defect}>
        <div><span>USB hub × {quantity}</span><span>₹{unitPrice} each</span></div>
        <div><strong>Order total</strong><strong>₹{observed}</strong></div>
      </div>
      <p role="status" aria-atomic="true">
        {fixed ? "Retest passed in this simulation. The total is now ₹" + expected + "." :
          defect ? "Defect found. Expected ₹" + expected + ", displayed ₹" + observed + "." :
          scanned ? "One hub costs ₹400. Try a larger quantity to check the calculation." :
          "Simulation · Ready to inspect"}
      </p>
      <div className="button-row">
        <button type="button" ref={primary} className="button button-primary" onClick={() => {
          if (scanned && !defect) reset();
          else if (scanned) setFixed(true);
          else setScanned(true);
        }}>
          <ScanLine size={18} aria-hidden />{defect ? "Fix & retest" : scanned ? "Reset" : "Scan order"}
        </button>
        {defect && <button type="button" className="button button-secondary" onClick={reset}><RotateCcw size={16} aria-hidden />Reset</button>}
      </div>
      {(defect || fixed) && <>
        <button type="button" className="text-link" aria-expanded={report} onClick={() => setReport(!report)}>
          {report ? "Hide" : "Read"} defect report {report ? "−" : "+"}
        </button>
        {report && <div className="defect">
          <p>The checkout displays the unit price when the quantity changes. Multiply price by quantity and retest with one and two items.</p>
          <p>This example is fictional. For real API checks, see the separate catalog case study.</p>
          <Link className="text-link" href="/work/product-catalog-service-proxy">Product Catalog <ArrowUpRight size={16} aria-hidden /></Link>
        </div>}
      </>}
    </div>
  );
}
