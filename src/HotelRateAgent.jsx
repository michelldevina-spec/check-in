import React, { useState } from "react";
import { Search, MapPin, Users, AlertCircle, Loader2, Building2, BedDouble } from "lucide-react";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Hanken+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

.tariff-root{
  --pine:#16302C; --pine-deep:#0D1F1C; --brass:#C29A55; --brass-bright:#E0C285;
  --paper:#F5F2EA; --paper-2:#FCFBF6; --ink:#1B2522; --stone:#6E7873;
  --line:rgba(27,37,34,0.14);
  font-family:'Hanken Grotesk',system-ui,sans-serif;
  color:var(--ink);
  background:radial-gradient(120% 80% at 50% -10%, #1d3a35 0%, var(--pine) 42%, var(--pine-deep) 100%);
  min-height:100%; width:100%; box-sizing:border-box; padding:0 0 56px;
}
.tariff-root *{box-sizing:border-box;}
.tariff-wrap{max-width:760px;margin:0 auto;padding:0 20px;}

.tariff-head{padding:54px 0 86px;text-align:center;color:var(--paper);}
.tariff-eyebrow{font-size:11px;letter-spacing:0.42em;text-transform:uppercase;color:var(--brass);font-weight:600;margin:0 0 18px;}
.tariff-mark{font-family:'Fraunces',serif;font-weight:600;font-size:clamp(44px,11vw,76px);line-height:0.92;letter-spacing:-0.01em;margin:0;color:var(--paper);}
.tariff-mark em{font-style:italic;font-weight:500;color:var(--brass-bright);}
.tariff-sub{margin:16px 0 0;color:rgba(245,242,234,0.66);font-size:15px;}

.inquiry{background:var(--paper-2);border-radius:16px;margin-top:-58px;padding:26px 24px 24px;box-shadow:0 24px 60px -28px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.6) inset;border:1px solid rgba(255,255,255,0.5);}
.inquiry-title{font-family:'Fraunces',serif;font-size:19px;font-weight:600;margin:0 0 2px;}
.inquiry-hint{margin:0 0 20px;color:var(--stone);font-size:13px;}

.field-grid{display:grid;grid-template-columns:1fr;gap:14px;}
@media(min-width:560px){.field-grid{grid-template-columns:1fr 1fr;}.field-full{grid-column:1 / -1;}}
.field label{display:block;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:var(--stone);font-weight:600;margin:0 0 6px;}
.field-input{display:flex;align-items:center;gap:9px;background:var(--paper);border:1px solid var(--line);border-radius:9px;padding:0 12px;height:46px;transition:border-color .15s, box-shadow .15s;}
.field-input:focus-within{border-color:var(--brass);box-shadow:0 0 0 3px rgba(194,154,85,0.16);}
.field-input svg{color:var(--stone);flex:none;}
.field-input input, .field-input select{border:0;background:transparent;outline:none;width:100%;height:100%;font-family:inherit;font-size:15px;color:var(--ink);}
.field-input select{cursor:pointer;}

.ages{display:flex;flex-wrap:wrap;gap:12px;}
.age-item{display:flex;flex-direction:column;gap:5px;}
.age-item span{font-size:11px;color:var(--stone);font-weight:600;letter-spacing:0.04em;}
.age-input{height:42px;width:104px;}

