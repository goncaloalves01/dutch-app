import { useState, useRef, useEffect } from "react";

// ═══════════════════════════════════════════════════════
//  DATA
// ═══════════════════════════════════════════════════════

const STAGES = [
  {
    id: "baby",
    age: "0–1 jaar",
    label: "Ouder & Kind",
    emoji: "🍼",
    tagline: "Wat ouders tegen baby's zeggen",
    description:
      "The first language input a child hears: simple commands, praise, sounds. Short, rhythmic, repetitive. No grammar needed — just pattern recognition and emotional tone.",
    color: "#fff8e7",
    accent: "#e8a020",
    dark: "#7a4f00",
    krashen: "i+0 — 100% comprehensible. Pure sound and emotion mapping.",
    inputs: [
      { label: "Kom hier", en: "Come here", note: "The most-heard command" },
      { label: "Goed zo!", en: "Good job!", note: "Praise — tone matters more than words" },
      { label: "Nee nee nee", en: "No no no", note: "Repetition carries meaning" },
      { label: "Kijk!", en: "Look!", note: "Pointing + word = first associations" },
      { label: "Slaap lekker", en: "Sleep well", note: "Ritual phrase before bed" },
      { label: "Wil je dat?", en: "Do you want that?", note: "Rising intonation = question" },
      { label: "Mama is hier", en: "Mama is here", note: "Comfort phrase, subject-verb-adverb" },
      { label: "Wat is dat?", en: "What is that?", note: "The first question form a child learns" },
    ],
    directory: [
      {
        title: "Kinderliedjes — Hoi Hoi Hoi",
        url: "https://www.youtube.com/results?search_query=nederlandse+kinderliedjes+baby",
        platform: "YouTube",
        desc: "Search 'Nederlandse kinderliedjes baby' — Dutch nursery songs with heavy repetition and simple vocabulary.",
        free: true,
      },
      {
        title: "Dierenliedjes voor baby's",
        url: "https://www.youtube.com/results?search_query=dierenliedjes+Nederlands+baby",
        platform: "YouTube",
        desc: "Animal songs — great for noun acquisition through sound + image.",
        free: true,
      },
      {
        title: "Boekje: Waar is de beer?",
        url: "https://www.bol.com/nl/nl/s/?searchtext=waar+is+de+beer+prentenboek",
        platform: "Bol.com",
        desc: "Simple Dutch picture books. The text mirrors parent-speech perfectly.",
        free: false,
      },
    ],
  },
  {
    id: "toddler",
    age: "1–3 jaar",
    label: "Peuterliedjes",
    emoji: "🎵",
    tagline: "Liedjes & rijmpjes",
    description:
      "Melody carries grammar. Children absorb verb conjugations, plurals, and sentence structure through song — without knowing any rules. Rhythm is the scaffolding.",
    color: "#f0faf0",
    accent: "#2e9c4a",
    dark: "#0d4a1f",
    krashen: "i+1 — rhythm makes slightly-above-level input feel natural.",
    inputs: [
      { label: "Hoofd, schouders, knie en teen", en: "Head, shoulders, knees and toes", note: "Body parts — action + word" },
      { label: "Slaap kindje slaap", en: "Sleep little child sleep", note: "Classic Dutch lullaby — imperative form" },
      { label: "In de maneschijn", en: "In the moonlight", note: "Prepositional phrases through melody" },
      { label: "Boe zei de koe", en: "Moo said the cow", note: "Animal sounds — playful phonetics" },
      { label: "Één, twee, drie, vier", en: "One, two, three, four", note: "Counting song — number acquisition" },
      { label: "Regen, regen", en: "Rain, rain", note: "Dutch weather vocab — very relevant!" },
    ],
    directory: [
      {
        title: "Sesamstraat — officieel kanaal",
        url: "https://www.youtube.com/@Sesamstraat",
        platform: "YouTube",
        desc: "Dutch Sesame Street. Short clips, clear pronunciation, enormous vocabulary range. The gold standard for this level.",
        free: true,
      },
      {
        title: "Kindertijd (NPO)",
        url: "https://www.npostart.nl/kindertijd",
        platform: "NPO Start",
        desc: "Dutch public broadcaster's toddler content. Free with Dutch IP or VPN.",
        free: true,
      },
      {
        title: "Liedjes van vroeger — Juf Roos",
        url: "https://www.youtube.com/results?search_query=juf+roos+kinderliedjes",
        platform: "YouTube",
        desc: "Traditional Dutch nursery rhymes sung clearly and slowly.",
        free: true,
      },
    ],
  },
  {
    id: "kids",
    age: "4–8 jaar",
    label: "Kinderprogramma's",
    emoji: "📺",
    tagline: "Animaties & verhalen",
    description:
      "Full sentences, simple narratives, cause-and-effect. Grammar starts crystallizing unconsciously. Vocabulary grows 5–10 new words per day through context, not memorization.",
    color: "#f0f4ff",
    accent: "#3d6fd4",
    dark: "#0d2a6e",
    krashen: "i+1 to i+2 — story gives enough context to infer unknown words.",
    inputs: [
      { label: "Ik ga naar school", en: "I'm going to school", note: "Present tense, movement verb" },
      { label: "Mag ik even?", en: "May I/Can I for a sec?", note: "Extremely common polite request" },
      { label: "Dat is niet eerlijk!", en: "That's not fair!", note: "First emotional argument phrase" },
      { label: "Ik weet het niet", en: "I don't know", note: "Honest and very frequent" },
      { label: "Kunnen we spelen?", en: "Can we play?", note: "Modal verb — kunnen" },
      { label: "Straks misschien", en: "Maybe later", note: "Parent's classic deflection" },
      { label: "Hoezo?", en: "How come? / Why?", note: "The one-word question kids overuse" },
      { label: "Dat snap ik niet", en: "I don't get that", note: "Very natural — use constantly" },
    ],
    directory: [
      {
        title: "Dora de Verkenner (Dutch dub)",
        url: "https://www.youtube.com/results?search_query=dora+de+verkenner+Nederlands",
        platform: "YouTube",
        desc: "Dora dubbed in Dutch. Repetitive structure, clear articulation, interactive format.",
        free: true,
      },
      {
        title: "Bluey — Dutch dub",
        url: "https://www.youtube.com/results?search_query=bluey+Nederlands",
        platform: "YouTube",
        desc: "Bluey in Dutch is exceptional — natural family dialogue, everyday vocabulary, no dumbing down.",
        free: true,
      },
      {
        title: "Nijntje (Miffy) — animated series",
        url: "https://www.youtube.com/results?search_query=nijntje+Nederlands+animatie",
        platform: "YouTube",
        desc: "Originally Dutch! Simple but natural. Great for slow, clear speech.",
        free: true,
      },
      {
        title: "Zapp (NPO)",
        url: "https://www.npostart.nl/zapp",
        platform: "NPO Start",
        desc: "NPO's kids channel. Mixed content, great variety.",
        free: true,
      },
    ],
  },
  {
    id: "preteen",
    age: "9–12 jaar",
    label: "Jongerenseries",
    emoji: "🎒",
    tagline: "Meer dialoog, meer slang",
    description:
      "Complex sentence structures, colloquialisms, humor. You start getting exposed to regional accents and teen slang. Subtitles in Dutch are your training wheels — use them.",
    color: "#fdf0ff",
    accent: "#8e44ad",
    dark: "#3d0066",
    krashen: "i+2 — Dutch subtitles help bridge gaps without reverting to your L1.",
    inputs: [
      { label: "Wacht even, dat klopt niet", en: "Wait, that's not right", note: "Discourse marker + correction" },
      { label: "Ik heb er geen zin in", en: "I don't feel like it", note: "Very Dutch — er construction" },
      { label: "Dat meen je niet!", en: "You're kidding!", note: "Disbelief — extremely common" },
      { label: "Eigenlijk wel, ja", en: "Actually, yeah", note: "'Eigenlijk' is a fluency marker" },
      { label: "Hoe dan?", en: "How though? / Like how?", note: "Teen skepticism, very natural" },
      { label: "Dat is zo awkward", en: "That's so awkward", note: "English borrowings are normal in Dutch" },
      { label: "Ik ga even kijken", en: "I'll go check", note: "'Even' softens everything — use constantly" },
      { label: "Nou ja", en: "Well... / I mean...", note: "Filler — marks you as native-sounding" },
    ],
    directory: [
      {
        title: "Spangas (NPO Zapp)",
        url: "https://www.npostart.nl/spangas",
        platform: "NPO Start",
        desc: "Dutch teen school drama. Real slang, natural pacing, Dutch subtitles available.",
        free: true,
      },
      {
        title: "Brugklas (NPO)",
        url: "https://www.npostart.nl/brugklas",
        platform: "NPO Start",
        desc: "About starting secondary school. Great for everyday Dutch teenager life vocabulary.",
        free: true,
      },
      {
        title: "Studio 100 — K3 series",
        url: "https://www.youtube.com/results?search_query=K3+series+Nederlands",
        platform: "YouTube",
        desc: "Belgian-Dutch production, slightly different accent — good exposure to variation.",
        free: true,
      },
      {
        title: "Ketnet (Belgian Dutch)",
        url: "https://www.ketnet.be",
        platform: "Ketnet",
        desc: "Belgian public kids/preteen broadcaster. Flemish accent — great for accent range.",
        free: true,
      },
    ],
  },
  {
    id: "teen",
    age: "13+ jaar",
    label: "Echt Nederlands",
    emoji: "🎬",
    tagline: "Real media, subtitles as scaffolding",
    description:
      "Full native-speed content. Dutch subtitles (not English!) are scaffolding — not a crutch. The goal is to phase them out. Podcasts, drama, reality TV, stand-up.",
    color: "#1a1a2e",
    accent: "#e63946",
    dark: "#fff",
    krashen: "i+3 — comprehension is ~70–80%. Discomfort = growth.",
    textLight: true,
    inputs: [
      { label: "Zo, dat was heftig", en: "Well, that was intense", note: "'Zo' as exclamation — very Dutch" },
      { label: "Ik snap er niks van", en: "I don't get it at all", note: "'Er' + niks — emphatic negation" },
      { label: "Dat had ik niet verwacht", en: "I didn't expect that", note: "Past perfect — natural in speech" },
      { label: "Sowieso", en: "Definitely / Anyway", note: "Originally German — now pure Dutch slang" },
      { label: "Tuurlijk", en: "Obviously / Of course", note: "Contracted from 'natuurlijk'" },
      { label: "Lekker bezig", en: "Good work / Nice going (ironic)", note: "Context changes meaning completely" },
      { label: "Ik ga ervandoor", en: "I'm heading off", note: "Idiomatic departure phrase" },
      { label: "Doe maar gewoon", en: "Just act normal", note: "Famous Dutch saying — cultural key" },
    ],
    directory: [
      {
        title: "Wie is de Mol? (AVROTROS)",
        url: "https://www.avrotros.nl/wie-is-de-mol",
        platform: "AVROTROS / YouTube",
        desc: "Classic Dutch reality show. Real speech, subtitles available, compelling enough to rewatch.",
        free: true,
      },
      {
        title: "NPO Start — drama series",
        url: "https://www.npostart.nl",
        platform: "NPO Start",
        desc: "Penoza, Mocro Maffia, Undercover — adult Dutch drama with Dutch subtitles.",
        free: true,
      },
      {
        title: "Vlogs — Anna Nooshin / Enzo Knol",
        url: "https://www.youtube.com/results?search_query=enzo+knol+vlog",
        platform: "YouTube",
        desc: "Dutch YouTubers — natural informal speech, current slang, no scripts.",
        free: true,
      },
      {
        title: "BNR Nieuwsradio — podcasts",
        url: "https://www.bnr.nl/podcasts",
        platform: "BNR",
        desc: "Dutch news podcasts. Formal register, clear pronunciation, great for academic Dutch.",
        free: true,
      },
      {
        title: "Luisterpunt — Dutch audiobooks",
        url: "https://www.luisterpunt.be",
        platform: "Luisterpunt",
        desc: "Free audiobooks in Dutch. Follow along with text for dual input.",
        free: true,
      },
    ],
  },
];

