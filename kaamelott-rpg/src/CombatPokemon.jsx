import { useState, useEffect, useRef } from "react";
import { COMBAT_ENNEMIS } from "./story";

const PLAYER_SPRITES = {
  chevalier: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="5" width="20" height="20" rx="10" fill="#c8a87a"/>
    <rect x="25" y="25" width="30" height="35" rx="4" fill="#5a6a8a"/>
    <rect x="15" y="28" width="12" height="28" rx="3" fill="#5a6a8a"/>
    <rect x="53" y="28" width="12" height="28" rx="3" fill="#5a6a8a"/>
    <rect x="28" y="60" width="10" height="30" rx="3" fill="#4a5a7a"/>
    <rect x="42" y="60" width="10" height="30" rx="3" fill="#4a5a7a"/>
    <rect x="60" y="20" width="4" height="50" rx="2" fill="#aaa"/>
    <rect x="55" y="22" width="14" height="4" rx="2" fill="#aaa"/>
    <rect x="25" y="5" width="30" height="10" rx="5" fill="#888" opacity="0.6"/>
  </svg>`,
  mage: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="8" width="20" height="20" rx="10" fill="#c8a87a"/>
    <rect x="22" y="28" width="36" height="38" rx="6" fill="#4a2a6a"/>
    <rect x="12" y="30" width="12" height="30" rx="4" fill="#4a2a6a"/>
    <rect x="56" y="30" width="12" height="30" rx="4" fill="#4a2a6a"/>
    <rect x="28" y="66" width="10" height="28" rx="3" fill="#3a1a5a"/>
    <rect x="42" y="66" width="10" height="28" rx="3" fill="#3a1a5a"/>
    <rect x="62" y="18" width="4" height="45" rx="2" fill="#8B6914"/>
    <circle cx="64" cy="15" r="7" fill="#D4A843" opacity="0.8"/>
    <polygon points="20,8 40,0 36,28" fill="#4a2a6a"/>
  </svg>`,
  barde: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="6" width="20" height="20" rx="10" fill="#c8a87a"/>
    <rect x="24" y="26" width="32" height="36" rx="5" fill="#8B4513"/>
    <rect x="14" y="28" width="12" height="28" rx="3" fill="#8B4513"/>
    <rect x="54" y="28" width="12" height="28" rx="3" fill="#8B4513"/>
    <rect x="28" y="62" width="10" height="30" rx="3" fill="#6B3410"/>
    <rect x="42" y="62" width="10" height="30" rx="3" fill="#6B3410"/>
    <ellipse cx="16" cy="42" rx="8" ry="12" fill="#D4A843" opacity="0.7"/>
    <line x1="16" y1="30" x2="16" y2="54" stroke="#8B6914" strokeWidth="2"/>
    <line x1="10" y1="36" x2="22" y2="36" stroke="#8B6914" strokeWidth="1.5"/>
    <line x1="10" y1="42" x2="22" y2="42" stroke="#8B6914" strokeWidth="1.5"/>
    <line x1="10" y1="48" x2="22" y2="48" stroke="#8B6914" strokeWidth="1.5"/>
  </svg>`,
  cuisinier: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="8" width="20" height="20" rx="10" fill="#c8a87a"/>
    <rect x="24" y="28" width="32" height="36" rx="5" fill="#f0f0e0"/>
    <rect x="14" y="30" width="12" height="28" rx="3" fill="#f0f0e0"/>
    <rect x="54" y="30" width="12" height="28" rx="3" fill="#f0f0e0"/>
    <rect x="28" y="64" width="10" height="28" rx="3" fill="#d0d0c0"/>
    <rect x="42" y="64" width="10" height="28" rx="3" fill="#d0d0c0"/>
    <rect x="28" y="2" width="24" height="14" rx="12" fill="#fff"/>
    <rect x="56" y="36" width="16" height="8" rx="4" fill="#c8a87a"/>
    <circle cx="64" cy="40" r="6" fill="#4a3020" opacity="0.5"/>
  </svg>`,
};