.go{margin-top:20px;width:100%;height:50px;border:0;cursor:pointer;background:var(--pine);color:var(--paper);border-radius:10px;font-family:inherit;font-size:15px;font-weight:600;letter-spacing:0.02em;display:flex;align-items:center;justify-content:center;gap:9px;transition:background .18s, transform .05s;}
.go:hover{background:#1e423b;}
.go:active{transform:translateY(1px);}
.go:disabled{opacity:0.7;cursor:default;}
.go .spin{animation:tspin 0.9s linear infinite;}
@keyframes tspin{to{transform:rotate(360deg);}}

.results{margin-top:30px;}
.summary{color:var(--paper);text-align:center;margin:0 0 22px;padding:0 6px;}
.summary-city{font-family:'Fraunces',serif;font-size:26px;font-weight:600;margin:0;}
.summary-meta{color:var(--brass);font-size:12px;letter-spacing:0.14em;text-transform:uppercase;margin:6px 0 14px;}
.summary-line{color:rgba(245,242,234,0.78);font-size:14.5px;line-height:1.5;max-width:520px;margin:0 auto;}

.sheet{background:var(--paper-2);border-radius:13px;padding:18px 20px;margin-bottom:12px;box-shadow:0 14px 34px -24px rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.5);}
.sheet-row{display:flex;align-items:baseline;gap:8px;}
.sheet-name{font-family:'Fraunces',serif;font-size:18px;font-weight:600;flex:none;max-width:60%;}
.leader{flex:1 1 auto;border-bottom:1.5px dotted var(--line);transform:translateY(-3px);min-width:14px;}
.sheet-rate{font-family:'Space Mono',monospace;font-weight:700;font-size:18px;color:var(--pine);flex:none;white-space:nowrap;}
.sheet-rate small{font-weight:400;font-size:11px;color:var(--stone);}
.sheet-foot{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap;}
.chip{font-size:10.5px;letter-spacing:0.1em;text-transform:uppercase;font-weight:700;padding:3px 9px;border-radius:999px;}
.chip-budget{background:#E4EDE7;color:#2f5d4e;}
.chip-mid{background:#F0E7D2;color:#8a6a25;}
.chip-luxury{background:#1f1b14;color:var(--brass-bright);}
.avail{font-size:10.5px;letter-spacing:0.08em;text-transform:uppercase;font-weight:700;padding:3px 9px;border-radius:999px;display:inline-flex;align-items:center;gap:5px;}
.avail::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;opacity:0.7;}
.avail-ok{background:#E0EFE3;color:#2f6b46;}
.avail-warn{background:#F6E9CC;color:#8a6320;}
.avail-none{background:#F3DAD3;color:#8c3522;}
.avail-neutral{background:#E7E9E3;color:#5b635d;}
.sheet-area{font-size:13px;color:var(--stone);display:inline-flex;align-items:center;gap:4px;}
.sheet-note{margin:9px 0 0;font-size:13.5px;color:var(--stone);line-height:1.45;}

.disclaimer{color:rgba(245,242,234,0.5);font-size:11.5px;text-align:center;margin:20px auto 0;max-width:480px;line-height:1.5;}

.state{margin-top:30px;background:var(--paper-2);border-radius:13px;padding:24px;display:flex;align-items:center;gap:13px;color:var(--ink);border:1px solid rgba(255,255,255,0.5);}
.state svg{flex:none;}
.state.error{color:#7a2e22;}
.state.error svg{color:#b5482f;}
.loading{margin-top:30px;text-align:center;color:var(--paper);}
.loading-bar{height:2px;width:160px;margin:14px auto 0;border-radius:2px;overflow:hidden;background:rgba(245,242,234,0.18);}
.loading-bar i{display:block;height:100%;width:40%;background:var(--brass);border-radius:2px;animation:tslide 1.1s ease-in-out infinite;}
@keyframes tslide{0%{margin-left:-40%;}100%{margin-left:100%;}}
.empty{text-align:center;color:rgba(245,242,234,0.55);font-size:14px;margin-top:30px;line-height:1.6;}

@media(prefers-reduced-motion:reduce){.go .spin,.loading-bar i{animation:none;}}
`;

function chipClass(cat) {
  const c = (cat || "").toLowerCase();
  if (c.includes("lux")) return "chip chip-luxury";
  if (c.includes("budget")) return "chip chip-budget";
  return "chip chip-mid";
}
function availClass(s) {
  const t = (s || "").toLowerCase();
  if (/(sold|book|full|none|unavail|no rooms)/.test(t)) return "avail avail-none";
  if (/(limit|few|low|last|scarce)/.test(t)) return "avail avail-warn";
  if (/(avail|open|good|plenty|vacan)/.test(t)) return "avail avail-ok";
  return "avail avail-neutral";
}

export default function HotelRateAgent() {
  const [city, setCity] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [childCount, setChildCount] = useState(0);
  const [childAges, setChildAges] = useState([]);
  const [roomType, setRoomType] = useState("Any");
  const [budget, setBudget] = useState("Any");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);
  const [searched, setSearched] = useState("");

  function setKids(n) {
    setChildCount(n);
    setChildAges((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? "8"));
  }
  function setAge(i, val) {
    setChildAges((prev) => {
      const a = [...prev];
      a[i] = val;
      return a;
    });
  }

  async function checkRates() {
    const c = city.trim();
    if (!c) {
      setError("Enter a city to check rates.");
      setData(null);
      return;
    }
    const hotel = hotelName.trim();
    const byHotel = hotel.length > 0;
    setLoading(true);
    setError("");
    setData(null);
    setSearched(byHotel ? hotel : c);

    const parts = [];
    if (checkIn && checkOut) parts.push(`for a stay from ${checkIn} to ${checkOut}`);
    const partyBits = [`${adults} adult(s)`];
    if (childCount > 0) {
      const ages = childAges.map((a) => (a === "0" ? "under 1" : `${a}`)).join(", ");
      partyBits.push(`${childCount} child(ren) aged ${ages}`);
    }
    parts.push(`for ${partyBits.join(" and ")}`);
    if (roomType !== "Any") parts.push(`room type: ${roomType}`);
    if (!byHotel && budget !== "Any") parts.push(`in the ${budget} category`);
    const constraints = " " + parts.join(", ");

    let prompt;
    if (byHotel) {
      prompt =
        `Use web search to find the CURRENT room types, nightly rates, and likely availability for the hotel "${hotel}" in ${c}${constraints}. ` +
        `Return ONLY a JSON object — no preamble, no markdown fences. Use this exact shape:\n` +
        `{"city":string,"hotelName":string,"currency":string,"summary":string (one sentence),` +
        `"rooms":[{"roomType":string,"occupancy":string (e.g. "2 adults, 1 child"),"nightly":string (with currency symbol),"availability":string (short status: "Likely available" / "Limited" / "Often booked out" / "Check directly"),"note":string (max 10 words)}]}\n` +
        `Include up to 6 room types. Rates and availability are indicative estimates from current listings. Keep every field terse.`;
    } else {
      prompt =
        `Use web search to find CURRENT nightly hotel rates AND likely availability in ${c}${constraints}. ` +
        `Return ONLY a JSON object — no preamble, no markdown fences. Use this exact shape:\n` +
        `{"city":string,"currency":string,"summary":string (one sentence on the current price landscape),` +
        `"hotels":[{"name":string,"area":string,"category":"Budget"|"Mid-range"|"Luxury","roomType":string,"nightly":string (with currency symbol),"availability":string (short status: "Likely available" / "Limited" / "Often booked out" / "Check directly"),"note":string (max 10 words)}]}\n` +
        `Include up to 5 real hotels spanning relevant price points. Rates and availability are indicative estimates from current listings. Keep every field terse.`;
    }

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
          tools: [{ type: "web_search_20250305", name: "web_search" }],
        }),
      });
      const json = await res.json();
      const text = (json.content || [])
        .map((b) => (b.type === "text" ? b.text : ""))
        .filter(Boolean)
        .join("\n");
      const start = text.indexOf("{");
      const end = text.lastIndexOf("}");
      if (start === -1 || end === -1) throw new Error("no json");
      const parsed = JSON.parse(text.slice(start, end + 1));
      const list = byHotel ? parsed.rooms : parsed.hotels;
      if (!list || !list.length) throw new Error("empty");
      parsed._byHotel = byHotel;
      setData(parsed);
    } catch (e) {
      setError(
        `Couldn't read the rates for ${byHotel ? hotel : c}. Try a more specific name, or check again in a moment.`
      );
    } finally {
      setLoading(false);
    }
  }

  function onKey(e) {
    if (e.key === "Enter") checkRates();
  }

  const stayLabel = checkIn && checkOut ? `${checkIn} → ${checkOut}` : "Flexible dates";
  const adultsN = Number(adults);
  const partyLabel =
    `${adultsN} adult${adultsN > 1 ? "s" : ""}` +
    (childCount > 0 ? ` · ${childCount} ${childCount > 1 ? "children" : "child"}` : "");

  return (
    <div className="tariff-root">
      <style>{STYLES}</style>
      <div className="tariff-wrap">
        <header className="tariff-head">
          <p className="tariff-eyebrow">Hotel rate &amp; availability desk</p>
          <h1 className="tariff-mark">Check in<em>.</em></h1>
          <p className="tariff-sub">Name a city or a hotel — get current rates, room types, and availability.</p>
        </header>

        <section className="inquiry">
          <h2 className="inquiry-title">Where are you looking?</h2>
          <p className="inquiry-hint">City is required. Add a hotel name to check that hotel's room types and availability.</p>

          <div className="field-grid">
            <div className="field field-full">
              <label>City</label>
              <div className="field-input">
                <MapPin size={17} strokeWidth={2} />
                <input value={city} onChange={(e) => setCity(e.target.value)} onKeyDown={onKey} placeholder="e.g. Tokyo, Lisbon, Bangkok" />
              </div>
            </div>

            <div className="field field-full">
              <label>Specific hotel (optional)</label>
              <div className="field-input">
                <Building2 size={17} strokeWidth={2} />
                <input value={hotelName} onChange={(e) => setHotelName(e.target.value)} onKeyDown={onKey} placeholder="e.g. The Peninsula — leave blank to compare hotels" />
              </div>
            </div>

            <div className="field">
              <label>Check in</label>
              <div className="field-input">
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
              </div>
            </div>

            <div className="field">
              <label>Check out</label>
              <div className="field-input">
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
              </div>
            </div>

            <div className="field">
              <label>Adults</label>
              <div className="field-input">
                <Users size={17} strokeWidth={2} />
                <select value={adults} onChange={(e) => setAdults(e.target.value)}>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} adult{n > 1 ? "s" : ""}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label>Children</label>
              <div className="field-input">
                <select value={childCount} onChange={(e) => setKids(Number(e.target.value))}>
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "child" : "children"}</option>
                  ))}
                </select>
              </div>
            </div>

            {childCount > 0 && (
              <div className="field field-full">
                <label>Children's ages</label>
                <div className="ages">
                  {childAges.map((a, i) => (
                    <div className="age-item" key={i}>
                      <span>Child {i + 1}</span>
                      <div className="field-input age-input">
                        <select value={a} onChange={(e) => setAge(i, e.target.value)}>
                          {Array.from({ length: 18 }, (_, n) => (
                            <option key={n} value={n}>{n === 0 ? "Under 1" : `${n} yrs`}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="field">
              <label>Room type</label>
              <div className="field-input">
                <BedDouble size={17} strokeWidth={2} />
                <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                  <option>Any</option>
                  <option>Standard</option>
                  <option>Deluxe</option>
                  <option>Suite</option>
                  <option>Family room</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label>Budget</label>
              <div className="field-input">
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  <option>Any</option>
                  <option>Budget</option>
                  <option>Mid-range</option>
                  <option>Luxury</option>
                </select>
              </div>
            </div>
          </div>

          <button className="go" onClick={checkRates} disabled={loading}>
            {loading ? (<><Loader2 size={18} className="spin" /> Checking rates &amp; availability…</>) : (<><Search size={18} /> Check rates &amp; availability</>)}
          </button>
        </section>

        {loading && (
          <div className="loading">
            <span style={{ fontSize: 15, color: "rgba(245,242,234,0.8)" }}>Searching current listings for {searched}…</span>
            <div className="loading-bar"><i /></div>
          </div>
        )}

        {error && !loading && (
          <div className="state error"><AlertCircle size={20} /><span>{error}</span></div>
        )}

        {data && !loading && (
          <div className="results">
            <div className="summary">
              <p className="summary-city">{data._byHotel ? (data.hotelName || searched) : (data.city || searched)}</p>
              <p className="summary-meta">
                {data._byHotel && data.city ? `${data.city} · ` : ""}{stayLabel} · {partyLabel}{data.currency ? ` · ${data.currency}` : ""}
              </p>
              {data.summary && <p className="summary-line">{data.summary}</p>}
            </div>

            {data._byHotel
              ? data.rooms.map((r, i) => (
                  <div className="sheet" key={i}>
                    <div className="sheet-row">
                      <span className="sheet-name">{r.roomType}</span>
                      <span className="leader" />
                      <span className="sheet-rate">{r.nightly} <small>/ night</small></span>
                    </div>
                    <div className="sheet-foot">
                      {r.availability && <span className={availClass(r.availability)}>{r.availability}</span>}
                      {r.occupancy && <span className="sheet-area"><Users size={13} strokeWidth={2} /> {r.occupancy}</span>}
                    </div>
                    {r.note && <p className="sheet-note">{r.note}</p>}
                  </div>
                ))
              : data.hotels.map((h, i) => (
                  <div className="sheet" key={i}>
                    <div className="sheet-row">
                      <span className="sheet-name">{h.name}</span>
                      <span className="leader" />
                      <span className="sheet-rate">{h.nightly} <small>/ night</small></span>
                    </div>
                    <div className="sheet-foot">
                      <span className={chipClass(h.category)}>{h.category}</span>
                      {h.availability && <span className={availClass(h.availability)}>{h.availability}</span>}
                      {h.roomType && <span className="sheet-area"><BedDouble size={13} strokeWidth={2} /> {h.roomType}</span>}
                      {h.area && <span className="sheet-area"><MapPin size={13} strokeWidth={2} /> {h.area}</span>}
                    </div>
                    {h.note && <p className="sheet-note">{h.note}</p>}
                  </div>
                ))}

            <p className="disclaimer">
              Rates and availability are indicative estimates gathered from current web listings, not live bookable
              prices or guaranteed inventory. Confirm on the hotel or booking site before you book.
            </p>
          </div>
        )}

        {!data && !loading && !error && (
          <p className="empty">Enter a city to compare hotels — or add a hotel name to see its room types and availability.<br />Dates and ages sharpen the read.</p>
        )}
      </div>
    </div>
  );
}