// ═══════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════

// ResponsiveVoice CDN — real Dutch TTS, no system voice dependency
function loadResponsiveVoice() {
  if (document.getElementById("rv-script")) return;
  const s = document.createElement("script");
  s.id = "rv-script";
  s.src = "https://code.responsivevoice.org/responsivevoice.js?key=u9rqLgrq";
  document.head.appendChild(s);
}

function speak(text) {
  const t = text.substring(0, 200);
  if (window.responsiveVoice && window.responsiveVoice.voiceSupport()) {
    window.responsiveVoice.speak(t, "Dutch Female", { rate: 0.9 });
    return;
  }
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const trySpeak = () => {
    const voices = window.speechSynthesis.getVoices();
    const nl = voices.find((v) => v.lang === "nl-NL") ||
               voices.find((v) => v.lang === "nl-BE") ||
               voices.find((v) => v.lang.startsWith("nl"));
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "nl-NL";
    u.rate = 0.82;
    if (nl) u.voice = nl;
    window.speechSynthesis.speak(u);
  };
  window.speechSynthesis.getVoices().length ? trySpeak() : (window.speechSynthesis.onvoiceschanged = trySpeak);
}

// ═══════════════════════════════════════════════════════
//  SUB-COMPONENTS
// ═══════════════════════════════════════════════════════