const ENEMY_SPRITES = {
  bandit: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="28" y="6" width="24" height="22" rx="11" fill="#b8906a"/>
    <rect x="24" y="26" width="32" height="36" rx="5" fill="#3a3a2a"/>
    <rect x="12" y="28" width="14" height="30" rx="4" fill="#3a3a2a"/>
    <rect x="54" y="28" width="14" height="30" rx="4" fill="#3a3a2a"/>
    <rect x="27" y="62" width="11" height="30" rx="3" fill="#2a2a1a"/>
    <rect x="42" y="62" width="11" height="30" rx="3" fill="#2a2a1a"/>
    <rect x="10" y="26" width="6" height="38" rx="3" fill="#888"/>
    <rect x="5" y="26" width="16" height="5" rx="2" fill="#888"/>
    <rect x="6" y="6" width="32" height="8" fill="#2a2a2a" opacity="0.7"/>
  </svg>`,
  chevalier_noir: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="26" y="4" width="28" height="24" rx="6" fill="#1a1a1a"/>
    <rect x="22" y="26" width="36" height="38" rx="4" fill="#1a1a1a"/>
    <rect x="10" y="28" width="14" height="32" rx="4" fill="#1a1a1a"/>
    <rect x="56" y="28" width="14" height="32" rx="4" fill="#1a1a1a"/>
    <rect x="26" y="64" width="12" height="32" rx="3" fill="#111"/>
    <rect x="42" y="64" width="12" height="32" rx="3" fill="#111"/>
    <rect x="8" y="22" width="6" height="52" rx="3" fill="#333"/>
    <rect x="2" y="24" width="18" height="6" rx="3" fill="#333"/>
    <rect x="28" y="8" width="24" height="6" fill="#222"/>
    <rect x="32" y="12" width="16" height="10" fill="#111" opacity="0.8"/>
    <rect x="26" y="26" width="36" height="4" fill="#C0392B" opacity="0.6"/>
  </svg>`,
  gobelin: `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="40" cy="18" rx="18" ry="16" fill="#4a7a2a"/>
    <rect x="24" y="30" width="32" height="30" rx="6" fill="#3a6a1a"/>
    <rect x="14" y="32" width="12" height="24" rx="4" fill="#3a6a1a"/>
    <rect x="54" y="32" width="12" height="24" rx="4" fill="#3a6a1a"/>
    <rect x="27" y="60" width="10" height="26" rx="3" fill="#2a5a10"/>
    <rect x="43" y="60" width="10" height="26" rx="3" fill="#2a5a10"/>
    <ellipse cx="32" cy="18" rx="5" ry="7" fill="#5a8a3a"/>
    <ellipse cx="48" cy="18" rx="5" ry="7" fill="#5a8a3a"/>
    <circle cx="33" cy="20" r="3" fill="#ff0"/>
    <circle cx="47" cy="20" r="3" fill="#ff0"/>
    <rect x="28" y="26" width="24" height="6" rx="3" fill="#fff" opacity="0.8"/>
    <rect x="30" y="28" width="20" height="3" rx="1" fill="#C0392B" opacity="0.7"/>
    <rect x="52" y="36" width="18" height="6" rx="3" fill="#D4A843" opacity="0.9"/>
    <text x="53" y="41" fontSize="5" fill="#1a1a1a" fontWeight="bold">CGT</text>
  </svg>`,
};

const SCENE_IMAGES = {
  intro: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=600&q=60",
  depart: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=60",
  foret: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=60",
  lac: "https://images.unsplash.com/photo-1439853949212-36589f9d0e4a?w=600&q=60",
  grotte: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=600&q=60",
  village: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=60",
  montagne: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=60",
  taverne: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=600&q=60",
  retour_kaamelott: "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=600&q=60",
  graal_trouve: "https://images.unsplash.com/photo-1529922739831-9b6f9f4c99b8?w=600&q=60",
};

export function getSceneImage(sceneId) {
  for (const [key, url] of Object.entries(SCENE_IMAGES)) {
    if (sceneId.includes(key) || sceneId === key) return url;
  }
  return null;
}

