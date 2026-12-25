import { useEffect, useRef, useState } from "react";
import { useNavLayer } from "../lib/nav.js";
import { isRtl, makeT } from "./text.js";

// Black out personal data on the photo before anything leaves the device. The covered pixels are really replaced in the exported image.
export default function Redact({ file, lang, onDone, onCancel }) {
  const t = makeT(lang); const cv = useRef(null); const img = useRef(null); const drag = useRef(null); const [boxes, setBoxes] = useState([]); const [ready, setReady] = useState(false);
  useNavLayer(true, onCancel, { depth: 7, modal: true });
  useEffect(() => {
    const url = URL.createObjectURL(file); const im = new Image();
    im.onload = () => { const k = Math.min(1, 2000 / Math.max(im.width, im.height)); cv.current.width = Math.round(im.width * k); cv.current.height = Math.round(im.height * k); img.current = im; setReady(true); };
    im.onerror = () => onDone(file); im.src = url; return () => URL.revokeObjectURL(url);
  }, [file]); // eslint-disable-line react-hooks/exhaustive-deps
  const paint = (list) => { const c = cv.current, g = c?.getContext("2d"); if (!g || !img.current) return; g.drawImage(img.current, 0, 0, c.width, c.height); g.fillStyle = "#000"; list.forEach((b) => g.fillRect(b.x, b.y, b.w, b.h)); };
  useEffect(() => { if (ready) paint(boxes); }, [ready, boxes]);
  const at = (e) => { const r = cv.current.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * cv.current.width, y: ((e.clientY - r.top) / r.height) * cv.current.height }; };
  const box = (a, b) => { const m = cv.current.width * 0.02; return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y) - (Math.abs(a.y - b.y) < m ? m : 0), w: Math.abs(a.x - b.x), h: Math.max(Math.abs(a.y - b.y), m * 2) }; };
  const send = () => { paint(boxes); cv.current.toBlob((b) => b && onDone(new File([b], "scan.jpg", { type: "image/jpeg" })), "image/jpeg", 0.9); };
  return (
    <div className="v2-frame" dir={isRtl(lang) ? "rtl" : "ltr"} role="dialog" aria-modal="true" aria-label={t("rT")}>
      <div className="v2-frame-body"><div className="v2-col"><h2 className="v2-h1">{t("rT")}</h2><p className="v2-sub">{t("rS")}</p>
        <canvas ref={cv} className="v2-redact" aria-label={t("rS")}
          onPointerDown={(e) => { drag.current = at(e); e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current) paint([...boxes, box(drag.current, at(e))]); }}
          onPointerUp={(e) => { if (!drag.current) return; const b = box(drag.current, at(e)); drag.current = null; if (b.w > 8) setBoxes((x) => [...x, b]); else paint(boxes); }} /></div></div>
      <div className="v2-frame-foot"><div className="v2-col"><div className="v2-row two"><button type="button" className="v2-btn ghost" disabled={!boxes.length} onClick={() => setBoxes((b) => b.slice(0, -1))}>{t("rUndo")}</button><button type="button" className="v2-btn ghost" onClick={onCancel}>{t("cancel")}</button></div><button type="button" className="v2-btn" disabled={!ready} onClick={send}>{t("rSend")}</button></div></div>
    </div>
  );
}