function StageTag({ stage, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        padding: "10px 14px",
        borderRadius: 14,
        border: "2px solid",
        borderColor: active ? stage.accent : "transparent",
        background: active ? stage.color : "rgba(255,255,255,0.5)",
        cursor: "pointer",
        minWidth: 72,
        transition: "all 0.15s",
        boxShadow: active ? `0 2px 12px ${stage.accent}33` : "none",
      }}
    >
      <span style={{ fontSize: 22 }}>{stage.emoji}</span>
      <span style={{ fontSize: 10, fontWeight: 700, color: active ? stage.accent : "#888", letterSpacing: "0.3px", whiteSpace: "nowrap" }}>
        {stage.age}
      </span>
    </button>
  );
}

function PhraseCard({ item, accent, color, dark }) {
  const [revealed, setRevealed] = useState(false);
  const [played, setPlayed] = useState(false);

  const handleSpeak = () => {
    speak(item.label);
    setPlayed(true);
    setTimeout(() => setRevealed(true), 900);
  };

  return (
    <div
      style={{
        background: revealed ? color : "#fff",
        border: `1.5px solid ${revealed ? accent : "#e8e8e8"}`,
        borderRadius: 12,
        padding: "14px 16px",
        transition: "all 0.2s",
        cursor: revealed ? "default" : "pointer",
      }}
      onClick={!revealed ? handleSpeak : undefined}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, color: revealed ? dark : "#222", fontFamily: "'Crimson Pro', Georgia, serif", marginBottom: 2 }}>
            {item.label}
          </div>
          {revealed && (
            <div style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>{item.en}</div>
          )}
          {revealed && (
            <div style={{ fontSize: 12, color: accent, fontStyle: "italic" }}>{item.note}</div>
          )}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); handleSpeak(); }}
          style={{
            width: 36, height: 36, borderRadius: "50%",
            border: `2px solid ${accent}`,
            background: played ? accent : "#fff",
            color: played ? "#fff" : accent,
            cursor: "pointer", fontSize: 15,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0,
          }}
        >
          🔊
        </button>
      </div>
      {!revealed && (
        <div style={{ fontSize: 11, color: "#bbb", marginTop: 6 }}>Tap to hear & reveal →</div>
      )}
    </div>
  );
}