export default function CombatPokemon({ enemyId, stats, selectedClass, onVictoire, onDefaite, onFuite }) {
  const baseEnemy = COMBAT_ENNEMIS[enemyId];
  const [enemyPv, setEnemyPv] = useState(baseEnemy.pvMax);
  const [playerPv, setPlayerPv] = useState(stats.pv || 20);
  const [log, setLog] = useState([`${baseEnemy.nom} apparaît !`]);
  const [phase, setPhase] = useState("player");
  const [endType, setEndType] = useState(null);
  const [elan, setElan] = useState(0);
  const [parades, setParades] = useState(0);
  const [volAttempted, setVolAttempted] = useState(false);
  const [renforts, setRenforts] = useState(0);
  const [shakePlayer, setShakePlayer] = useState(false);
  const [shakeEnemy, setShakeEnemy] = useState(false);
  const [flashEnemy, setFlashEnemy] = useState(false);
  const [flashPlayer, setFlashPlayer] = useState(false);
  const logRef = useRef(null);
  const pvMaxPlayer = stats.pv || 20;

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  const rollDice = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const addLog = (...msgs) => setLog(prev => [...prev, ...msgs.filter(Boolean)]);

  const triggerShakeEnemy = () => { setShakeEnemy(true); setFlashEnemy(true); setTimeout(() => { setShakeEnemy(false); setFlashEnemy(false); }, 400); };
  const triggerShakePlayer = () => { setShakePlayer(true); setFlashPlayer(true); setTimeout(() => { setShakePlayer(false); setFlashPlayer(false); }, 400); };

  const attaque = () => {
    if (phase !== "player") return;
    const newElan = elan + 1;
    setElan(newElan);
    const bonusCourage = Math.floor((stats.courage || 3) / 2);
    let dmg = rollDice(2, 8) + bonusCourage;
    let msgs = [];
    if (newElan >= 3) { dmg = dmg * 2; msgs.push(`🔥 COUP CRITIQUE ×2 !`); setElan(0); }
    if (enemyId === "chevalier_noir" && parades % 2 === 0 && parades > 0) {
      dmg = Math.floor(dmg / 2);
      msgs.push(`🛡️ Paré ! Dégâts réduits à ${dmg}.`);
    }
    setParades(p => p + 1);
    triggerShakeEnemy();
    const newEnemyPv = Math.max(0, enemyPv - dmg);
    setEnemyPv(newEnemyPv);
    msgs.push(`⚔️ ${dmg} dégâts infligés !`);
    if (newEnemyPv <= 0) {
      msgs.push(baseEnemy.victoireTexte);
      addLog(...msgs);
      setPhase("end"); setEndType("victoire");
      setTimeout(() => onVictoire(baseEnemy.loot), 2000);
    } else {
      msgs.push(`${baseEnemy.emoji} ${newEnemyPv} PV restants.`);
      addLog(...msgs);
      setPhase("enemy");
      setTimeout(() => tourEnnemi(newEnemyPv, playerPv), 1000);
    }
  };

  const tourEnnemi = (curEnemyPv, curPlayerPv) => {
    let msgs = [];
    let newPv = curPlayerPv;
    if (enemyId === "gobelin") {
      if (!volAttempted && Math.random() < 0.4) {
        setVolAttempted(true);
        const dmgB = rollDice(2, 5);
        newPv = Math.max(0, newPv - dmgB);
        msgs.push(`📋 Tract syndical ! Distraction ! ${dmgB} dégâts bonus !`);
      }
      if (renforts < 1 && curEnemyPv < baseEnemy.pvMax * 0.4 && Math.random() < 0.5) {
        setRenforts(r => r + 1);
        const dmgR = rollDice(2, 4);
        newPv = Math.max(0, newPv - dmgR);
        msgs.push(`📣 Renfort syndiqué ! ${dmgR} dégâts de pamphlet !`);
      }
    }
    const dmgBase = rollDice(...baseEnemy.attaque);
    const dmg = Math.max(0, dmgBase - (baseEnemy.defense || 0) - (stats.charisme > 8 ? 1 : 0));
    newPv = Math.max(0, newPv - dmg);
    setPlayerPv(newPv);
    triggerShakePlayer();
    msgs.push(`${baseEnemy.emoji} Attaque ! ${dmg} dégâts.`);
    if (newPv <= 0) {
      msgs.push(baseEnemy.defaiteTexte);
      addLog(...msgs);
      setPhase("end"); setEndType("defaite");
      setTimeout(() => onDefaite(), 2000);
    } else {
      msgs.push(`❤️ ${newPv}/${pvMaxPlayer} PV${newPv < pvMaxPlayer * 0.3 ? " ⚠️ CRITIQUE !" : ""}`);
      addLog(...msgs);
      setPhase("player");
    }
  };

  const esquive = () => {
    if (phase !== "player") return;
    setElan(0);
    const chance = Math.min(65, 30 + (stats.lachete || 5) * 3);
    if (Math.random() * 100 < chance) {
      addLog("💨 Esquive réussie !", "⚡ L'ennemi est déséquilibré.");
    } else {
      const dmg = rollDice(...baseEnemy.attaque) + 2;
      const newPv = Math.max(0, playerPv - dmg);
      setPlayerPv(newPv);
      triggerShakePlayer();
      addLog(`💨 Esquive ratée ! ${dmg} dégâts (coup anticipé) !`);
      if (newPv <= 0) { setPhase("end"); setEndType("defaite"); setTimeout(() => onDefaite(), 1500); return; }
      setPhase("enemy");
      setTimeout(() => tourEnnemi(enemyPv, newPv), 1000);
    }
  };

  const fuir = () => {
    const chance = Math.min(80, (stats.lachete || 5) * 8);
    if (Math.random() * 100 < chance) {
      addLog(baseEnemy.fuiteTexte, "🏃 Vous fuyez !"); setTimeout(() => onFuite(), 1200);
    } else {
      const dmg = rollDice(...baseEnemy.attaque);
      const newPv = Math.max(0, playerPv - dmg);
      setPlayerPv(newPv);
      triggerShakePlayer();
      addLog(`🏃 Fuite ratée ! Coup dans le dos ! ${dmg} dégâts.`);
      if (newPv <= 0) { setPhase("end"); setEndType("defaite"); setTimeout(() => onDefaite(), 1500); }
    }
  };

  const pvPct = Math.max(0, (playerPv / pvMaxPlayer) * 100);
  const enemyPct = Math.max(0, (enemyPv / baseEnemy.pvMax) * 100);
  const pvColor = pvPct > 50 ? "#2D6A4F" : pvPct > 25 ? "#D4A843" : "#C0392B";
  const enemyColor = enemyPct > 50 ? "#C0392B" : enemyPct > 25 ? "#D4A843" : "#7B5EA7";
  const playerSprite = PLAYER_SPRITES[selectedClass?.id] || PLAYER_SPRITES.chevalier;
  const enemySprite = ENEMY_SPRITES[enemyId] || ENEMY_SPRITES.bandit;

  const css = `
    @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-8px)} 75%{transform:translateX(8px)} }
    @keyframes flashRed { 0%,100%{filter:none} 50%{filter:brightness(3) saturate(0)} }
    @keyframes pokeBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
  `;

  return (
    <div style={{ background: "#1a1208", border: "2px solid rgba(212,168,67,0.3)", borderRadius: 16, overflow: "hidden", maxWidth: 680, margin: "0 auto" }}>
      <style>{css}</style>

      {/* ARENA */}
      <div style={{ background: "linear-gradient(180deg, #2a1a0a 0%, #1a1208 40%, #0d0a06 100%)", padding: "24px 32px 16px", position: "relative", minHeight: 220 }}>
        {/* Sol */}
        <div style={{ position: "absolute", bottom: 30, left: 0, right: 0, height: 2, background: "rgba(212,168,67,0.15)" }} />
        <div style={{ position: "absolute", bottom: 20, left: "10%", right: "10%", height: 8, background: "rgba(0,0,0,0.3)", borderRadius: "50%", filter: "blur(4px)" }} />

        {/* ENNEMI — en haut à gauche comme Pokémon */}
        <div style={{ position: "absolute", top: 16, left: 24, right: "50%", display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 11, color: "#a89070", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>{baseEnemy.nom}</div>
          <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: 8, padding: "6px 10px", border: "1px solid rgba(212,168,67,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7a5c2a", marginBottom: 4 }}>
              <span>PV</span><span style={{ color: enemyColor }}>{enemyPv}/{baseEnemy.pvMax}</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${enemyPct}%`, height: "100%", background: enemyColor, borderRadius: 100, transition: "width 0.4s" }} />
            </div>
          </div>
        </div>

        {/* JOUEUR stats — en haut à droite */}
        <div style={{ position: "absolute", top: 16, right: 24, left: "50%", display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 11, color: "#a89070", fontFamily: "'Cinzel', serif", letterSpacing: 1, textAlign: "right" }}>{selectedClass?.nom?.split(" ")[0]}</div>
          <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: 8, padding: "6px 10px", border: "1px solid rgba(212,168,67,0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#7a5c2a", marginBottom: 4 }}>
              <span>PV</span><span style={{ color: pvColor }}>{playerPv}/{pvMaxPlayer}</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 100, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${pvPct}%`, height: "100%", background: pvColor, borderRadius: 100, transition: "width 0.4s" }} />
            </div>
          </div>
          {elan >= 2 && <div style={{ fontSize: 10, color: "#D4A843", textAlign: "right", fontWeight: 700 }}>🔥 Élan ×{elan}</div>}
        </div>

        {/* SPRITES */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingTop: 80, paddingBottom: 10 }}>
          {/* Ennemi à gauche, face à droite */}
          <div style={{
            width: 90, height: 110, transform: "scaleX(-1)",
            animation: shakeEnemy ? "shake 0.4s ease" : (phase === "enemy" ? "pokeBounce 0.8s infinite" : "none"),
            filter: flashEnemy ? "brightness(3) saturate(0)" : endType === "victoire" ? "opacity(0.3) grayscale(1)" : "none",
            transition: "filter 0.2s",
          }} dangerouslySetInnerHTML={{ __html: enemySprite }} />

          {/* Joueur à droite, de dos comme Pokémon (légèrement plus grand) */}
          <div style={{
            width: 110, height: 130,
            animation: shakePlayer ? "shake 0.4s ease" : (phase === "player" ? "pokeBounce 1s infinite" : "none"),
            filter: flashPlayer ? "brightness(3) saturate(0)" : endType === "defaite" ? "opacity(0.3) grayscale(1)" : "none",
            transition: "filter 0.2s",
          }} dangerouslySetInnerHTML={{ __html: playerSprite }} />
        </div>
      </div>

      {/* LOG */}
      <div ref={logRef} style={{ background: "#0d0a06", borderTop: "1px solid rgba(212,168,67,0.1)", borderBottom: "1px solid rgba(212,168,67,0.1)", padding: "10px 20px", height: 80, overflowY: "auto" }}>
        {log.slice(-4).map((l, i) => (
          <div key={i} style={{
            fontSize: 13, lineHeight: 1.6, fontFamily: "serif",
            color: l.includes("CRITIQUE") || l.includes("Victoire") || l.includes("🏆") ? "#D4A843"
              : l.includes("💀") || l.includes("⚠️") ? "#C0392B"
              : i === log.slice(-4).length - 1 ? "#c8a87a" : "#7a5c2a",
            fontWeight: l.includes("CRITIQUE") ? 700 : 400,
          }}>{l}</div>
        ))}
      </div>

      {/* ACTIONS */}
      <div style={{ padding: "16px 20px", background: "#0d0a06" }}>
        {phase === "player" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <button onClick={attaque} style={{ background: "rgba(192,57,43,0.15)", border: "1px solid rgba(192,57,43,0.4)", color: "#C0392B", padding: "14px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              ⚔️ Attaquer {elan >= 2 ? <span style={{ fontSize: 11, color: "#D4A843" }}>🔥×{elan}</span> : ""}
            </button>
            <button onClick={esquive} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "14px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
              💨 Esquiver
            </button>
            <button onClick={fuir} style={{ background: "rgba(123,94,167,0.1)", border: "1px solid rgba(123,94,167,0.3)", color: "#7B5EA7", padding: "14px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
              🏃 Fuir
            </button>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 10, padding: "10px 14px", fontSize: 10, color: "#3a2810", lineHeight: 1.8, fontFamily: "serif" }}>
              Esquive ~{Math.min(65, 30 + (stats.lachete||5)*3)}%<br/>
              Fuite ~{Math.min(80, (stats.lachete||5)*8)}%<br/>
              Critique : 3 attaques 🔥
            </div>
          </div>
        )}
        {phase === "enemy" && (
          <div style={{ textAlign: "center", color: "#C0392B", fontSize: 14, padding: "14px", fontFamily: "serif", fontStyle: "italic" }}>
            {baseEnemy.nom} prépare son attaque...
          </div>
        )}
        {phase === "end" && (
          <div style={{ textAlign: "center", fontSize: 18, fontWeight: 700, color: endType === "victoire" ? "#2D6A4F" : "#C0392B", padding: "14px", fontFamily: "'Cinzel', serif", letterSpacing: 2 }}>
            {endType === "victoire" ? "🏆 VICTOIRE !" : "💀 DÉFAITE..."}
          </div>
        )}
      </div>
    </div>
  );
}