function DirectoryCard({ item, accent }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "block",
        padding: "14px 16px",
        background: "#fff",
        borderRadius: 12,
        border: `1.5px solid #eee`,
        textDecoration: "none",
        transition: "border-color 0.15s",
        marginBottom: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", fontFamily: "'Crimson Pro', Georgia, serif", marginBottom: 3 }}>
            {item.title}
          </div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>{item.desc}</div>
          <div style={{ display: "flex", gap: 6 }}>
            <span style={{ fontSize: 11, padding: "2px 8px", background: `${accent}18`, color: accent, borderRadius: 20, fontWeight: 600 }}>
              {item.platform}
            </span>
            {item.free && (
              <span style={{ fontSize: 11, padding: "2px 8px", background: "#e8f5e9", color: "#2e7d32", borderRadius: 20, fontWeight: 600 }}>
                Free
              </span>
            )}
          </div>
        </div>
        <span style={{ color: accent, fontSize: 18, marginTop: 2 }}>↗</span>
      </div>
    </a>
  );
}

function AIConversation({ stage }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const systemPrompt = `You are a Dutch language acquisition coach helping a Portuguese adult learn Dutch the way children learn their mother tongue — through comprehensible input, not grammar rules.

The learner is currently at the "${stage.label}" stage (${stage.age}): ${stage.description}

Your role:
- Simulate the kind of interaction appropriate to this stage
- Use Dutch that's slightly above what they'd expect, but always give context clues
- For the baby/toddler stages: be simple, warm, use repetition, label things
- For kids stage: use simple narratives, ask questions, encourage full sentence replies
- For preteen/teen: use natural dialogue, include Dutch filler words (even, nou, eigenlijk, tuurlijk), allow slang
- Always respond primarily in Dutch, with a brief English note only if they seem lost
- When they produce Dutch, correct warmly by rephrasing naturally (not "wrong, the correct form is...")
- Krashen principle: comprehensible input at i+1. Never explain grammar. Just model it.
- The learner is Portuguese — occasionally note when Dutch sounds or structures echo Portuguese cognates.

Start by opening a natural conversation appropriate to this stage.`;

  const start = async () => {
    setStarted(true);
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [{ role: "user", content: "Start the conversation for this stage." }],
        }),
      });
      const data = await res.json();
      const reply = data.content?.find((b) => b.type === "text")?.text || "";
      const msg = { role: "assistant", content: reply };
      setMessages([msg]);
      speak(reply.split("\n")[0].substring(0, 120));
    } catch {
      setMessages([{ role: "assistant", content: "Verbindingsfout. Probeer het opnieuw." }]);
    }
    setLoading(false);
  };

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newMessages,
        }),
      });
      const data = await res.json();
      const reply = data.content?.find((b) => b.type === "text")?.text || "";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
      speak(reply.split("\n")[0].substring(0, 120));
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Fout. Probeer opnieuw." }]);
    }
    setLoading(false);
  };

  if (!started) {
    return (
      <div style={{ textAlign: "center", padding: "30px 0" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>{stage.emoji}</div>
        <div style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: 18, color: "#333", marginBottom: 8 }}>
          Gespreksoefening — {stage.label}
        </div>
        <div style={{ fontSize: 14, color: "#666", marginBottom: 24, lineHeight: 1.6 }}>
          The AI will simulate a natural conversation at the <strong>{stage.age}</strong> acquisition level. Respond in Dutch — don't worry about mistakes.
        </div>
        <button
          onClick={start}
          style={{ padding: "12px 28px", background: stage.accent, color: "#fff", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Crimson Pro', Georgia, serif" }}
        >
          Begin gesprek →
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: 380 }}>
      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, paddingBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ fontSize: 10, color: "#bbb", marginBottom: 3, paddingLeft: 4, paddingRight: 4 }}>
              {m.role === "user" ? "Jij" : "Coach"}
            </div>
            <div style={{
              maxWidth: "85%",
              padding: "10px 14px",
              borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: m.role === "user" ? stage.accent : "#f4f4f4",
              color: m.role === "user" ? "#fff" : "#1a1a2e",
              fontSize: 14, lineHeight: 1.6,
              fontFamily: "'Crimson Pro', Georgia, serif",
            }}>
              {m.content}
            </div>
            {m.role === "assistant" && (
              <button onClick={() => speak(m.content.split("\n")[0].substring(0, 120))}
                style={{ marginTop: 4, marginLeft: 4, background: "none", border: "none", color: "#bbb", cursor: "pointer", fontSize: 13 }}>
                🔊 Herhaal
              </button>
            )}
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: "flex-start", padding: "10px 14px", background: "#f4f4f4", borderRadius: "16px 16px 16px 4px", color: "#bbb", fontSize: 14 }}>
            …
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Antwoord in het Nederlands…"
          style={{ flex: 1, padding: "10px 14px", borderRadius: 20, border: "2px solid #e0e0e0", fontSize: 14, outline: "none", fontFamily: "'Crimson Pro', Georgia, serif" }}
        />
        <button onClick={send} style={{ padding: "10px 16px", background: stage.accent, color: "#fff", border: "none", borderRadius: 20, cursor: "pointer", fontSize: 16 }}>
          →
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════

export default function App() {
  const [activeStage, setActiveStage] = useState(0);
  const [tab, setTab] = useState("phrases"); // phrases | directory | convo
  const stage = STAGES[activeStage];

  useEffect(() => {
    loadResponsiveVoice();
    window.speechSynthesis?.getVoices();
  }, []);

  useEffect(() => {
    setTab("phrases");
  }, [activeStage]);

  return (
    <div style={{ minHeight: "100vh", background: "#f5f4f0", fontFamily: "'Crimson Pro', Georgia, serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />

      {/* Top bar */}
      <div style={{ background: "#1a1a2e", padding: "16px 20px", position: "sticky", top: 0, zIndex: 10, boxShadow: "0 2px 20px rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: "-0.5px" }}>Nederlands</span>
            <span style={{ fontSize: 13, color: "#888", letterSpacing: "1px", textTransform: "uppercase" }}>zoals het geleerd wordt</span>
          </div>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 2 }}>
            {STAGES.map((s, i) => (
              <StageTag key={s.id} stage={s} active={i === activeStage} onClick={() => setActiveStage(i)} />
            ))}
          </div>
        </div>
      </div>

      {/* Stage hero */}
      <div style={{ background: stage.color, borderBottom: `3px solid ${stage.accent}`, padding: "24px 20px 20px" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <div style={{ fontSize: 44, lineHeight: 1 }}>{stage.emoji}</div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, color: stage.dark || "#1a1a2e", marginBottom: 2 }}>{stage.label}</div>
              <div style={{ fontSize: 14, color: "#555", marginBottom: 10, fontStyle: "italic" }}>{stage.tagline}</div>
              <div style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginBottom: 10 }}>{stage.description}</div>
              <div style={{ display: "inline-block", padding: "4px 12px", background: `${stage.accent}18`, borderRadius: 20, fontSize: 12, color: stage.accent, fontWeight: 600 }}>
                📖 {stage.krashen}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 20px", position: "sticky", top: 112, zIndex: 9 }}>
        <div style={{ maxWidth: 520, margin: "0 auto", display: "flex", gap: 0 }}>
          {[
            { id: "phrases", label: "Zinnen", icon: "💬" },
            { id: "directory", label: "Content", icon: "📂" },
            { id: "convo", label: "Gesprek", icon: "🤖" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1, padding: "13px 8px",
                border: "none", background: "none",
                borderBottom: tab === t.id ? `2.5px solid ${stage.accent}` : "2.5px solid transparent",
                color: tab === t.id ? stage.accent : "#999",
                fontWeight: tab === t.id ? 700 : 400,
                fontSize: 13, cursor: "pointer",
                fontFamily: "'Crimson Pro', Georgia, serif",
                transition: "all 0.15s",
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "20px 16px 60px" }}>

        {tab === "phrases" && (
          <div>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 16, lineHeight: 1.6 }}>
              These are the phrases a Dutch {stage.age} child hears constantly. Tap to hear the pronunciation — meaning reveals itself through exposure, not translation.
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {stage.inputs.map((item, i) => (
                <PhraseCard key={i} item={item} accent={stage.accent} color={stage.color} dark={stage.dark || "#1a1a2e"} />
              ))}
            </div>
          </div>
        )}

        {tab === "directory" && (
          <div>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 16, lineHeight: 1.6 }}>
              Real Dutch content curated for this acquisition stage. This is your immersion diet — watch/listen daily, even as background.
            </div>
            {stage.directory.map((item, i) => (
              <DirectoryCard key={i} item={item} accent={stage.accent} />
            ))}
            <div style={{ marginTop: 16, padding: "14px 16px", background: "#fff8e7", borderRadius: 12, border: "1px solid #f0c040", fontSize: 13, color: "#7a4f00", lineHeight: 1.6 }}>
              <strong>Krashen's i+1 principle:</strong> You should understand about 70–80% without effort. If it's 100% — too easy. If less than 60% — too hard. Find the sweet spot.
            </div>
          </div>
        )}

        {tab === "convo" && (
          <div>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 16, lineHeight: 1.6 }}>
              AI conversation simulated at this acquisition level. The coach won't explain grammar — it will just model natural Dutch at the right level for you.
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
              <AIConversation key={activeStage} stage={stage} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
