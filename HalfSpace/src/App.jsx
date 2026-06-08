import { useState, useEffect, useCallback } from "react";

// ═══════════════════════════════════════════════
//  SHARED STYLES
// ═══════════════════════════════════════════════
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,900;1,900&family=Barlow:wght@400;500;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:#0a1628;overflow-x:hidden;}
  ::-webkit-scrollbar{width:5px;}
  ::-webkit-scrollbar-thumb{background:#1e3a52;border-radius:3px;}
  @keyframes fadeup{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  @keyframes fadein{from{opacity:0}to{opacity:1}}
  @keyframes ppulse{0%,100%{border-color:#2a4a60;}50%{border-color:rgba(245,200,66,0.45);}}
  @keyframes liveblink{0%,100%{opacity:1}50%{opacity:0.4}}
  @keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}

  .tab-btn{background:transparent;border:none;cursor:pointer;font-family:'Barlow Condensed',sans-serif;font-size:0.95rem;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:0.05em;padding:0.55rem 1.1rem;border-radius:6px;color:rgba(240,240,232,0.45);transition:all 0.2s;white-space:nowrap;}
  .tab-btn:hover{color:rgba(240,240,232,0.8);}
  .tab-btn.active{background:rgba(245,200,66,0.12);color:#f5c842;border:1px solid rgba(245,200,66,0.25);}
  .tab-btn.coming{color:rgba(240,240,232,0.25);cursor:default;}

  .game-card-hub{background:#0f2235;border:1.5px solid #1e3a52;border-radius:12px;padding:2rem;cursor:pointer;transition:all 0.22s;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:0.6rem;}
  .game-card-hub:hover{border-color:#f5c842;transform:translateY(-3px);box-shadow:0 12px 36px rgba(245,200,66,0.1);}
  .game-card-hub.coming-soon{cursor:default;opacity:0.6;}
  .game-card-hub.coming-soon:hover{transform:none;border-color:#1e3a52;box-shadow:none;}
  .game-card-hub.active-game{border-color:#f5c842;background:linear-gradient(135deg,#132b40,#0f2235);}

  .btn-gold{background:#f5c842;color:#0a1628;border:none;padding:0.85rem 2rem;font-family:'Barlow Condensed',sans-serif;font-size:1.1rem;font-weight:900;font-style:italic;letter-spacing:0.05em;text-transform:uppercase;border-radius:6px;cursor:pointer;transition:all 0.2s;}
  .btn-gold:hover{background:#f9d84a;transform:translateY(-2px);box-shadow:0 8px 22px rgba(245,200,66,0.25);}
  .btn-ghost{background:transparent;color:rgba(240,240,232,0.55);border:1px solid rgba(240,240,232,0.2);padding:0.7rem 1.3rem;font-family:'Barlow Condensed',sans-serif;font-size:0.95rem;font-weight:700;font-style:italic;text-transform:uppercase;letter-spacing:0.05em;border-radius:6px;cursor:pointer;transition:all 0.2s;}
  .btn-ghost:hover{border-color:#f5c842;color:#f5c842;}

  /* Squad builder specific */
  .f-card{background:#0f2235;border:1.5px solid #1e3a52;border-radius:10px;padding:1.2rem 1.5rem;cursor:pointer;transition:all 0.2s;}
  .f-card:hover,.f-card.sel{border-color:#f5c842;background:#132b40;transform:translateY(-2px);box-shadow:0 8px 28px rgba(245,200,66,0.12);}
  .mode-card{border-radius:12px;padding:1.6rem;cursor:pointer;transition:all 0.22s;border:2px solid transparent;flex:1;min-width:140px;}
  .mode-easy{background:linear-gradient(135deg,#0f2e1a,#1a6b2f22);border-color:#1e5a2f;}
  .mode-easy:hover,.mode-easy.sel{border-color:#4ddb82;box-shadow:0 8px 28px rgba(77,219,130,0.15);}
  .mode-hard{background:linear-gradient(135deg,#2a0f0f,#6b1a1a22);border-color:#5a1e1e;}
  .mode-hard:hover,.mode-hard.sel{border-color:#ff5a5a;box-shadow:0 8px 28px rgba(255,90,90,0.15);}
  .pos-node{position:absolute;transform:translate(-50%,-50%);cursor:pointer;z-index:2;}
  .pos-inner{width:52px;height:52px;border-radius:50%;border:2px solid #2a4a60;background:#0f2235;display:flex;align-items:center;justify-content:center;flex-direction:column;transition:all 0.18s;font-size:0.58rem;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:rgba(240,240,232,0.5);box-shadow:0 4px 14px rgba(0,0,0,0.4);}
  .pos-inner.filled{border-color:#f5c842;background:linear-gradient(135deg,#1a6b2f,#0f4a20);color:#f5c842;}
  .pos-inner.filled.hard{border-color:#ff5a5a;background:linear-gradient(135deg,#4a1a1a,#2a0a0a);}
  .pos-inner.empty{animation:ppulse 2s ease infinite;}
  .pos-node:hover .pos-inner{transform:scale(1.12);border-color:#f5c842;}
  .p-opt{background:#0f2235;border:1.5px solid #1e3a52;border-radius:10px;padding:0.85rem 1rem;cursor:pointer;transition:all 0.18s;display:flex;align-items:center;gap:0.85rem;}
  .p-opt:hover{border-color:#f5c842;background:#132b40;transform:translateX(4px);}
  .r-badge{width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-size:1rem;font-weight:900;font-style:italic;flex-shrink:0;}
  .overlay{position:fixed;inset:0;background:rgba(0,0,0,0.8);backdrop-filter:blur(8px);z-index:100;display:flex;align-items:center;justify-content:center;padding:1rem;animation:fadein 0.2s ease;}
  .mbox{background:#0f2235;border:1px solid #f5c842;border-radius:14px;padding:1.8rem;width:100%;max-width:430px;animation:fadeup 0.25s ease;max-height:90vh;overflow-y:auto;}
  .hl-card{background:#0f2235;border:1px solid #1e3a52;border-left:3px solid #f5c842;border-radius:6px;padding:0.7rem 0.9rem;font-size:0.83rem;color:rgba(240,240,232,0.7);line-height:1.5;}
  .tr-row{display:grid;grid-template-columns:26px 1fr 28px 28px 28px 34px 38px;gap:0.3rem;align-items:center;padding:0.48rem 0.7rem;border-radius:5px;font-size:0.78rem;transition:background 0.15s;}
  .tr-row:hover{background:rgba(245,200,66,0.04);}
  .tr-row.mine{background:rgba(245,200,66,0.08);border:1px solid rgba(245,200,66,0.2);}
`;

// ═══════════════════════════════════════════════
//  PLAYER DATABASE (full 316-player pool)
// ═══════════════════════════════════════════════
const PLAYERS = {
  GK:[
    {name:"Peter Schmeichel",club:"Man Utd",rating:95,era:"90s–00s",nat:"🇩🇰"},
    {name:"Alisson Becker",club:"Liverpool",rating:93,era:"10s–20s",nat:"🇧🇷"},
    {name:"Edwin van der Sar",club:"Man Utd",rating:91,era:"00s–10s",nat:"🇳🇱"},
    {name:"Ederson",club:"Man City",rating:91,era:"10s–20s",nat:"🇧🇷"},
    {name:"David de Gea",club:"Man Utd",rating:90,era:"10s–20s",nat:"🇪🇸"},
    {name:"David Seaman",club:"Arsenal",rating:88,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Hugo Lloris",club:"Spurs",rating:88,era:"10s–20s",nat:"🇫🇷"},
    {name:"Pepe Reina",club:"Liverpool",rating:87,era:"00s–10s",nat:"🇪🇸"},
    {name:"Kasper Schmeichel",club:"Leicester",rating:85,era:"10s–20s",nat:"🇩🇰"},
    {name:"Joe Hart",club:"Man City",rating:85,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Shay Given",club:"Newcastle",rating:84,era:"00s",nat:"🇮🇪"},
    {name:"Mark Schwarzer",club:"Fulham/Chelsea",rating:83,era:"00s–10s",nat:"🇦🇺"},
    {name:"Tim Howard",club:"Everton",rating:83,era:"00s–10s",nat:"🇺🇸"},
    {name:"Nigel Martyn",club:"Leeds/Everton",rating:83,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Brad Friedel",club:"Blackburn/Villa",rating:82,era:"00s",nat:"🇺🇸"},
    {name:"Nick Pope",club:"Burnley/Newcastle",rating:82,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Carlo Cudicini",club:"Chelsea",rating:82,era:"00s",nat:"🇮🇹"},
    {name:"Paul Robinson",club:"Leeds/Spurs",rating:81,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Jerzy Dudek",club:"Liverpool",rating:81,era:"00s",nat:"🇵🇱"},
    {name:"Lukasz Fabianski",club:"Arsenal/Swansea/West Ham",rating:81,era:"00s–20s",nat:"🇵🇱"},
    {name:"Rui Patrício",club:"Wolves",rating:83,era:"10s–20s",nat:"🇵🇹"},
    {name:"Robert Green",club:"West Ham",rating:80,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Asmir Begović",club:"Stoke/Chelsea",rating:80,era:"10s",nat:"🇧🇦"},
    {name:"David James",club:"Liverpool/Man City/Portsmouth",rating:80,era:"90s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Fraser Forster",club:"Southampton/Spurs",rating:79,era:"10s–20s",nat:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},
  ],
  RB:[
    {name:"Trent Alexander-Arnold",club:"Liverpool",rating:90,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Kyle Walker",club:"Man City",rating:88,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Gary Neville",club:"Man Utd",rating:87,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Reece James",club:"Chelsea",rating:87,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"César Azpilicueta",club:"Chelsea",rating:85,era:"10s–20s",nat:"🇪🇸"},
    {name:"Lauren",club:"Arsenal",rating:84,era:"00s",nat:"🇨🇲"},
    {name:"Bacary Sagna",club:"Arsenal/Man City",rating:84,era:"00s–10s",nat:"🇫🇷"},
    {name:"Glen Johnson",club:"Chelsea/Liverpool",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Joël Matip",club:"Liverpool",rating:82,era:"10s–20s",nat:"🇨🇲"},
    {name:"Rafael da Silva",club:"Man Utd",rating:82,era:"00s–10s",nat:"🇧🇷"},
    {name:"Séamus Coleman",club:"Everton",rating:82,era:"10s–20s",nat:"🇮🇪"},
    {name:"Stephen Carr",club:"Spurs/Newcastle",rating:81,era:"90s–00s",nat:"🇮🇪"},
    {name:"Micah Richards",club:"Man City",rating:81,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Nathaniel Clyne",club:"Southampton/Liverpool",rating:81,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Aaron Wan-Bissaka",club:"Crystal Palace/Man Utd",rating:80,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Richard Dunne",club:"Man City/Villa",rating:79,era:"00s–10s",nat:"🇮🇪"},
    {name:"Phil Neville",club:"Man Utd/Everton",rating:79,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Matt Doherty",club:"Wolves/Spurs",rating:79,era:"10s–20s",nat:"🇮🇪"},
    {name:"Luke Young",club:"Charlton/Middlesbrough",rating:78,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Chris Gunter",club:"Spurs/Nottm Forest",rating:74,era:"00s–10s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
  ],
  CB:[
    {name:"Rio Ferdinand",club:"Man Utd",rating:93,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Virgil van Dijk",club:"Liverpool",rating:93,era:"10s–20s",nat:"🇳🇱"},
    {name:"John Terry",club:"Chelsea",rating:92,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Nemanja Vidić",club:"Man Utd",rating:92,era:"00s–10s",nat:"🇷🇸"},
    {name:"Vincent Kompany",club:"Man City",rating:91,era:"00s–10s",nat:"🇧🇪"},
    {name:"Ruben Dias",club:"Man City",rating:91,era:"20s",nat:"🇵🇹"},
    {name:"Tony Adams",club:"Arsenal",rating:90,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Sol Campbell",club:"Arsenal/Spurs",rating:90,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ricardo Carvalho",club:"Chelsea",rating:89,era:"00s–10s",nat:"🇵🇹"},
    {name:"Marcel Desailly",club:"Chelsea",rating:88,era:"90s–00s",nat:"🇫🇷"},
    {name:"Gary Pallister",club:"Man Utd",rating:87,era:"90s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Laurent Blanc",club:"Man Utd",rating:87,era:"00s",nat:"🇫🇷"},
    {name:"Jamie Carragher",club:"Liverpool",rating:87,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"John Stones",club:"Man City",rating:86,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"William Gallas",club:"Chelsea/Arsenal",rating:85,era:"00s–10s",nat:"🇫🇷"},
    {name:"Sami Hyypiä",club:"Liverpool",rating:85,era:"00s",nat:"🇫🇮"},
    {name:"Martin Keown",club:"Arsenal",rating:85,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Steve Bruce",club:"Man Utd",rating:84,era:"90s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ledley King",club:"Spurs",rating:84,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Gary Cahill",club:"Chelsea/Villa",rating:83,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Joleon Lescott",club:"Man City/Everton",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Harry Maguire",club:"Man Utd",rating:82,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Michael Dawson",club:"Spurs",rating:81,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Wes Brown",club:"Man Utd",rating:80,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Robert Huth",club:"Chelsea/Leicester",rating:80,era:"00s–10s",nat:"🇩🇪"},
    {name:"Jonathan Woodgate",club:"Leeds/Newcastle/Spurs",rating:80,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Chris Smalling",club:"Man Utd",rating:80,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Matthew Upson",club:"Arsenal/West Ham",rating:79,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ugo Ehiogu",club:"Villa/Middlesbrough",rating:79,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Sylvain Distin",club:"Man City/Everton",rating:79,era:"00s–10s",nat:"🇫🇷"},
    {name:"Luke Ayling",club:"Leeds",rating:76,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  ],
  LB:[
    {name:"Ashley Cole",club:"Arsenal/Chelsea",rating:93,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Andrew Robertson",club:"Liverpool",rating:88,era:"10s–20s",nat:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},
    {name:"Patrice Evra",club:"Man Utd",rating:88,era:"00s–10s",nat:"🇫🇷"},
    {name:"Denis Irwin",club:"Man Utd",rating:88,era:"90s–00s",nat:"🇮🇪"},
    {name:"Stuart Pearce",club:"Nottm Forest/Man City",rating:85,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Nigel Winterburn",club:"Arsenal",rating:84,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Leighton Baines",club:"Everton",rating:84,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Luke Shaw",club:"Man Utd",rating:83,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ben Chilwell",club:"Leicester/Chelsea",rating:82,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Marcos Alonso",club:"Chelsea",rating:82,era:"10s–20s",nat:"🇪🇸"},
    {name:"Kieran Tierney",club:"Arsenal",rating:82,era:"20s",nat:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},
    {name:"Ryan Bertrand",club:"Chelsea/Southampton",rating:80,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Wayne Bridge",club:"Chelsea/Man City",rating:80,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Alan Wright",club:"Aston Villa",rating:76,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Celestine Babayaro",club:"Newcastle",rating:76,era:"00s",nat:"🇳🇬"},
  ],
  CDM:[
    {name:"Roy Keane",club:"Man Utd",rating:94,era:"90s–00s",nat:"🇮🇪"},
    {name:"Patrick Vieira",club:"Arsenal/Man City",rating:94,era:"90s–00s",nat:"🇫🇷"},
    {name:"Rodri",club:"Man City",rating:93,era:"20s",nat:"🇪🇸"},
    {name:"N'Golo Kanté",club:"Leicester/Chelsea",rating:92,era:"10s–20s",nat:"🇫🇷"},
    {name:"Claude Makélélé",club:"Chelsea",rating:91,era:"00s",nat:"🇫🇷"},
    {name:"Yaya Touré",club:"Man City",rating:90,era:"10s",nat:"🇨🇮"},
    {name:"Fernandinho",club:"Man City",rating:88,era:"10s–20s",nat:"🇧🇷"},
    {name:"Declan Rice",club:"West Ham/Arsenal",rating:88,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Michael Essien",club:"Chelsea",rating:87,era:"00s–10s",nat:"🇬🇭"},
    {name:"Nemanja Matić",club:"Chelsea/Man Utd",rating:85,era:"10s",nat:"🇷🇸"},
    {name:"Gilberto Silva",club:"Arsenal",rating:83,era:"00s",nat:"🇧🇷"},
    {name:"Owen Hargreaves",club:"Man Utd",rating:82,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Wilfred Ndidi",club:"Leicester",rating:81,era:"10s–20s",nat:"🇳🇬"},
    {name:"Gareth Barry",club:"Villa/Man City/Everton",rating:81,era:"90s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Granit Xhaka",club:"Arsenal",rating:81,era:"10s–20s",nat:"🇨🇭"},
    {name:"Nigel de Jong",club:"Man City",rating:80,era:"00s–10s",nat:"🇳🇱"},
    {name:"Kalvin Phillips",club:"Leeds/Man City",rating:79,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Victor Wanyama",club:"Southampton/Spurs",rating:79,era:"10s",nat:"🇰🇪"},
    {name:"Scott Parker",club:"West Ham/Spurs/Fulham",rating:79,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Moussa Sissoko",club:"Newcastle/Spurs",rating:79,era:"10s–20s",nat:"🇫🇷"},
    {name:"Robbie Savage",club:"Leicester/Birmingham/Blackburn",rating:76,era:"90s–00s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
    {name:"Cheikhou Kouyaté",club:"West Ham/Crystal Palace",rating:76,era:"10s–20s",nat:"🇸🇳"},
    {name:"Mohamed Diamé",club:"West Ham/Hull",rating:76,era:"10s",nat:"🇸🇳"},
  ],
  CM:[
    {name:"Kevin De Bruyne",club:"Man City",rating:96,era:"10s–20s",nat:"🇧🇪"},
    {name:"Steven Gerrard",club:"Liverpool",rating:94,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Frank Lampard",club:"Chelsea",rating:93,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Paul Scholes",club:"Man Utd",rating:92,era:"90s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Cesc Fàbregas",club:"Arsenal/Chelsea",rating:90,era:"00s–10s",nat:"🇪🇸"},
    {name:"David Beckham",club:"Man Utd",rating:90,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Luka Modrić",club:"Spurs",rating:88,era:"00s–10s",nat:"🇭🇷"},
    {name:"Bruno Fernandes",club:"Man Utd",rating:88,era:"20s",nat:"🇵🇹"},
    {name:"Carlos Tévez",club:"Man City/Man Utd",rating:87,era:"00s–10s",nat:"🇦🇷"},
    {name:"Gary Speed",club:"Leeds/Newcastle/Bolton",rating:83,era:"90s–00s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
    {name:"Michael Carrick",club:"Man Utd",rating:84,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Dele Alli",club:"Spurs",rating:83,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Dietmar Hamann",club:"Liverpool",rating:82,era:"00s",nat:"🇩🇪"},
    {name:"James Milner",club:"Man City/Liverpool/Brighton",rating:82,era:"00s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Jack Wilshere",club:"Arsenal",rating:82,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Mason Mount",club:"Chelsea/Man Utd",rating:82,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Yohan Cabaye",club:"Newcastle/Crystal Palace",rating:80,era:"10s",nat:"🇫🇷"},
    {name:"Barry Ferguson",club:"Blackburn",rating:80,era:"00s",nat:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},
    {name:"Emre Can",club:"Liverpool",rating:79,era:"10s",nat:"🇩🇪"},
    {name:"Lee Bowyer",club:"Leeds/Newcastle/West Ham",rating:79,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Morgan Schneiderlin",club:"Southampton/Man Utd/Everton",rating:79,era:"10s",nat:"🇫🇷"},
    {name:"Stephen Ireland",club:"Man City",rating:78,era:"00s–10s",nat:"🇮🇪"},
    {name:"Sandro",club:"Spurs",rating:77,era:"10s",nat:"🇧🇷"},
    {name:"Joe Allen",club:"Liverpool/Swansea/Stoke",rating:77,era:"10s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
    {name:"Adel Taarabt",club:"QPR/Fulham",rating:76,era:"10s",nat:"🇲🇦"},
    {name:"Tom Cleverley",club:"Man Utd/Everton",rating:75,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Lee Sharpe",club:"Man Utd",rating:79,era:"90s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  ],
  AM:[
    {name:"Dennis Bergkamp",club:"Arsenal",rating:95,era:"90s–00s",nat:"🇳🇱"},
    {name:"David Silva",club:"Man City",rating:93,era:"10s",nat:"🇪🇸"},
    {name:"Santi Cazorla",club:"Arsenal",rating:89,era:"10s",nat:"🇪🇸"},
    {name:"Gianfranco Zola",club:"Chelsea",rating:90,era:"90s–00s",nat:"🇮🇹"},
    {name:"Riyad Mahrez",club:"Leicester/Man City",rating:88,era:"10s–20s",nat:"🇩🇿"},
    {name:"Alexis Sánchez",club:"Arsenal/Man Utd",rating:88,era:"10s",nat:"🇨🇱"},
    {name:"Philippe Coutinho",club:"Liverpool",rating:88,era:"10s",nat:"🇧🇷"},
    {name:"Christian Eriksen",club:"Spurs/Man Utd/Brentford",rating:87,era:"10s–20s",nat:"🇩🇰"},
    {name:"Mesut Özil",club:"Arsenal",rating:87,era:"10s",nat:"🇩🇪"},
    {name:"Juan Mata",club:"Chelsea/Man Utd",rating:87,era:"10s",nat:"🇪🇸"},
    {name:"Samir Nasri",club:"Arsenal/Man City",rating:86,era:"00s–10s",nat:"🇫🇷"},
    {name:"Matt Le Tissier",club:"Southampton",rating:84,era:"90s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Hakim Ziyech",club:"Chelsea",rating:82,era:"20s",nat:"🇲🇦"},
    {name:"Joe Cole",club:"West Ham/Chelsea",rating:83,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Craig Bellamy",club:"Newcastle/Man City",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
    {name:"Nwankwo Kanu",club:"Arsenal/West Brom/Portsmouth",rating:81,era:"90s–00s",nat:"🇳🇬"},
    {name:"Juninho Paulista",club:"Middlesbrough",rating:80,era:"90s–00s",nat:"🇧🇷"},
    {name:"Marc-Vivien Foé",club:"West Ham/Man City",rating:80,era:"90s–00s",nat:"🇨🇲"},
    {name:"Georgi Kinkladze",club:"Man City",rating:80,era:"90s",nat:"🇬🇪"},
    {name:"Nolberto Solano",club:"Newcastle/Villa",rating:79,era:"90s–00s",nat:"🇵🇪"},
    {name:"Kevin Nolan",club:"Bolton/Newcastle/West Ham",rating:77,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ali Dia",club:"Southampton",rating:52,era:"90s",nat:"🇸🇳"},
  ],
  RW:[
    {name:"Cristiano Ronaldo",club:"Man Utd",rating:95,era:"00s–10s",nat:"🇵🇹"},
    {name:"Mohamed Salah",club:"Liverpool",rating:95,era:"10s–20s",nat:"🇪🇬"},
    {name:"Ryan Giggs",club:"Man Utd",rating:92,era:"90s–10s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
    {name:"Sadio Mané",club:"Southampton/Liverpool",rating:91,era:"10s–20s",nat:"🇸🇳"},
    {name:"Marc Overmars",club:"Arsenal",rating:88,era:"90s–00s",nat:"🇳🇱"},
    {name:"Arjen Robben",club:"Chelsea",rating:88,era:"00s",nat:"🇳🇱"},
    {name:"Leroy Sané",club:"Man City",rating:88,era:"10s",nat:"🇩🇪"},
    {name:"Raheem Sterling",club:"Liverpool/Man City",rating:88,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"David Beckham (RM)",club:"Man Utd",rating:88,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Antonio Valencia",club:"Man Utd",rating:85,era:"00s–10s",nat:"🇪🇨"},
    {name:"Andrei Kanchelskis",club:"Man Utd/Everton",rating:83,era:"90s",nat:"🇷🇺"},
    {name:"Shaun Wright-Phillips",club:"Man City/Chelsea",rating:83,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Nani",club:"Man Utd",rating:84,era:"00s–10s",nat:"🇵🇹"},
    {name:"Gabriel Jesus",club:"Man City/Arsenal",rating:83,era:"10s–20s",nat:"🇧🇷"},
    {name:"Jarrod Bowen",club:"West Ham",rating:83,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Damien Duff",club:"Blackburn/Chelsea",rating:84,era:"00s",nat:"🇮🇪"},
    {name:"Theo Walcott",club:"Arsenal/Everton",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Pablo Zabaleta",club:"Man City",rating:82,era:"00s–10s",nat:"🇦🇷"},
    {name:"Alex Oxlade-Chamberlain",club:"Arsenal/Liverpool",rating:81,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Adama Traoré",club:"Wolves/Spurs",rating:79,era:"10s–20s",nat:"🇪🇸"},
    {name:"Victor Moses",club:"Chelsea/Crystal Palace",rating:78,era:"10s",nat:"🇳🇬"},
    {name:"El Hadji Diouf",club:"Liverpool/Bolton",rating:78,era:"00s",nat:"🇸🇳"},
    {name:"Kevin Kilbane",club:"Sunderland/Everton/Wigan",rating:76,era:"90s–00s",nat:"🇮🇪"},
    {name:"Robbie Keane (wide)",club:"Spurs/Liverpool",rating:82,era:"90s–00s–10s",nat:"🇮🇪"},
  ],
  LW:[
    {name:"Thierry Henry",club:"Arsenal",rating:97,era:"00s",nat:"🇫🇷"},
    {name:"Eden Hazard",club:"Chelsea",rating:93,era:"10s",nat:"🇧🇪"},
    {name:"Robert Pires",club:"Arsenal",rating:91,era:"00s",nat:"🇫🇷"},
    {name:"Bukayo Saka",club:"Arsenal",rating:89,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Phil Foden",club:"Man City",rating:89,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Alexis Sánchez (LW)",club:"Arsenal",rating:88,era:"10s",nat:"🇨🇱"},
    {name:"Marc Overmars (LW)",club:"Arsenal",rating:88,era:"90s–00s",nat:"🇳🇱"},
    {name:"Marcus Rashford",club:"Man Utd",rating:86,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Damien Duff (LW)",club:"Chelsea/Newcastle",rating:84,era:"00s",nat:"🇮🇪"},
    {name:"Wilfried Zaha",club:"Crystal Palace",rating:84,era:"10s–20s",nat:"🇨🇮"},
    {name:"Anthony Martial",club:"Man Utd",rating:83,era:"10s–20s",nat:"🇫🇷"},
    {name:"Eidur Gudjohnsen",club:"Chelsea/Bolton",rating:83,era:"00s",nat:"🇮🇸"},
    {name:"Shaun Wright-Phillips (LW)",club:"Man City",rating:83,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Craig Bellamy (LW)",club:"Newcastle/Man City",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
    {name:"Luis García",club:"Liverpool",rating:82,era:"00s",nat:"🇪🇸"},
    {name:"Stewart Downing",club:"Middlesbrough/Liverpool/West Ham",rating:78,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Gabriel Agbonlahor",club:"Aston Villa",rating:78,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Yannick Bolasie",club:"Crystal Palace/Everton",rating:78,era:"10s",nat:"🇨🇩"},
    {name:"Jermaine Pennant",club:"Arsenal/Birmingham/Liverpool",rating:76,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Nolberto Solano (LW)",club:"Newcastle",rating:79,era:"90s–00s",nat:"🇵🇪"},
  ],
  ST:[
    {name:"Thierry Henry",club:"Arsenal",rating:97,era:"00s",nat:"🇫🇷"},
    {name:"Erling Haaland",club:"Man City",rating:96,era:"20s",nat:"🇳🇴"},
    {name:"Alan Shearer",club:"Blackburn/Newcastle",rating:94,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Sergio Agüero",club:"Man City",rating:93,era:"10s–20s",nat:"🇦🇷"},
    {name:"Wayne Rooney",club:"Everton/Man Utd",rating:92,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Didier Drogba",club:"Chelsea",rating:91,era:"00s–10s",nat:"🇨🇮"},
    {name:"Ruud van Nistelrooy",club:"Man Utd",rating:91,era:"00s",nat:"🇳🇱"},
    {name:"Robin van Persie",club:"Arsenal/Man Utd",rating:91,era:"00s–10s",nat:"🇳🇱"},
    {name:"Harry Kane",club:"Spurs",rating:91,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Fernando Torres",club:"Liverpool/Chelsea",rating:89,era:"00s–10s",nat:"🇪🇸"},
    {name:"Carlos Tévez",club:"Man City/Man Utd",rating:88,era:"00s–10s",nat:"🇦🇷"},
    {name:"Michael Owen",club:"Liverpool",rating:88,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Robbie Fowler",club:"Liverpool/Leeds/Man City",rating:87,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Jimmy Floyd Hasselbaink",club:"Leeds/Chelsea",rating:87,era:"90s–00s",nat:"🇳🇱"},
    {name:"Dwight Yorke",club:"Villa/Man Utd",rating:87,era:"90s–00s",nat:"🇹🇹"},
    {name:"Jamie Vardy",club:"Leicester",rating:85,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Romelu Lukaku",club:"Everton/Man Utd/Chelsea",rating:85,era:"10s–20s",nat:"🇧🇪"},
    {name:"Les Ferdinand",club:"QPR/Newcastle/Spurs",rating:85,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Andrew Cole",club:"Newcastle/Man Utd",rating:86,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Marcus Rashford (ST)",club:"Man Utd",rating:86,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ollie Watkins",club:"Brentford/Villa",rating:84,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Jermain Defoe",club:"West Ham/Spurs/Sunderland",rating:84,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ivan Toney",club:"Brentford/Arsenal",rating:83,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ole Gunnar Solskjær",club:"Man Utd",rating:83,era:"90s–00s",nat:"🇳🇴"},
    {name:"Gabriel Jesus",club:"Man City/Arsenal",rating:83,era:"10s–20s",nat:"🇧🇷"},
    {name:"Teddy Sheringham",club:"Man Utd/West Ham",rating:82,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Robbie Keane",club:"Spurs/Liverpool/Leeds",rating:82,era:"90s–00s–10s",nat:"🇮🇪"},
    {name:"Darren Bent",club:"Charlton/Spurs/Villa/Sunderland",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Mark Viduka",club:"Leeds/Newcastle/Middlesbrough",rating:81,era:"00s",nat:"🇦🇺"},
    {name:"Nwankwo Kanu (ST)",club:"Arsenal/West Brom/Portsmouth",rating:81,era:"90s–00s",nat:"🇳🇬"},
    {name:"Chris Sutton",club:"Blackburn/Chelsea/Villa",rating:80,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Emile Heskey",club:"Liverpool/Birmingham/Wigan",rating:79,era:"90s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Peter Crouch",club:"Liverpool/Portsmouth/Spurs/Stoke",rating:78,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Duncan Ferguson",club:"Everton/Newcastle",rating:79,era:"90s–00s",nat:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},
    {name:"Dion Dublin",club:"Coventry/Villa",rating:78,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Kevin Davies",club:"Bolton",rating:77,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Niall Quinn",club:"Man City/Sunderland",rating:75,era:"90s–00s",nat:"🇮🇪"},
    {name:"Jan-Åge Fjørtoft",club:"Middlesbrough/Sheffield Utd",rating:72,era:"90s",nat:"🇳🇴"},
  ],
  CB3:[
    {name:"Sol Campbell",club:"Arsenal/Spurs",rating:90,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Rio Ferdinand",club:"Man Utd",rating:93,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Virgil van Dijk",club:"Liverpool",rating:93,era:"10s–20s",nat:"🇳🇱"},
    {name:"John Terry",club:"Chelsea",rating:92,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ruben Dias",club:"Man City",rating:91,era:"20s",nat:"🇵🇹"},
    {name:"Ricardo Carvalho",club:"Chelsea",rating:89,era:"00s–10s",nat:"🇵🇹"},
    {name:"Marcel Desailly",club:"Chelsea",rating:88,era:"90s–00s",nat:"🇫🇷"},
    {name:"Gary Pallister",club:"Man Utd",rating:87,era:"90s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Laurent Blanc",club:"Man Utd",rating:87,era:"00s",nat:"🇫🇷"},
    {name:"Martin Keown",club:"Arsenal",rating:85,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ledley King",club:"Spurs",rating:84,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Steve Bruce",club:"Man Utd",rating:84,era:"90s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Gary Cahill",club:"Chelsea/Villa",rating:83,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Joleon Lescott",club:"Man City/Everton",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Robert Huth",club:"Chelsea/Leicester",rating:80,era:"00s–10s",nat:"🇩🇪"},
    {name:"Richard Dunne",club:"Man City",rating:80,era:"00s–10s",nat:"🇮🇪"},
    {name:"Wes Brown",club:"Man Utd",rating:80,era:"00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ugo Ehiogu",club:"Villa/Middlesbrough",rating:79,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  ],
  WB:[
    {name:"Ashley Cole",club:"Arsenal/Chelsea",rating:93,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Trent Alexander-Arnold",club:"Liverpool",rating:90,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Andrew Robertson",club:"Liverpool",rating:88,era:"10s–20s",nat:"🏴󠁧󠁢󠁳󠁣󠁴󠁿"},
    {name:"Kyle Walker",club:"Man City",rating:88,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Patrice Evra",club:"Man Utd",rating:88,era:"00s–10s",nat:"🇫🇷"},
    {name:"Denis Irwin",club:"Man Utd",rating:88,era:"90s–00s",nat:"🇮🇪"},
    {name:"Gary Neville",club:"Man Utd",rating:87,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Reece James",club:"Chelsea",rating:87,era:"20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"César Azpilicueta",club:"Chelsea",rating:85,era:"10s–20s",nat:"🇪🇸"},
    {name:"Stuart Pearce",club:"Nottm Forest/Man City",rating:85,era:"90s–00s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Leighton Baines",club:"Everton",rating:84,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Bacary Sagna",club:"Arsenal/Man City",rating:84,era:"00s–10s",nat:"🇫🇷"},
    {name:"Luke Shaw",club:"Man Utd",rating:83,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ben Chilwell",club:"Chelsea",rating:82,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Glen Johnson",club:"Chelsea/Liverpool",rating:82,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Marcos Alonso",club:"Chelsea",rating:82,era:"10s–20s",nat:"🇪🇸"},
    {name:"Nathaniel Clyne",club:"Southampton/Liverpool",rating:81,era:"10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Wayne Bridge",club:"Chelsea/Man City",rating:80,era:"00s–10s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Ryan Bertrand",club:"Chelsea/Southampton",rating:80,era:"10s–20s",nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
    {name:"Stephen Ward",club:"Burnley",rating:74,era:"10s",nat:"🇮🇪"},
  ],
};

const FORMATIONS = {
  "4-4-2":{label:"4-4-2",desc:"Classic English. Twin strikers. Box to box.",positions:[
    {id:"GK",label:"GK",posType:"GK",x:50,y:87},{id:"RB",label:"RB",posType:"RB",x:82,y:70},
    {id:"CB1",label:"CB",posType:"CB",x:62,y:70},{id:"CB2",label:"CB",posType:"CB",x:38,y:70},
    {id:"LB",label:"LB",posType:"LB",x:18,y:70},{id:"RM",label:"RM",posType:"RW",x:82,y:48},
    {id:"CM1",label:"CM",posType:"CM",x:62,y:48},{id:"CM2",label:"CM",posType:"CM",x:38,y:48},
    {id:"LM",label:"LM",posType:"LW",x:18,y:48},{id:"ST1",label:"ST",posType:"ST",x:62,y:22},
    {id:"ST2",label:"ST",posType:"ST",x:38,y:22},
  ]},
  "4-3-3":{label:"4-3-3",desc:"Attacking trident. High press. Full width.",positions:[
    {id:"GK",label:"GK",posType:"GK",x:50,y:87},{id:"RB",label:"RB",posType:"RB",x:82,y:70},
    {id:"CB1",label:"CB",posType:"CB",x:62,y:70},{id:"CB2",label:"CB",posType:"CB",x:38,y:70},
    {id:"LB",label:"LB",posType:"LB",x:18,y:70},{id:"CM1",label:"CM",posType:"CM",x:72,y:50},
    {id:"CDM",label:"CDM",posType:"CDM",x:50,y:54},{id:"CM2",label:"CM",posType:"CM",x:28,y:50},
    {id:"RW",label:"RW",posType:"RW",x:78,y:24},{id:"ST",label:"ST",posType:"ST",x:50,y:18},
    {id:"LW",label:"LW",posType:"LW",x:22,y:24},
  ]},
  "4-2-3-1":{label:"4-2-3-1",desc:"Modern & controlled. Double pivot shields defence.",positions:[
    {id:"GK",label:"GK",posType:"GK",x:50,y:87},{id:"RB",label:"RB",posType:"RB",x:82,y:70},
    {id:"CB1",label:"CB",posType:"CB",x:62,y:70},{id:"CB2",label:"CB",posType:"CB",x:38,y:70},
    {id:"LB",label:"LB",posType:"LB",x:18,y:70},{id:"CDM1",label:"CDM",posType:"CDM",x:62,y:54},
    {id:"CDM2",label:"CDM",posType:"CDM",x:38,y:54},{id:"RW",label:"RW",posType:"RW",x:78,y:36},
    {id:"AM",label:"AM",posType:"AM",x:50,y:34},{id:"LW",label:"LW",posType:"LW",x:22,y:36},
    {id:"ST",label:"ST",posType:"ST",x:50,y:18},
  ]},
  "3-4-3":{label:"3-4-3",desc:"Bold. Wing backs provide width. Fluid attack.",positions:[
    {id:"GK",label:"GK",posType:"GK",x:50,y:87},{id:"CB1",label:"CB",posType:"CB",x:70,y:72},
    {id:"CB2",label:"CB",posType:"CB",x:50,y:72},{id:"CB3",label:"CB",posType:"CB3",x:30,y:72},
    {id:"RWB",label:"RWB",posType:"WB",x:85,y:52},{id:"CM1",label:"CM",posType:"CM",x:63,y:50},
    {id:"CM2",label:"CM",posType:"CM",x:37,y:50},{id:"LWB",label:"LWB",posType:"WB",x:15,y:52},
    {id:"RW",label:"RW",posType:"RW",x:75,y:24},{id:"ST",label:"ST",posType:"ST",x:50,y:18},
    {id:"LW",label:"LW",posType:"LW",x:25,y:24},
  ]},
  "5-3-2":{label:"5-3-2",desc:"Defensively solid. Counter-attack threat.",positions:[
    {id:"GK",label:"GK",posType:"GK",x:50,y:87},{id:"RWB",label:"RWB",posType:"WB",x:88,y:68},
    {id:"CB1",label:"CB",posType:"CB",x:69,y:72},{id:"CB2",label:"CB",posType:"CB",x:50,y:74},
    {id:"CB3",label:"CB",posType:"CB3",x:31,y:72},{id:"LWB",label:"LWB",posType:"WB",x:12,y:68},
    {id:"CM1",label:"CM",posType:"CM",x:68,y:50},{id:"CM2",label:"CM",posType:"CM",x:50,y:48},
    {id:"CM3",label:"CM",posType:"CM",x:32,y:50},{id:"ST1",label:"ST",posType:"ST",x:63,y:22},
    {id:"ST2",label:"ST",posType:"ST",x:37,y:22},
  ]},
};

// ── helpers ──────────────────────────────────
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function getOptions(pt, pickedNames=[]){
  const pool=(PLAYERS[pt]||PLAYERS.CM).filter(p=>!pickedNames.includes(p.name));
  return shuffle(pool.length>=5?pool:PLAYERS[pt]||PLAYERS.CM).slice(0,5);
}
function rc(r){if(r>=92)return"#f5c842";if(r>=86)return"#4ddb82";if(r>=78)return"#5bb8ff";return"#b0b0b0";}

// ── Season engine ────────────────────────────
function simulateSeason(squad,formation){
  const players=Object.values(squad);
  const avg=Math.round(players.reduce((s,p)=>s+p.rating,0)/players.length);
  const sorted=[...players].sort((a,b)=>b.rating-a.rating);
  const star=sorted[0],weakest=sorted[sorted.length-1];
  // Use two independent random values for more spread
  const r=Math.random();
  const r2=Math.random();
  let basePts,pos,w,d,l,gf,ga;

  if(avg>=95){
    // Truly elite — the only band where winning the title is likely
    pos=r<0.55?1:r<0.78?2:r<0.90?3:r<0.97?4:5;
    basePts=pos===1?Math.round(88+r2*9):pos===2?Math.round(81+r2*7):pos===3?Math.round(75+r2*6):pos===4?Math.round(68+r2*6):Math.round(62+r2*6);
    gf=Math.round(78+r2*20);ga=Math.round(20+r2*16);
  } else if(avg>=92){
    // Title contenders — can win it but more likely runners-up or top 4
    pos=r<0.15?1:r<0.38?2:r<0.58?3:r<0.74?4:r<0.86?5:r<0.94?6:7;
    basePts=pos===1?Math.round(84+r2*8):pos===2?Math.round(77+r2*7):pos===3?Math.round(71+r2*7):pos<=5?Math.round(64+r2*7):Math.round(57+r2*7);
    gf=Math.round(70+r2*20);ga=Math.round(25+r2*18);
  } else if(avg>=88){
    // Strong squad — top 4 possible but top 6 is the realistic ceiling; no title
    pos=r<0.08?2:r<0.22?3:r<0.40?4:r<0.58?5:r<0.73?6:r<0.84?7:r<0.92?8:r<0.97?9:Math.round(10+r2*2);
    basePts=pos<=3?Math.round(74+r2*8):pos<=5?Math.round(65+r2*8):pos<=7?Math.round(57+r2*7):Math.round(50+r2*7);
    gf=Math.round(60+r2*18);ga=Math.round(32+r2*16);
  } else if(avg>=84){
    // Decent squad — anywhere from 5th to 13th, occasional top 4 surprise
    pos=r<0.04?3:r<0.10?4:r<0.22?5:r<0.38?6:r<0.54?7:r<0.68?8:r<0.79?9:r<0.88?10:r<0.94?11:r<0.98?12:13;
    basePts=pos<=5?Math.round(62+r2*9):pos<=8?Math.round(53+r2*8):pos<=11?Math.round(44+r2*7):Math.round(37+r2*7);
    gf=Math.round(50+r2*16);ga=Math.round(40+r2*16);
  } else if(avg>=80){
    // Average squad: anywhere from 7th to 15th
    pos=r<0.04?6:r<0.12?7:r<0.24?8:r<0.38?9:r<0.52?10:r<0.65?11:r<0.76?12:r<0.85?13:r<0.92?14:r<0.97?15:16;
    basePts=pos<=8?Math.round(50+r2*8):pos<=11?Math.round(42+r2*7):pos<=13?Math.round(36+r2*6):Math.round(29+r2*6);
    gf=Math.round(40+r2*14);ga=Math.round(48+r2*16);
  } else if(avg>=76){
    // Below-average: lower mid-table to relegation battle
    pos=r<0.05?11:r<0.14?12:r<0.26?13:r<0.40?14:r<0.55?15:r<0.70?16:r<0.83?17:r<0.93?18:r<0.98?19:20;
    basePts=pos<=13?Math.round(40+r2*7):pos<=15?Math.round(32+r2*6):pos<=17?Math.round(25+r2*6):Math.round(17+r2*7);
    gf=Math.round(34+r2*12);ga=Math.round(54+r2*18);
  } else {
    // Weak squad: relegation zone
    pos=r<0.12?16:r<0.30?17:r<0.54?18:r<0.76?19:20;
    basePts=pos<=16?Math.round(28+r2*7):pos<=17?Math.round(22+r2*6):pos<=18?Math.round(17+r2*6):pos===19?Math.round(13+r2*5):Math.round(9+r2*6);
    gf=Math.round(24+r2*12);ga=Math.round(60+r2*22);
  }

  w=Math.round(basePts/3);
  d=Math.max(0,basePts-w*3);
  l=Math.max(0,38-w-d);
  w=Math.max(0,w);
  const pts=w*3+d,gd=gf-ga;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  let headline,verdict,highlights,keyReason,worstMoment;
  if(pos===1){
    headline=pick([`${star.name} fires the ${formation} side to glory!`,"Champions — a season for the ages!","Unstoppable from November onwards."]);
    verdict=`${star.name} was the heartbeat of a stunning title-winning campaign. The ${formation} clicked beautifully, with a 14-game unbeaten run from January proving decisive. ${sorted[1].name} was the unsung hero.`;
    highlights=[`${star.name} hat-trick in a 4-1 demolition of title rivals`,`17-game unbeaten run in autumn all but ended the title race`,`${sorted[1].name} chipped in with 12 goals from deep`,`Nervy 1-0 win at Old Trafford in February sealed the psychology`];
    keyReason=`Scored or assisted in 28 of 38 games — impossible to play without.`;
    worstMoment=`Shock 3-0 home loss to Crystal Palace in October briefly derailed the juggernaut.`;
  } else if(pos<=4){
    headline=pick(["So close — the title slipped away on the final day",`Top four secured — ${star.name} was immense`,"Champions League football: job done."]);
    verdict=`${star.name} was the creative engine, but the ${formation} system lacked consistency away from home. They finished strongly, with ${sorted[1].name} finding form in the second half. Champions League secured — progress.`;
    highlights=[`${star.name} inspired a 3-2 comeback at Stamford Bridge`,`Six consecutive wins in February lifted them into the top four`,`${sorted[1].name} struck the winner in a crucial derby`,`A terrible December of one win in seven almost cost them dearly`];
    keyReason=`Without ${star.name}, this side finishes top half at best.`;
    worstMoment=`Hammered 4-0 at the Etihad — a brutal reminder of the gap to the very elite.`;
  } else if(pos<=10){
    headline=`${pos}th — ${star.name} kept them honest all season.`;
    verdict=`Never threatened Europe, never flirted with danger. A steady mid-table campaign with ${star.name} as the consistent bright spark. The ${formation} worked at home but was tactically exposed on the road. ${weakest.name} struggled.`;
    highlights=[`Stunning 2-1 win over the champions — the season highlight`,`${star.name} won three consecutive Man of the Match awards in October`,`Seven-game winless run in winter crushed any European dreams`,`Beat their local rivals 2-0 on the final day — bragging rights secured`];
    keyReason=`Over half the team's creative output from one player all season.`;
    worstMoment=`A humiliating 5-1 away defeat that exposed the squad's real limitations.`;
  } else if(pos<=17){
    headline=`Survival — ${pos}th, but it got nervy.`;
    verdict=`A difficult season. The ${formation} never truly clicked and ${weakest.name} was regularly exploited. ${star.name} kept them afloat almost single-handedly — the fans will demand better in the transfer window.`;
    highlights=[`${star.name}'s last-minute winner ended an eight-game run without a win`,`Surprising 2-0 home win over a top-four side`,`A January loan striker contributed four crucial goals`,`Boxing Day 3-0 win briefly raised false hope of a top-half finish`];
    keyReason=`Without ${star.name}, this squad would've been a relegation certainty by Christmas.`;
    worstMoment=`Six games without a goal in autumn — manager's job in doubt, fans booing.`;
  } else {
    headline=`Relegated. ${pos===20?"Bottom of the league.":pos+"th — down they go."}`;
    verdict=`${weakest.name} was badly exposed and ${star.name} couldn't carry the weight alone. The ${formation} was tactically naive and the quality simply wasn't Premier League standard throughout.`;
    highlights=[`${star.name}'s wonder-goal against Liverpool was the sole highlight`,`A 3-0 win in September briefly suggested survival was possible`,`Manager sacked in February — results didn't improve under caretaker`,`Six losses in the final eight games — the drop was inevitable`];
    keyReason=`The only player who looked truly Premier League quality — will leave in summer.`;
    worstMoment=`6-1 thrashing made relegation virtually certain with eight games remaining.`;
  }
  return{pos,pts,w,d,l,gf,ga,gd,headline,verdict,highlights,keyPlayer:star.name,keyReason,worstMoment,avg};
}

const PL_TEAMS=["Arsenal","Aston Villa","AFC Bournemouth","Brentford","Brighton & Hove Albion","Chelsea","Coventry City","Crystal Palace","Everton","Fulham","Ipswich Town","Leeds United","Liverpool","Manchester City","Manchester United","Newcastle United","Nottingham Forest","Sunderland","Tottenham Hotspur"];
function buildTable(result){
  const userPts = result.pts;
  const userPos = Math.min(Math.max(result.pos, 1), 20); // 1-based
  const teamsAbove = userPos - 1;   // how many teams finish above user
  const teamsBelow = 20 - userPos;  // how many teams finish below user

  // Generate the 19 other teams with points guaranteed above or below user
  const rows = [];

  // Teams above: spread from userPts+1 up to a realistic maximum
  // Position 1 gets the highest, position teamsAbove gets userPts+1
  const topPts = Math.min(98, userPts + teamsAbove * 4 + Math.round(Math.random() * 6));
  for (let i = 0; i < teamsAbove; i++) {
    // Linear interpolation from topPts down to userPts+1
    const fraction = teamsAbove === 1 ? 0 : i / (teamsAbove - 1);
    const basePts  = Math.round(topPts - fraction * (topPts - (userPts + 1)));
    const jitter   = Math.round((Math.random() - 0.5) * 3);
    const pts      = Math.max(userPts + 1, basePts + jitter);
    const w = Math.round(pts / 3);
    const d = Math.max(0, pts - w * 3);
    const l = Math.max(0, 38 - w - d);
    const gd = Math.round((w - l) * 1.5 + (Math.random() * 8 - 4));
    rows.push({ name: PL_TEAMS[i], w, d, l, pts, gd, isUser: false });
  }

  // Insert user at their position
  rows.push({ name:"⭐ Your XI", w:result.w, d:result.d, l:result.l, pts:userPts, gd:result.gd, isUser:true });

  // Teams below: spread from userPts-1 down to a realistic minimum
  const botPts = Math.max(10, userPts - teamsBelow * 4 - Math.round(Math.random() * 6));
  for (let i = 0; i < teamsBelow; i++) {
    const fraction = teamsBelow === 1 ? 0 : i / (teamsBelow - 1);
    const basePts  = Math.round((userPts - 1) - fraction * ((userPts - 1) - botPts));
    const jitter   = Math.round((Math.random() - 0.5) * 3);
    const pts      = Math.min(userPts - 1, Math.max(5, basePts + jitter));
    const w = Math.round(pts / 3);
    const d = Math.max(0, pts - w * 3);
    const l = Math.max(0, 38 - w - d);
    const gd = Math.round((w - l) * 1.5 + (Math.random() * 8 - 4));
    rows.push({ name: PL_TEAMS[teamsAbove + i], w, d, l, pts, gd, isUser: false });
  }

  // Sort the above-user block descending and the below-user block descending
  // (user stays fixed at their position index)
  const above = rows.slice(0, teamsAbove).sort((a,b) => b.pts - a.pts || b.gd - a.gd);
  const user  = rows[teamsAbove];
  const below = rows.slice(teamsAbove + 1).sort((a,b) => b.pts - a.pts || b.gd - a.gd);
  const sorted = [...above, user, ...below];

  return sorted.map((t,i)=>({...t, pc: i<4?"#4ddb82":i<6?"#5bb8ff":i>=17?"#ff5a5a":"rgba(240,240,232,0.3)"}));
}

// ═══════════════════════════════════════════════
//  SQUAD BUILDER COMPONENT
// ═══════════════════════════════════════════════
function SquadBuilder(){
  const[step,setStep]=useState("home");
  const[mode,setMode]=useState(null);
  const[formation,setFormation]=useState(null);
  const[squad,setSquad]=useState({});
  const[activePos,setActivePos]=useState(null);
  const[options,setOptions]=useState([]);
  const[hoverPos,setHoverPos]=useState(null);
  const[result,setResult]=useState(null);

  const positions=formation?FORMATIONS[formation].positions:[];
  const filled=Object.keys(squad).length;
  const total=positions.length;
  const complete=filled===total;
  const finishColor=pos=>!pos?"#f5c842":pos<=4?"#4ddb82":pos<=6?"#5bb8ff":pos>=18?"#ff5a5a":"#f5c842";

  function startGame(f){setFormation(f);setSquad({});setResult(null);setStep("build");}
  function clickPos(pos){if(squad[pos.id])return;const picked=Object.values(squad).map(p=>p.name);setOptions(getOptions(pos.posType,picked));setActivePos(pos);}
  function pickPlayer(p){setSquad(s=>({...s,[activePos.id]:p}));setActivePos(null);}
  function simulate(){setResult(simulateSeason(squad,formation));setStep("result");}
  function reset(){setStep("home");setFormation(null);setSquad({});setResult(null);setMode(null);}
  function avgRating(){const v=Object.values(squad).map(p=>p.rating);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0;}

  return(
    <div style={{animation:"fadeup 0.4s ease"}}>
      {/* Back nav within builder */}
      {step!=="home"&&(
        <div style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"1.5rem",flexWrap:"wrap"}}>
          <button className="btn-ghost" style={{fontSize:"0.78rem",padding:"0.35rem 0.9rem"}} onClick={reset}>← Back to setup</button>
          {mode&&<span style={{fontSize:"0.72rem",padding:"0.22rem 0.6rem",borderRadius:3,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",background:mode==="easy"?"rgba(77,219,130,0.12)":"rgba(255,90,90,0.12)",color:mode==="easy"?"#4ddb82":"#ff5a5a",border:`1px solid ${mode==="easy"?"rgba(77,219,130,0.3)":"rgba(255,90,90,0.3)"}`}}>{mode==="easy"?"😎 Easy":"💀 Hard"}</span>}
        </div>
      )}

      {/* HOME */}
      {step==="home"&&(
        <div style={{animation:"fadeup 0.35s ease"}}>
          <div style={{textAlign:"center",marginBottom:"2rem"}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2rem,6vw,3.5rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",lineHeight:0.95,letterSpacing:-1}}>Build your <span style={{color:"#f5c842"}}>dream XI</span></div>
            <p style={{color:"rgba(240,240,232,0.4)",marginTop:"0.7rem",fontSize:"0.88rem"}}>Choose a mode, pick a formation, then draft your squad from PL legends.</p>
          </div>
          <div style={{fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginBottom:"0.7rem"}}>Step 1 — Mode</div>
          <div style={{display:"flex",gap:"1rem",flexWrap:"wrap",marginBottom:"2rem"}}>
            <div className={`mode-card mode-easy ${mode==="easy"?"sel":""}`} onClick={()=>setMode("easy")}>
              <div style={{fontSize:"1.6rem",marginBottom:"0.4rem"}}>😎</div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.5rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#4ddb82"}}>Easy</div>
              <div style={{fontSize:"0.78rem",color:"rgba(240,240,232,0.45)",marginTop:"0.35rem",lineHeight:1.5}}>Ratings visible. Build your best possible squad.</div>
              {mode==="easy"&&<div style={{marginTop:"0.6rem",fontSize:"0.68rem",color:"#4ddb82",fontWeight:700,letterSpacing:"0.1em"}}>✓ SELECTED</div>}
            </div>
            <div className={`mode-card mode-hard ${mode==="hard"?"sel":""}`} onClick={()=>setMode("hard")}>
              <div style={{fontSize:"1.6rem",marginBottom:"0.4rem"}}>💀</div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.5rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#ff5a5a"}}>Hard</div>
              <div style={{fontSize:"0.78rem",color:"rgba(240,240,232,0.45)",marginTop:"0.35rem",lineHeight:1.5}}>Ratings hidden until after the season. Pick blind.</div>
              {mode==="hard"&&<div style={{marginTop:"0.6rem",fontSize:"0.68rem",color:"#ff5a5a",fontWeight:700,letterSpacing:"0.1em"}}>✓ SELECTED</div>}
            </div>
          </div>
          {mode&&(
            <div style={{animation:"fadeup 0.3s ease"}}>
              <div style={{fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginBottom:"0.7rem"}}>Step 2 — Formation</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:"0.75rem"}}>
                {Object.entries(FORMATIONS).map(([key,f])=>(
                  <div key={key} className="f-card" onClick={()=>startGame(key)}>
                    <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.9rem",fontWeight:900,fontStyle:"italic",color:"#f5c842",lineHeight:1}}>{f.label}</div>
                    <div style={{fontSize:"0.75rem",color:"rgba(240,240,232,0.42)",marginTop:"0.4rem",lineHeight:1.4}}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* BUILD */}
      {step==="build"&&formation&&(
        <div style={{animation:"fadeup 0.3s ease"}}>
          <div style={{textAlign:"center",marginBottom:"1.2rem"}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(1.6rem,5vw,2.6rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1}}>{formation} · <span style={{color:"#f5c842"}}>Pick your XI</span></div>
            <p style={{color:"rgba(240,240,232,0.35)",fontSize:"0.8rem",marginTop:"0.3rem"}}>{filled}/{total} selected — tap a position</p>
          </div>
          <div style={{position:"relative",maxWidth:480,margin:"0 auto"}}>
            <div style={{width:"100%",paddingTop:"138%",background:"linear-gradient(180deg,#1a6b2f 0%,#238f3f 25%,#1a6b2f 50%,#238f3f 75%,#1a6b2f 100%)",borderRadius:12,border:"2px solid rgba(255,255,255,0.1)",position:"relative",boxShadow:"0 20px 60px rgba(0,0,0,0.5)",overflow:"hidden"}}>
              <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}} viewBox="0 0 100 138" preserveAspectRatio="none">
                <rect x="4" y="4" width="92" height="130" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
                <line x1="4" y1="69" x2="96" y2="69" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
                <circle cx="50" cy="69" r="11" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
                <rect x="25" y="4" width="50" height="22" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
                <rect x="36" y="4" width="28" height="10" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
                <rect x="25" y="112" width="50" height="22" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
                <rect x="36" y="124" width="28" height="10" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
              </svg>
              {positions.map(pos=>{
                const player=squad[pos.id];
                const isHard=mode==="hard";
                return(
                  <div key={pos.id} className="pos-node" style={{left:`${pos.x}%`,top:`${pos.y}%`}}
                    onClick={()=>clickPos(pos)} onMouseEnter={()=>setHoverPos(pos.id)} onMouseLeave={()=>setHoverPos(null)}>
                    <div className={`pos-inner ${player?"filled"+(isHard?" hard":""):"empty"}`} style={{width:player?56:50,height:player?56:50}}>
                      {player?(<>
                        <span style={{fontSize:"0.5rem",fontWeight:700,color:isHard?"#ff5a5a":"#f5c842",textTransform:"uppercase",textAlign:"center",lineHeight:1.1,padding:"0 2px"}}>{player.name.split(" ").pop()}</span>
                        {!isHard?<span style={{fontSize:"0.7rem",fontWeight:900,color:rc(player.rating),fontFamily:"'Barlow Condensed',sans-serif",fontStyle:"italic"}}>{player.rating}</span>:<span style={{fontSize:"0.65rem",color:"rgba(240,240,232,0.3)"}}>?</span>}
                      </>):<span style={{fontSize:"0.6rem"}}>{pos.label}</span>}
                    </div>
                    {player&&hoverPos===pos.id&&(
                      <div style={{position:"absolute",bottom:"112%",left:"50%",transform:"translateX(-50%)",background:"#060f1a",border:`1px solid ${isHard?"#ff5a5a":"#f5c842"}`,borderRadius:8,padding:"0.4rem 0.7rem",whiteSpace:"nowrap",fontSize:"0.7rem",zIndex:10,boxShadow:"0 8px 24px rgba(0,0,0,0.5)",pointerEvents:"none"}}>
                        <div style={{fontWeight:700}}>{player.name}</div>
                        <div style={{color:"rgba(240,240,232,0.45)",marginTop:1}}>{player.club} · {isHard?"Rating hidden 👀":`${player.rating} OVR`}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          {filled>0&&(
            <div style={{marginTop:"1.5rem"}}>
              <div style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",color:"rgba(240,240,232,0.28)",marginBottom:"0.6rem"}}>Your squad</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:"0.4rem"}}>
                {positions.filter(p=>squad[p.id]).map(p=>{
                  const pl=squad[p.id];const showR=mode==="easy";
                  return(<div key={p.id} style={{background:"#0f2235",border:`1px solid ${mode==="hard"?"#3a1a1a":"#1e3a52"}`,borderRadius:7,padding:"0.55rem 0.8rem",display:"flex",alignItems:"center",gap:"0.6rem"}}>
                    <div className="r-badge" style={showR?{background:`${rc(pl.rating)}18`,color:rc(pl.rating)}:{background:"#1e2a3a",color:"rgba(240,240,232,0.22)"}}>{showR?pl.rating:"?"}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:"0.78rem",fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{pl.nat} {pl.name}</div>
                      <div style={{fontSize:"0.65rem",color:"rgba(240,240,232,0.35)"}}>{p.label} · {pl.club}</div>
                    </div>
                  </div>);
                })}
              </div>
            </div>
          )}
          {complete&&(
            <div style={{textAlign:"center",marginTop:"2rem",animation:"fadeup 0.4s ease"}}>
              {mode==="easy"&&<div style={{marginBottom:"0.6rem",color:"rgba(240,240,232,0.42)",fontSize:"0.82rem"}}>Avg. rating: <span style={{color:rc(avgRating()),fontWeight:700,fontSize:"0.95rem"}}>{avgRating()}</span></div>}
              {mode==="hard"&&<div style={{marginBottom:"0.6rem",color:"#ff5a5a",fontSize:"0.82rem",fontWeight:600}}>💀 You picked blind — let's see how you did...</div>}
              <button className="btn-gold" style={{fontSize:"1.05rem",padding:"0.95rem 2.5rem"}} onClick={simulate}>⚽ Simulate the season →</button>
            </div>
          )}
        </div>
      )}

      {/* RESULT */}
      {step==="result"&&result&&(
        <div style={{animation:"fadeup 0.4s ease"}}>
          <div style={{background:`linear-gradient(135deg,${finishColor(result.pos)}15,#0f2235)`,border:`1.5px solid ${finishColor(result.pos)}50`,borderRadius:14,padding:"1.8rem",textAlign:"center",marginBottom:"1.5rem",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:finishColor(result.pos)}}/>
            {mode==="hard"&&<div style={{marginBottom:"0.7rem"}}><span style={{background:"rgba(255,90,90,0.15)",border:"1px solid rgba(255,90,90,0.3)",color:"#ff5a5a",fontSize:"0.7rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",padding:"0.22rem 0.65rem",borderRadius:3}}>💀 Hard mode — revealed</span></div>}
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2.8rem,10vw,6rem)",fontWeight:900,fontStyle:"italic",lineHeight:0.88,color:finishColor(result.pos)}}>{result.pos===1?"1st 🏆":result.pos===2?"2nd":result.pos===3?"3rd":`${result.pos}th${result.pos>=18?" ↓":""}`}</div>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(1rem,2.5vw,1.55rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-0.5,marginTop:"0.5rem",color:"#f0f0e8"}}>{result.headline}</div>
            <div style={{display:"flex",justifyContent:"center",gap:"1.2rem",marginTop:"1rem",flexWrap:"wrap"}}>
              {[{l:"PTS",v:result.pts,c:"#f5c842"},{l:"W",v:result.w,c:"#4ddb82"},{l:"D",v:result.d,c:"#5bb8ff"},{l:"L",v:result.l,c:"#ff5a5a"},{l:"GF",v:result.gf,c:"#f0f0e8"},{l:"GA",v:result.ga,c:"#f0f0e8"},{l:"GD",v:(result.gd>0?"+":"")+result.gd,c:result.gd>=0?"#4ddb82":"#ff5a5a"}].map(s=>(
                <div key={s.l} style={{textAlign:"center"}}><div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.7rem",fontWeight:900,fontStyle:"italic",color:s.c,lineHeight:1}}>{s.v}</div><div style={{fontSize:"0.62rem",color:"rgba(240,240,232,0.35)",fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase"}}>{s.l}</div></div>
              ))}
            </div>
          </div>
          {mode==="hard"&&(
            <div style={{background:"#0f2235",border:"1px solid rgba(255,90,90,0.3)",borderRadius:10,padding:"1.2rem",marginBottom:"1.3rem"}}>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.9rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#ff5a5a",letterSpacing:"0.08em",marginBottom:"0.7rem"}}>💀 Your squad revealed</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(175px,1fr))",gap:"0.35rem"}}>
                {positions.map(p=>{const pl=squad[p.id];if(!pl)return null;return(<div key={p.id} style={{background:"#0a1826",border:`1px solid ${rc(pl.rating)}30`,borderRadius:6,padding:"0.5rem 0.75rem",display:"flex",alignItems:"center",gap:"0.55rem"}}>
                  <div className="r-badge" style={{background:`${rc(pl.rating)}18`,color:rc(pl.rating),fontSize:"0.9rem",width:36,height:36}}>{pl.rating}</div>
                  <div style={{flex:1,minWidth:0}}><div style={{fontSize:"0.75rem",fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{pl.name}</div><div style={{fontSize:"0.62rem",color:"rgba(240,240,232,0.35)"}}>{p.label} · {pl.club}</div></div>
                </div>);})}
              </div>
              <div style={{marginTop:"0.7rem",fontSize:"0.75rem",color:"rgba(240,240,232,0.32)",textAlign:"center"}}>Avg: <span style={{color:rc(result.avg),fontWeight:700}}>{result.avg}</span></div>
            </div>
          )}
          <div style={{background:"#0f2235",border:"1px solid #1e3a52",borderRadius:10,padding:"1.3rem",marginBottom:"1.2rem"}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.88rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#f5c842",letterSpacing:"0.08em",marginBottom:"0.65rem"}}>📰 Season Report</div>
            <p style={{color:"rgba(240,240,232,0.72)",lineHeight:1.65,fontSize:"0.88rem"}}>{result.verdict}</p>
          </div>
          <div style={{marginBottom:"1.2rem"}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.88rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#f5c842",letterSpacing:"0.08em",marginBottom:"0.65rem"}}>⚡ Key Moments</div>
            <div style={{display:"grid",gap:"0.45rem"}}>{result.highlights.map((h,i)=><div key={i} className="hl-card"><span style={{color:"#f5c842",fontWeight:700,marginRight:"0.4rem"}}>{i+1}.</span>{h}</div>)}</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.9rem",marginBottom:"1.2rem"}}>
            <div style={{background:"#0f2235",border:"1px solid #1e3a52",borderRadius:9,padding:"1rem"}}>
              <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",color:"#f5c842",marginBottom:"0.4rem"}}>⭐ Star Player</div>
              <div style={{fontWeight:700,fontSize:"0.88rem"}}>{result.keyPlayer}</div>
              <div style={{color:"rgba(240,240,232,0.42)",fontSize:"0.76rem",marginTop:"0.28rem",lineHeight:1.5}}>{result.keyReason}</div>
            </div>
            <div style={{background:"#0f2235",border:"1px solid #1e3a52",borderLeft:"3px solid #ff5a5a",borderRadius:9,padding:"1rem"}}>
              <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",color:"#ff5a5a",marginBottom:"0.4rem"}}>😬 Worst Moment</div>
              <div style={{color:"rgba(240,240,232,0.6)",fontSize:"0.78rem",lineHeight:1.5}}>{result.worstMoment}</div>
            </div>
          </div>
          <div style={{background:"#0f2235",border:"1px solid #1e3a52",borderRadius:10,overflow:"hidden",marginBottom:"1.8rem"}}>
            <div style={{padding:"0.9rem 1rem",borderBottom:"1px solid #1e3a52"}}><div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.88rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#f5c842",letterSpacing:"0.08em"}}>📊 Final Table</div></div>
            <div className="tr-row" style={{color:"rgba(240,240,232,0.28)",fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",borderBottom:"1px solid rgba(30,58,82,0.8)"}}>
              <span>#</span><span>Club</span><span style={{textAlign:"center"}}>W</span><span style={{textAlign:"center"}}>D</span><span style={{textAlign:"center"}}>L</span><span style={{textAlign:"center"}}>GD</span><span style={{textAlign:"center"}}>PTS</span>
            </div>
            {buildTable(result).map((row,i)=>(
              <div key={i} className={`tr-row ${row.isUser?"mine":""}`}>
                <span style={{color:row.pc,fontWeight:700,fontSize:"0.76rem"}}>{i+1}</span>
                <span style={{fontWeight:row.isUser?700:400,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{row.name}</span>
                <span style={{textAlign:"center",color:"rgba(240,240,232,0.52)"}}>{row.w}</span>
                <span style={{textAlign:"center",color:"rgba(240,240,232,0.52)"}}>{row.d}</span>
                <span style={{textAlign:"center",color:"rgba(240,240,232,0.52)"}}>{row.l}</span>
                <span style={{textAlign:"center",color:row.gd>=0?"#4ddb82":"#ff5a5a",fontSize:"0.75rem"}}>{row.gd>0?"+":""}{row.gd}</span>
                <span style={{textAlign:"center",fontWeight:700,color:row.isUser?"#f5c842":"#f0f0e8"}}>{row.pts}</span>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:"0.9rem",justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-gold" onClick={reset}>🔄 New squad</button>
            <button className="btn-ghost" onClick={()=>{setSquad({});setResult(null);setStep("build");}}>🔧 Same formation</button>
          </div>
        </div>
      )}

      {/* MODAL */}
      {activePos&&(
        <div className="overlay" onClick={()=>setActivePos(null)}>
          <div className="mbox" onClick={e=>e.stopPropagation()}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1rem"}}>
              <div>
                <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",color:"#f5c842",marginBottom:"0.22rem"}}>Picking</div>
                <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.5rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase"}}>{activePos.label}</div>
              </div>
              <button onClick={()=>setActivePos(null)} style={{background:"none",border:"1px solid rgba(240,240,232,0.18)",color:"rgba(240,240,232,0.45)",borderRadius:6,width:30,height:30,cursor:"pointer",fontSize:"0.85rem",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
            </div>
            {mode==="hard"&&<div style={{background:"rgba(255,90,90,0.08)",border:"1px solid rgba(255,90,90,0.2)",borderRadius:6,padding:"0.5rem 0.75rem",marginBottom:"0.9rem",fontSize:"0.76rem",color:"rgba(255,90,90,0.8)"}}>💀 Hard mode — ratings hidden. Trust your instincts.</div>}
            <div style={{display:"flex",flexDirection:"column",gap:"0.5rem"}}>
              {options.map((p,i)=>(
                <div key={i} className="p-opt" onClick={()=>pickPlayer(p)}>
                  {mode==="easy"?<div className="r-badge" style={{background:`${rc(p.rating)}20`,color:rc(p.rating),border:`1px solid ${rc(p.rating)}40`}}>{p.rating}</div>:<div className="r-badge" style={{background:"#1e2a3a",border:"1px solid #2a4a60",color:"rgba(240,240,232,0.2)",fontSize:"1rem"}}>?</div>}
                         <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"0.9rem"}}>{p.nat} {p.name}</div><div style={{fontSize:"0.7rem",color:"rgba(240,240,232,0.4)",marginTop:2}}>{p.club} · {p.era}</div></div>
                  <div style={{fontSize:"0.65rem",color:"rgba(240,240,232,0.2)"}}>→</div>
                </div>
              ))}
            </div>
            <div style={{marginTop:"0.8rem",fontSize:"0.7rem",color:"rgba(240,240,232,0.25)",textAlign:"center"}}>5 random PL players · {mode==="hard"?"ratings revealed post-season":"pick the best"}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function ComingSoon(){
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"5rem 2rem",textAlign:"center",gap:"1.2rem",animation:"fadeup 0.4s ease"}}>
      <div style={{fontSize:"4rem"}}>🔜</div>
      <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2rem,6vw,3.2rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1}}>
        Coming <span style={{color:"#f5c842"}}>Soon</span>
      </div>
      <p style={{color:"rgba(240,240,232,0.4)",maxWidth:380,lineHeight:1.7,fontSize:"0.92rem"}}>More games are on the way. Watch this space.</p>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════
//  PLINGUO GAME (embedded)
// ═══════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════
//  PLAYER DATABASE — PL 2010/11+, surnames 4–10 letters only
// ═══════════════════════════════════════════════════════════
const PL_PLAYERS = [
  // Goalkeepers
  { firstname:"Joe",       surname:"HART",        club:"Man City",      nat:"England",       pos:"Goalkeeper" },
  { firstname:"Hugo",      surname:"LLORIS",      club:"Spurs",         nat:"France",        pos:"Goalkeeper" },
  { firstname:"Alisson",   surname:"BECKER",      club:"Liverpool",     nat:"Brazil",        pos:"Goalkeeper" },
  { firstname:"Ederson",   surname:"MORAES",      club:"Man City",      nat:"Brazil",        pos:"Goalkeeper" },
  { firstname:"David",     surname:"DEGEA",       club:"Man Utd",       nat:"Spain",         pos:"Goalkeeper" },
  { firstname:"Nick",      surname:"POPE",        club:"Newcastle",     nat:"England",       pos:"Goalkeeper" },
  { firstname:"Ben",       surname:"FOSTER",      club:"Watford",       nat:"England",       pos:"Goalkeeper" },
  { firstname:"Tim",       surname:"HEATON",      club:"Man Utd",       nat:"England",       pos:"Goalkeeper" },
  { firstname:"Shay",      surname:"GIVEN",       club:"Villa",         nat:"Ireland",       pos:"Goalkeeper" },
  { firstname:"Michel",    surname:"VORM",        club:"Swansea",       nat:"Netherlands",   pos:"Goalkeeper" },
  { firstname:"Fraser",    surname:"FORSTER",     club:"Southampton",   nat:"Scotland",      pos:"Goalkeeper" },
  { firstname:"Jordan",    surname:"PICKFORD",    club:"Everton",       nat:"England",       pos:"Goalkeeper" },
  { firstname:"David",     surname:"RAYA",        club:"Arsenal",       nat:"Spain",         pos:"Goalkeeper" },
  { firstname:"Mark",      surname:"FLEKKEN",     club:"Brentford",     nat:"Netherlands",   pos:"Goalkeeper" },
  { firstname:"Kasper",    surname:"SCHMEICHEL",  club:"Leicester",     nat:"Denmark",       pos:"Goalkeeper" },
  { firstname:"Robert",    surname:"SANCHEZ",     club:"Chelsea",       nat:"Spain",         pos:"Goalkeeper" },

  // Defenders
  { firstname:"Kyle",      surname:"WALKER",      club:"Man City",      nat:"England",       pos:"Defender" },
  { firstname:"Luke",      surname:"SHAW",        club:"Man Utd",       nat:"England",       pos:"Defender" },
  { firstname:"Reece",     surname:"JAMES",       club:"Chelsea",       nat:"England",       pos:"Defender" },
  { firstname:"Ben",       surname:"CHILWELL",    club:"Chelsea",       nat:"England",       pos:"Defender" },
  { firstname:"Kieran",    surname:"TRIPPIER",    club:"Newcastle",     nat:"England",       pos:"Defender" },
  { firstname:"John",      surname:"STONES",      club:"Man City",      nat:"England",       pos:"Defender" },
  { firstname:"Harry",     surname:"MAGUIRE",     club:"Man Utd",       nat:"England",       pos:"Defender" },
  { firstname:"John",      surname:"TERRY",       club:"Chelsea",       nat:"England",       pos:"Defender" },
  { firstname:"Gary",      surname:"CAHILL",      club:"Chelsea",       nat:"England",       pos:"Defender" },
  { firstname:"Vincent",   surname:"KOMPANY",     club:"Man City",      nat:"Belgium",       pos:"Defender" },
  { firstname:"Nemanja",   surname:"VIDIC",       club:"Man Utd",       nat:"Serbia",        pos:"Defender" },
  { firstname:"Patrice",   surname:"EVRA",        club:"Man Utd",       nat:"France",        pos:"Defender" },
  { firstname:"Leighton",  surname:"BAINES",      club:"Everton",       nat:"England",       pos:"Defender" },
  { firstname:"Phil",      surname:"NEVILLE",     club:"Everton",       nat:"England",       pos:"Defender" },
  { firstname:"Bacary",    surname:"SAGNA",       club:"Arsenal",       nat:"France",        pos:"Defender" },
  { firstname:"Virgil",    surname:"DIJK",        club:"Liverpool",     nat:"Netherlands",   pos:"Defender" },
  { firstname:"Ruben",     surname:"DIAS",        club:"Man City",      nat:"Portugal",      pos:"Defender" },
  { firstname:"William",   surname:"GALLAS",      club:"Arsenal",       nat:"France",        pos:"Defender" },
  { firstname:"Martin",    surname:"SKRTEL",      club:"Liverpool",     nat:"Slovakia",      pos:"Defender" },
  { firstname:"Toby",      surname:"ALDERWEIRELD",club:"Spurs",         nat:"Belgium",       pos:"Defender" },
  { firstname:"Jan",       surname:"VERTONGHEN",  club:"Spurs",         nat:"Belgium",       pos:"Defender" },
  { firstname:"Chris",     surname:"SMALLING",    club:"Man Utd",       nat:"England",       pos:"Defender" },
  { firstname:"Joleon",    surname:"LESCOTT",     club:"Man City",      nat:"England",       pos:"Defender" },
  { firstname:"Michael",   surname:"DAWSON",      club:"Spurs",         nat:"England",       pos:"Defender" },
  { firstname:"Richard",   surname:"DUNNE",       club:"Villa",         nat:"Ireland",       pos:"Defender" },
  { firstname:"Ryan",      surname:"BERTRAND",    club:"Southampton",   nat:"England",       pos:"Defender" },
  { firstname:"Nathaniel", surname:"CLYNE",       club:"Liverpool",     nat:"England",       pos:"Defender" },
  { firstname:"Aaron",     surname:"CRESSWELL",   club:"West Ham",      nat:"England",       pos:"Defender" },
  { firstname:"Joel",      surname:"WARD",        club:"Crystal Palace",nat:"England",       pos:"Defender" },
  { firstname:"James",     surname:"TARKOWSKI",   club:"Everton",       nat:"England",       pos:"Defender" },
  { firstname:"Lewis",     surname:"DUNK",        club:"Brighton",      nat:"England",       pos:"Defender" },
  { firstname:"William",   surname:"SALIBA",      club:"Arsenal",       nat:"France",        pos:"Defender" },
  { firstname:"Ben",       surname:"WHITE",       club:"Arsenal",       nat:"England",       pos:"Defender" },
  { firstname:"Conor",     surname:"COADY",       club:"Wolves",        nat:"England",       pos:"Defender" },
  { firstname:"Michael",   surname:"KEANE",       club:"Everton",       nat:"England",       pos:"Defender" },
  { firstname:"Aymeric",   surname:"LAPORTE",     club:"Man City",      nat:"France",        pos:"Defender" },
  { firstname:"Joao",      surname:"CANCELO",     club:"Man City",      nat:"Portugal",      pos:"Defender" },
  { firstname:"Kieran",    surname:"TIERNEY",     club:"Arsenal",       nat:"Scotland",      pos:"Defender" },
  { firstname:"Andrew",    surname:"ROBERTSON",   club:"Liverpool",     nat:"Scotland",      pos:"Defender" },
  { firstname:"Joel",      surname:"MATIP",       club:"Liverpool",     nat:"Cameroon",      pos:"Defender" },
  { firstname:"Dan",       surname:"BURN",        club:"Newcastle",     nat:"England",       pos:"Defender" },
  { firstname:"Jan",       surname:"BEDNAREK",    club:"Southampton",   nat:"Poland",        pos:"Defender" },
  { firstname:"Tyrone",    surname:"MINGS",       club:"Villa",         nat:"England",       pos:"Defender" },
  { firstname:"Ezri",      surname:"KONSA",       club:"Villa",         nat:"England",       pos:"Defender" },
  { firstname:"Matty",     surname:"CASH",        club:"Villa",         nat:"England",       pos:"Defender" },
  { firstname:"Fikayo",    surname:"TOMORI",      club:"Chelsea",       nat:"England",       pos:"Defender" },
  { firstname:"Kalidou",   surname:"KOULIBALY",   club:"Chelsea",       nat:"Senegal",       pos:"Defender" },
  { firstname:"Wesley",    surname:"FOFANA",      club:"Chelsea",       nat:"France",        pos:"Defender" },
  { firstname:"Marc",      surname:"GUSTO",       club:"Chelsea",       nat:"France",        pos:"Defender" },
  { firstname:"Ivan",      surname:"PERISIC",     club:"Spurs",         nat:"Croatia",       pos:"Defender" },
  { firstname:"Matt",      surname:"DOHERTY",     club:"Spurs",         nat:"Ireland",       pos:"Defender" },
  { firstname:"Ryan",      surname:"SESSEGNON",   club:"Spurs",         nat:"England",       pos:"Defender" },
  { firstname:"Levi",      surname:"COLWILL",     club:"Chelsea",       nat:"England",       pos:"Defender" },
  { firstname:"Trent",     surname:"ARNOLD",      club:"Liverpool",     nat:"England",       pos:"Defender" },

  // Midfielders
  { firstname:"Declan",    surname:"RICE",        club:"Arsenal",       nat:"England",       pos:"Midfielder" },
  { firstname:"Mason",     surname:"MOUNT",       club:"Man Utd",       nat:"England",       pos:"Midfielder" },
  { firstname:"Kalvin",    surname:"PHILLIPS",    club:"Leeds",         nat:"England",       pos:"Midfielder" },
  { firstname:"Jude",      surname:"BELLINGHAM",  club:"Birmingham",    nat:"England",       pos:"Midfielder" },
  { firstname:"Steven",    surname:"GERRARD",     club:"Liverpool",     nat:"England",       pos:"Midfielder" },
  { firstname:"Frank",     surname:"LAMPARD",     club:"Chelsea",       nat:"England",       pos:"Midfielder" },
  { firstname:"Paul",      surname:"SCHOLES",     club:"Man Utd",       nat:"England",       pos:"Midfielder" },
  { firstname:"David",     surname:"SILVA",       club:"Man City",      nat:"Spain",         pos:"Midfielder" },
  { firstname:"Jack",      surname:"WILSHERE",    club:"Arsenal",       nat:"England",       pos:"Midfielder" },
  { firstname:"Cesc",      surname:"FABREGAS",    club:"Chelsea",       nat:"Spain",         pos:"Midfielder" },
  { firstname:"Luka",      surname:"MODRIC",      club:"Spurs",         nat:"Croatia",       pos:"Midfielder" },
  { firstname:"Michael",   surname:"CARRICK",     club:"Man Utd",       nat:"England",       pos:"Midfielder" },
  { firstname:"Gareth",    surname:"BARRY",       club:"Everton",       nat:"England",       pos:"Midfielder" },
  { firstname:"Scott",     surname:"PARKER",      club:"Spurs",         nat:"England",       pos:"Midfielder" },
  { firstname:"James",     surname:"MILNER",      club:"Brighton",      nat:"England",       pos:"Midfielder" },
  { firstname:"Nemanja",   surname:"MATIC",       club:"Man Utd",       nat:"Serbia",        pos:"Midfielder" },
  { firstname:"Fabian",    surname:"DELPH",       club:"Everton",       nat:"England",       pos:"Midfielder" },
  { firstname:"Danny",     surname:"DRINKWATER",  club:"Chelsea",       nat:"England",       pos:"Midfielder" },
  { firstname:"Jordan",    surname:"HENDERSON",   club:"Liverpool",     nat:"England",       pos:"Midfielder" },
  { firstname:"Philippe",  surname:"COUTINHO",    club:"Liverpool",     nat:"Brazil",        pos:"Midfielder" },
  { firstname:"Christian", surname:"ERIKSEN",     club:"Brentford",     nat:"Denmark",       pos:"Midfielder" },
  { firstname:"Mousa",     surname:"DEMBELE",     club:"Spurs",         nat:"Belgium",       pos:"Midfielder" },
  { firstname:"Dele",      surname:"ALLI",        club:"Spurs",         nat:"England",       pos:"Midfielder" },
  { firstname:"Rodri",     surname:"HERNANDEZ",   club:"Man City",      nat:"Spain",         pos:"Midfielder" },
  { firstname:"Ilkay",     surname:"GUNDOGAN",    club:"Man City",      nat:"Germany",       pos:"Midfielder" },
  { firstname:"Bruno",     surname:"FERNANDES",   club:"Man Utd",       nat:"Portugal",      pos:"Midfielder" },
  { firstname:"Bukayo",    surname:"SAKA",        club:"Arsenal",       nat:"England",       pos:"Midfielder" },
  { firstname:"Aaron",     surname:"RAMSEY",      club:"Arsenal",       nat:"Wales",         pos:"Midfielder" },
  { firstname:"Mesut",     surname:"OZIL",        club:"Arsenal",       nat:"Germany",       pos:"Midfielder" },
  { firstname:"Paul",      surname:"POGBA",       club:"Man Utd",       nat:"France",        pos:"Midfielder" },
  { firstname:"Granit",    surname:"XHAKA",       club:"Arsenal",       nat:"Switzerland",   pos:"Midfielder" },
  { firstname:"Wilfred",   surname:"NDIDI",       club:"Leicester",     nat:"Nigeria",       pos:"Midfielder" },
  { firstname:"Youri",     surname:"TIELEMANS",   club:"Leicester",     nat:"Belgium",       pos:"Midfielder" },
  { firstname:"James",     surname:"MADDISON",    club:"Spurs",         nat:"England",       pos:"Midfielder" },
  { firstname:"Jack",      surname:"GREALISH",    club:"Man City",      nat:"England",       pos:"Midfielder" },
  { firstname:"Andros",    surname:"TOWNSEND",    club:"Everton",       nat:"England",       pos:"Midfielder" },
  { firstname:"Wilfried",  surname:"ZAHA",        club:"Crystal Palace",nat:"Ivory Coast",   pos:"Midfielder" },
  { firstname:"Riyad",     surname:"MAHREZ",      club:"Man City",      nat:"Algeria",       pos:"Midfielder" },
  { firstname:"Samir",     surname:"NASRI",       club:"Man City",      nat:"France",        pos:"Midfielder" },
  { firstname:"Santi",     surname:"CAZORLA",     club:"Arsenal",       nat:"Spain",         pos:"Midfielder" },
  { firstname:"Alexis",    surname:"SANCHEZ",     club:"Man Utd",       nat:"Chile",         pos:"Midfielder" },
  { firstname:"Anthony",   surname:"MARTIAL",     club:"Man Utd",       nat:"France",        pos:"Midfielder" },
  { firstname:"Harvey",    surname:"BARNES",      club:"Newcastle",     nat:"England",       pos:"Midfielder" },
  { firstname:"Anthony",   surname:"GORDON",      club:"Newcastle",     nat:"England",       pos:"Midfielder" },
  { firstname:"Cole",      surname:"PALMER",      club:"Chelsea",       nat:"England",       pos:"Midfielder" },
  { firstname:"Jarrod",    surname:"BOWEN",       club:"West Ham",      nat:"England",       pos:"Midfielder" },
  { firstname:"Tomas",     surname:"SOUCEK",      club:"West Ham",      nat:"Czech Republic",pos:"Midfielder" },
  { firstname:"Yves",      surname:"BISSOUMA",    club:"Spurs",         nat:"Mali",          pos:"Midfielder" },
  { firstname:"Pascal",    surname:"GROSS",       club:"Brighton",      nat:"Germany",       pos:"Midfielder" },
  { firstname:"Adam",      surname:"LALLANA",     club:"Brighton",      nat:"England",       pos:"Midfielder" },
  { firstname:"Conor",     surname:"GALLAGHER",   club:"Villa",         nat:"England",       pos:"Midfielder" },
  { firstname:"Jack",      surname:"COLBACK",     club:"Newcastle",     nat:"England",       pos:"Midfielder" },
  { firstname:"Yohan",     surname:"CABAYE",      club:"Crystal Palace",nat:"France",        pos:"Midfielder" },
  { firstname:"Sofyan",    surname:"AMRABAT",     club:"Man Utd",       nat:"Morocco",       pos:"Midfielder" },
  { firstname:"Gini",      surname:"WIJNALDUM",   club:"Liverpool",     nat:"Netherlands",   pos:"Midfielder" },
  { firstname:"N'Golo",    surname:"KANTE",       club:"Chelsea",       nat:"France",        pos:"Midfielder" },
  { firstname:"Sadio",     surname:"MANE",        club:"Liverpool",     nat:"Senegal",       pos:"Midfielder" },
  { firstname:"Mohamed",   surname:"SALAH",       club:"Liverpool",     nat:"Egypt",         pos:"Midfielder" },
  { firstname:"Sean",      surname:"LONGSTAFF",   club:"Newcastle",     nat:"England",       pos:"Midfielder" },
  { firstname:"Jacob",     surname:"MURPHY",      club:"Newcastle",     nat:"England",       pos:"Midfielder" },
  { firstname:"Rodrigo",   surname:"BENTANCUR",   club:"Spurs",         nat:"Uruguay",       pos:"Midfielder" },
  { firstname:"Enzo",      surname:"FERNANDEZ",   club:"Chelsea",       nat:"Argentina",     pos:"Midfielder" },
  { firstname:"Moises",    surname:"CAICEDO",     club:"Chelsea",       nat:"Ecuador",       pos:"Midfielder" },

  // Forwards
  { firstname:"Harry",     surname:"KANE",        club:"Spurs",         nat:"England",       pos:"Forward" },
  { firstname:"Jamie",     surname:"VARDY",       club:"Leicester",     nat:"England",       pos:"Forward" },
  { firstname:"Raheem",    surname:"STERLING",    club:"Chelsea",       nat:"England",       pos:"Forward" },
  { firstname:"Marcus",    surname:"RASHFORD",    club:"Man Utd",       nat:"England",       pos:"Forward" },
  { firstname:"Romelu",    surname:"LUKAKU",      club:"Chelsea",       nat:"Belgium",       pos:"Forward" },
  { firstname:"Sergio",    surname:"AGUERO",      club:"Man City",      nat:"Argentina",     pos:"Forward" },
  { firstname:"Wayne",     surname:"ROONEY",      club:"Everton",       nat:"England",       pos:"Forward" },
  { firstname:"Didier",    surname:"DROGBA",      club:"Chelsea",       nat:"Ivory Coast",   pos:"Forward" },
  { firstname:"Luis",      surname:"SUAREZ",      club:"Liverpool",     nat:"Uruguay",       pos:"Forward" },
  { firstname:"Gareth",    surname:"BALE",        club:"Spurs",         nat:"Wales",         pos:"Forward" },
  { firstname:"Jermain",   surname:"DEFOE",       club:"Sunderland",    nat:"England",       pos:"Forward" },
  { firstname:"Peter",     surname:"CROUCH",      club:"Stoke",         nat:"England",       pos:"Forward" },
  { firstname:"Darren",    surname:"BENT",        club:"Villa",         nat:"England",       pos:"Forward" },
  { firstname:"Fernando",  surname:"TORRES",      club:"Chelsea",       nat:"Spain",         pos:"Forward" },
  { firstname:"Edin",      surname:"DZEKO",       club:"Man City",      nat:"Bosnia",        pos:"Forward" },
  { firstname:"Carlos",    surname:"TEVEZ",       club:"Man City",      nat:"Argentina",     pos:"Forward" },
  { firstname:"Erling",    surname:"HAALAND",     club:"Man City",      nat:"Norway",        pos:"Forward" },
  { firstname:"Darwin",    surname:"NUNEZ",       club:"Liverpool",     nat:"Uruguay",       pos:"Forward" },
  { firstname:"Alexander", surname:"ISAK",        club:"Newcastle",     nat:"Sweden",        pos:"Forward" },  { firstname:"Ollie",     surname:"WATKINS",     club:"Villa",         nat:"England",       pos:"Forward" },
  { firstname:"Ivan",      surname:"TONEY",       club:"Arsenal",       nat:"England",       pos:"Forward" },
  { firstname:"Gabriel",   surname:"JESUS",       club:"Arsenal",       nat:"Brazil",        pos:"Forward" },
  { firstname:"Roberto",   surname:"FIRMINO",     club:"Liverpool",     nat:"Brazil",        pos:"Forward" },
  { firstname:"Diogo",     surname:"JOTA",        club:"Liverpool",     nat:"Portugal",      pos:"Forward" },
  { firstname:"Luis",      surname:"DIAZ",        club:"Liverpool",     nat:"Colombia",      pos:"Forward" },
  { firstname:"Phil",      surname:"FODEN",       club:"Man City",      nat:"England",       pos:"Forward" },
  { firstname:"Julian",    surname:"ALVAREZ",     club:"Man City",      nat:"Argentina",     pos:"Forward" },
  { firstname:"Kai",       surname:"HAVERTZ",     club:"Arsenal",       nat:"Germany",       pos:"Forward" },
  { firstname:"Leandro",   surname:"TROSSARD",    club:"Arsenal",       nat:"Belgium",       pos:"Forward" },
  { firstname:"Eddie",     surname:"NKETIAH",     club:"Arsenal",       nat:"England",       pos:"Forward" },
  { firstname:"Hakim",     surname:"ZIYECH",      club:"Chelsea",       nat:"Morocco",       pos:"Forward" },
  { firstname:"Mykhailo",  surname:"MUDRYK",      club:"Chelsea",       nat:"Ukraine",       pos:"Forward" },
  { firstname:"Nicolas",   surname:"JACKSON",     club:"Chelsea",       nat:"Senegal",       pos:"Forward" },
  { firstname:"Bryan",     surname:"MBEUMO",      club:"Brentford",     nat:"Cameroon",      pos:"Forward" },
  { firstname:"Yoane",     surname:"WISSA",       club:"Brentford",     nat:"Congo",         pos:"Forward" },
  { firstname:"Neal",      surname:"MAUPAY",      club:"Brentford",     nat:"France",        pos:"Forward" },
  { firstname:"Raul",      surname:"JIMENEZ",     club:"Wolves",        nat:"Mexico",        pos:"Forward" },
  { firstname:"Adama",     surname:"TRAORE",      club:"Wolves",        nat:"Spain",         pos:"Forward" },
  { firstname:"Edinson",   surname:"CAVANI",      club:"Man Utd",       nat:"Uruguay",       pos:"Forward" },
  { firstname:"Olivier",   surname:"GIROUD",      club:"Chelsea",       nat:"France",        pos:"Forward" },
  { firstname:"Theo",      surname:"WALCOTT",     club:"Southampton",   nat:"England",       pos:"Forward" },
  { firstname:"Andy",      surname:"CARROLL",     club:"West Ham",      nat:"England",       pos:"Forward" },
  { firstname:"Glenn",     surname:"MURRAY",      club:"Brighton",      nat:"England",       pos:"Forward" },
  { firstname:"Josh",      surname:"KING",        club:"Bournemouth",   nat:"Norway",        pos:"Forward" },
  { firstname:"Aleksandar",surname:"MITROVIC",    club:"Fulham",        nat:"Serbia",        pos:"Forward" },
  { firstname:"Teemu",     surname:"PUKKI",       club:"Norwich",       nat:"Finland",       pos:"Forward" },
  { firstname:"Troy",      surname:"DEENEY",      club:"Watford",       nat:"England",       pos:"Forward" },
  { firstname:"Richarlison",surname:"ANDRADE",    club:"Spurs",         nat:"Brazil",        pos:"Forward" },
  { firstname:"Dejan",     surname:"KULUSEVSKI",  club:"Spurs",         nat:"Sweden",        pos:"Forward" },
  { firstname:"Callum",    surname:"WILSON",      club:"Newcastle",     nat:"England",       pos:"Forward" },
  { firstname:"Chris",     surname:"WOOD",        club:"Newcastle",     nat:"New Zealand",   pos:"Forward" },
  { firstname:"Emmanuel",  surname:"DENNIS",      club:"Watford",       nat:"Nigeria",       pos:"Forward" },
  { firstname:"Ismaila",   surname:"SARR",        club:"Watford",       nat:"Senegal",       pos:"Forward" },
  { firstname:"Michael",   surname:"ANTONIO",     club:"West Ham",      nat:"Jamaica",       pos:"Forward" },
  { firstname:"Danny",     surname:"INGS",        club:"Villa",         nat:"England",       pos:"Forward" },
  { firstname:"Odsonne",   surname:"EDOUARD",     club:"Crystal Palace",nat:"France",        pos:"Forward" },
  { firstname:"Jean-Philippe",surname:"MATETA",   club:"Crystal Palace",nat:"France",        pos:"Forward" },
  { firstname:"Eberechi",  surname:"EZE",         club:"Crystal Palace",nat:"England",       pos:"Midfielder" },
  { firstname:"Michael",   surname:"OLISE",       club:"Crystal Palace",nat:"France",        pos:"Midfielder" },
  { firstname:"Willuam",   surname:"ZAHA",        club:"Crystal Palace",nat:"Ivory Coast",   pos:"Forward" },
  { firstname:"Patson",    surname:"DAKA",        club:"Leicester",     nat:"Zambia",        pos:"Forward" },
  { firstname:"Kelechi",   surname:"IHEANACHO",   club:"Leicester",     nat:"Nigeria",       pos:"Forward" },
  { firstname:"Jamie",     surname:"MADDISON",    club:"Spurs",         nat:"England",       pos:"Midfielder" },
  { firstname:"Chris",     surname:"ARMSTRONG",   club:"Southampton",   nat:"England",       pos:"Midfielder" },
  { firstname:"Shane",     surname:"LONG",        club:"Southampton",   nat:"Ireland",       pos:"Forward" },
  { firstname:"Che",       surname:"ADAMS",       club:"Southampton",   nat:"Scotland",      pos:"Forward" },
  { firstname:"Son",       surname:"HEUNG-MIN",   club:"Spurs",         nat:"South Korea",   pos:"Forward" },
];

// Filter valid: 4–10 letters, only A-Z
const PL_VALID = PL_PLAYERS.filter(p => {
  const s = p.surname;
  return s.length >= 4 && s.length <= 10 && /^[A-Z]+$/.test(s);
});

// ── helpers ──────────────────────────────────────────────

function pickNext(exclude) {
  const pool = PL_VALID.filter(p => !exclude.includes(p.surname));
  if (!pool.length) return PL_VALID[Math.floor(Math.random() * PL_VALID.length)];
  return pool[Math.floor(Math.random() * pool.length)];
}

function getTileColours(guess, target) {
  const result = Array(target.length).fill("grey");
  const tCount = {};
  // First pass: greens
  [...target].forEach((c, i) => {
    if (guess[i] === c) { result[i] = "green"; }
    else { tCount[c] = (tCount[c] || 0) + 1; }
  });
  // Second pass: yellows
  [...guess].forEach((c, i) => {
    if (result[i] === "green") return;
    if (tCount[c] > 0) { result[i] = "yellow"; tCount[c]--; }
  });
  return result;
}

const KEYBOARD_ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","⌫"],
];

// ── Tile sizing — responsive to word length ──────────────
function tileSize(len) {
  if (len <= 4)  return { size: 60, font: "1.8rem" };
  if (len === 5) return { size: 56, font: "1.7rem" };
  if (len === 6) return { size: 50, font: "1.5rem" };
  if (len === 7) return { size: 44, font: "1.35rem" };
  if (len === 8) return { size: 40, font: "1.2rem" };
  if (len === 9) return { size: 36, font: "1.1rem" };
  return             { size: 32, font: "1rem" };  // 10
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,900;1,900&family=Barlow:wght@400;500;600;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:#0d1117;}
  ::-webkit-scrollbar{width:4px;}
  ::-webkit-scrollbar-thumb{background:#2a3545;border-radius:2px;}

  @keyframes fadeup{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
  @keyframes tileflip{0%{transform:rotateX(0deg);background:transparent}49%{transform:rotateX(-90deg)}50%{transform:rotateX(-90deg)}100%{transform:rotateX(0deg)}}
  @keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.13)}100%{transform:scale(1)}}
  @keyframes streakpop{0%{transform:scale(1)}30%{transform:scale(1.4)}100%{transform:scale(1)}}
  @keyframes revealclue{0%{opacity:0;transform:translateY(-6px)}100%{opacity:1;transform:translateY(0)}}
  @keyframes natreveal{0%{opacity:0;transform:scale(0.9)}100%{opacity:1;transform:scale(1)}}

  .tile{display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-weight:900;border-radius:4px;border:2px solid;transition:border-color 0.1s;user-select:none;}
  .tile-pop{animation:pop 0.12s ease;}
  .tile-shake{animation:shake 0.42s ease;}
  .tile-flip{animation:tileflip 0.42s ease forwards;}

  .key{height:50px;min-width:34px;padding:0 5px;display:flex;align-items:center;justify-content:center;background:#1e2a3a;border:1px solid #2a3a4a;border-radius:6px;cursor:pointer;font-family:'Barlow Condensed',sans-serif;font-size:0.95rem;font-weight:700;color:#f0f0e8;transition:all 0.12s;user-select:none;-webkit-tap-highlight-color:transparent;}
  .key:active{transform:scale(0.9);}
  .key.wide{min-width:52px;font-size:0.72rem;}
  .key.green{background:#4ddb82!important;border-color:#4ddb82!important;color:#000!important;}
  .key.yellow{background:#f5c842!important;border-color:#f5c842!important;color:#000!important;}
  .key.grey{background:#2e353f!important;border-color:#2e353f!important;color:#888!important;}

  .diff-btn{background:#0f1a26;border:1.5px solid #1e2e3e;border-radius:10px;padding:1rem 1.2rem;cursor:pointer;transition:all 0.2s;text-align:left;}
  .diff-btn:hover,.diff-btn.sel{border-color:#f5c842;background:rgba(245,200,66,0.07);}

  .lifeline-btn{background:#0f1a26;border:1px solid #1e2e3e;border-radius:8px;padding:0.55rem 0.85rem;cursor:pointer;transition:all 0.18s;display:flex;align-items:center;gap:0.45rem;font-family:'Barlow',sans-serif;font-size:0.78rem;font-weight:600;color:#f0f0e8;white-space:nowrap;}
  .lifeline-btn:hover:not(:disabled){border-color:#f5c842;background:rgba(245,200,66,0.06);}
  .lifeline-btn:disabled{opacity:0.3;cursor:not-allowed;}

  .clue-pill{display:inline-flex;align-items:center;gap:0.4rem;background:rgba(245,200,66,0.1);border:1px solid rgba(245,200,66,0.3);border-radius:6px;padding:0.38rem 0.85rem;font-size:0.82rem;color:#f5c842;font-weight:600;}
  .nat-pill{display:inline-flex;align-items:center;gap:0.4rem;background:rgba(77,219,130,0.12);border:1px solid rgba(77,219,130,0.35);border-radius:6px;padding:0.38rem 0.85rem;font-size:0.82rem;color:#4ddb82;font-weight:600;animation:natreveal 0.4s ease;}

  .toast{position:fixed;top:72px;left:50%;transform:translateX(-50%);background:#f0f0e8;color:#0d1117;padding:0.6rem 1.3rem;border-radius:8px;font-weight:700;font-size:0.88rem;z-index:200;animation:fadeup 0.22s ease;pointer-events:none;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,0.4);}
`;

const C = {
  green:  { bg:"#4ddb82", border:"#4ddb82", color:"#000" },
  yellow: { bg:"#f5c842", border:"#f5c842", color:"#000" },
  grey:   { bg:"#2e353f", border:"#2e353f", color:"#aaa" },
  empty:  { bg:"transparent", border:"#2a3545", color:"#fff" },
  active: { bg:"transparent", border:"#5a7a9a", color:"#fff" },
};

// ═══════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ═══════════════════════════════════════════════════════════
function Plinguo() {
  const [screen, setScreen]       = useState("difficulty");
  const [difficulty, setDifficulty] = useState(null);
  const [player, setPlayer]       = useState(null);
  const [guesses, setGuesses]     = useState([]);
  const [current, setCurrent]     = useState("");
  const [shakeRow, setShakeRow]   = useState(false);
  const [flipRow, setFlipRow]     = useState(-1);
  const [toast, setToast]         = useState(null);
  const [keyColours, setKeyColours] = useState({});
  const [streak, setStreak]       = useState(0);
  const [best, setBest]           = useState(0);
  const [streakPop, setStreakPop] = useState(false);
  const [seen, setSeen]           = useState([]);

  // Clues state
  const [natRevealed, setNatRevealed]         = useState(false);
  const [firstNameRevealed, setFirstNameRevealed] = useState(false);
  const [posRevealed, setPosRevealed]         = useState(false);
  const [firstLetterRevealed, setFirstLetterRevealed] = useState(false);
  // Lifeline tracking
  const [usedFirstName, setUsedFirstName]   = useState(false);
  const [usedPos, setUsedPos]               = useState(false);
  const [usedFirstLetter, setUsedFirstLetter] = useState(false);
  const [lifelinesLeft, setLifelinesLeft]   = useState(3);

  const MAX_GUESSES = 5;
  const target = player?.surname ?? "";
  const { size: tSz, font: tFont } = tileSize(target.length);
  const tileGap = target.length >= 9 ? 4 : 6;

  // ── nat auto-reveal based on difficulty + guesses ──────
  useEffect(() => {
    if (!player || natRevealed) return;
    const gc = guesses.length;
    if (difficulty === "easy" && gc === 0) setNatRevealed(true);
    if (difficulty === "medium" && gc >= 3) setNatRevealed(true);
    if (difficulty === "hard" && gc >= 4) setNatRevealed(true);
  }, [guesses.length, difficulty, player, natRevealed]);

  // ── lifelines left ──────────────────────────────────────
  const lifelineCount = [usedFirstName, usedPos, usedFirstLetter].filter(Boolean).length;
  const linesLeft = 3 - lifelineCount;

  // ── key colour tracking ─────────────────────────────────
  function updateKeys(word, colours) {
    setKeyColours(prev => {
      const next = { ...prev };
      [...word].forEach((l, i) => {
        const c = colours[i];
        if (!next[l] || c === "green" || (c === "yellow" && next[l] === "grey")) next[l] = c;
      });
      return next;
    });
  }

  // ── load player — called each correct round, lifelines NOT reset ──
  function loadPlayer(diff, seenList) {
    const p = pickNext(seenList);
    setPlayer(p);
    setGuesses([]);
    setCurrent("");
    setFlipRow(-1);
    setNatRevealed(diff === "easy");
    setFirstLetterRevealed(diff === "easy");
    setFirstNameRevealed(false);
    setPosRevealed(false);
    setKeyColours({});
    // NOTE: usedFirstName / usedPos / usedFirstLetter are NOT reset here —
    // they persist for the whole streak and only reset in startGame()
  }

  function startGame(diff) {
    setDifficulty(diff);
    setStreak(0);
    setSeen([]);
    // Reset lifelines for the brand-new streak
    setUsedFirstName(false);
    setUsedPos(false);
    setUsedFirstLetter(false);
    setScreen("playing");
    loadPlayer(diff, []);
  }

  // ── input ───────────────────────────────────────────────
  const handleKey = useCallback((key) => {
    if (screen !== "playing" || flipRow >= 0) return;
    if (key === "⌫" || key === "BACKSPACE") {
      setCurrent(c => c.slice(0, -1));
    } else if (key === "ENTER") {
      submitGuess();
    } else if (/^[A-Z]$/.test(key) && current.length < target.length) {
      setCurrent(c => c + key);
    }
  }, [screen, current, target, flipRow]);

  useEffect(() => {
    const fn = (e) => {
      const k = e.key.toUpperCase();
      if (k === "BACKSPACE" || k === "ENTER" || /^[A-Z]$/.test(k)) handleKey(k);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [handleKey]);

  // ── submit ──────────────────────────────────────────────
  function submitGuess() {
    if (current.length !== target.length) {
      showToast(`${target.length} letters needed`);
      setShakeRow(true); setTimeout(() => setShakeRow(false), 450);
      return;
    }
    const word = current.toUpperCase();
    const colours = getTileColours(word, target);
    const rowIdx = guesses.length;
    setFlipRow(rowIdx);

    setTimeout(() => {
      const newGuesses = [...guesses, { word, colours }];
      setGuesses(newGuesses);
      setCurrent("");
      setFlipRow(-1);
      updateKeys(word, colours);

      if (word === target) {
        const ns = streak + 1;
        setStreak(ns);
        if (ns > best) setBest(ns);
        setStreakPop(true); setTimeout(() => setStreakPop(false), 500);
        const msg = ns === 1 ? "Correct! 🎉" : ns < 5 ? `Correct! Streak: ${ns} 🔥` : `UNSTOPPABLE! ${ns} 🔥🔥`;
        showToast(msg);
        setTimeout(() => {
          const newSeen = [...seen, target];
          setSeen(newSeen);
          loadPlayer(difficulty, newSeen);
        }, 1500);
      } else if (newGuesses.length >= MAX_GUESSES) {
        showToast(`It was ${target}!`);
        setTimeout(() => {
          setBest(b => Math.max(b, streak));
          setScreen("over");
        }, 1800);
      }
    }, target.length * 75 + 180);
  }

  // ── lifelines ───────────────────────────────────────────
  function useLifeline(type) {
    if (linesLeft === 0) return;
    if (type === "firstname" && !usedFirstName)  { setUsedFirstName(true);   setFirstNameRevealed(true); }
    if (type === "pos"       && !usedPos)         { setUsedPos(true);         setPosRevealed(true); }
    if (type === "first"     && !usedFirstLetter) { setUsedFirstLetter(true); setFirstLetterRevealed(true); }
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  // ── grid render ─────────────────────────────────────────
  function renderGrid() {
    const rows = [];
    for (let r = 0; r < MAX_GUESSES; r++) {
      const submitted = r < guesses.length;
      const active    = r === guesses.length;
      const flipping  = r === flipRow;
      const cells = [];

      for (let c = 0; c < target.length; c++) {
        let letter = "", style = C.empty, extraClass = "";
        if (submitted) {
          const g = guesses[r];
          letter = g.word[c];
          style = C[g.colours[c]];
        } else if (flipping) {
          letter = current[c] || "";
          style = C.active;
          extraClass = "tile-flip";
        } else if (active) {
          letter = current[c] || "";
          style = letter ? C.active : C.empty;
          if (shakeRow) extraClass = "tile-shake";
          else if (letter) extraClass = "tile-pop";
        }

        cells.push(
          <div key={c}
            className={`tile ${extraClass}`}
            style={{
              width: tSz, height: tSz, fontSize: tFont,
              background: style.bg, borderColor: style.border, color: style.color,
              animationDelay: flipping ? `${c * 75}ms` : "0ms",
            }}
          >
            {letter}
          </div>
        );
      }

      rows.push(
        <div key={r} style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
          <div style={{ display: "flex", gap: tileGap }}>
            {cells}
          </div>
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: submitted
              ? "rgba(240,240,232,0.28)"
              : active
              ? "rgba(240,240,232,0.5)"
              : "rgba(240,240,232,0.12)",
            letterSpacing: "0.05em",
            minWidth: 28,
            textAlign: "left",
            userSelect: "none",
          }}>
            {active ? `${current.length}/${target.length}` : `${target.length}`}
          </div>
        </div>
      );
    }
    return rows;
  }

  // ── keyboard render ─────────────────────────────────────
  function renderKeyboard() {
    return KEYBOARD_ROWS.map((row, ri) => (
      <div key={ri} style={{ display: "flex", gap: 4, justifyContent: "center" }}>
        {row.map(k => {
          const kc = keyColours[k] || "";
          return (
            <div key={k} className={`key${(k==="ENTER"||k==="⌫")?" wide":""} ${kc}`}
              onPointerDown={() => handleKey(k)}>
              {k}
            </div>
          );
        })}
      </div>
    ));
  }

  // ─────────────────────────────────────────────────────────
  //  DIFFICULTY SCREEN
  // ─────────────────────────────────────────────────────────
  if (screen === "difficulty") {
    return (
      <div style={{ minHeight:"100vh", background:"#0d1117", color:"#f0f0e8", fontFamily:"'Barlow',sans-serif", display:"flex", flexDirection:"column", alignItems:"center", padding:"2rem 1rem" }}>
        <style>{CSS}</style>
        <div style={{ width:"100%", maxWidth:420 }}>
          {/* Logo */}
          <div style={{ textAlign:"center", marginBottom:"2rem" }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(3rem,10vw,5rem)", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", letterSpacing:-2, lineHeight:0.9, marginBottom:"0.6rem" }}>
              <span style={{ color:"#4ddb82" }}>Pl</span><span style={{ color:"#f5c842" }}>in</span><span>guo</span>
            </div>
            <p style={{ color:"rgba(240,240,232,0.42)", fontSize:"0.88rem", lineHeight:1.6 }}>Guess the PL player's surname. Build the longest streak possible.</p>
          </div>

          {/* Difficulty options */}
          <div style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.18em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", marginBottom:"0.7rem" }}>Choose difficulty</div>
          <div style={{ display:"flex", flexDirection:"column", gap:"0.65rem", marginBottom:"1.8rem" }}>
            {[
              { id:"easy",   e:"😎", label:"Easy",   col:"#4ddb82",
                clues:["Club always shown","Nationality shown immediately","First letter revealed","5 attempts per player"] },
              { id:"medium", e:"🔥", label:"Medium", col:"#f5c842",
                clues:["Club always shown","Nationality revealed after 3 guesses","5 attempts per player"] },
              { id:"hard",   e:"💀", label:"Hard",   col:"#ff5a5a",
                clues:["Club always shown","Nationality revealed on final guess","No other clues","5 attempts per player"] },
            ].map(d => (
              <div key={d.id} className={`diff-btn${difficulty===d.id?" sel":""}`} onClick={() => setDifficulty(d.id)}>
                <div style={{ display:"flex", alignItems:"center", gap:"0.65rem", marginBottom:"0.45rem" }}>
                  <span style={{ fontSize:"1.25rem" }}>{d.e}</span>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"1.25rem", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", color:d.col }}>{d.label}</span>
                  {difficulty===d.id && <span style={{ marginLeft:"auto", fontSize:"0.65rem", color:d.col, fontWeight:700, letterSpacing:"0.1em" }}>✓ SELECTED</span>}
                </div>
                <ul style={{ listStyle:"none", paddingLeft:"2rem", display:"flex", flexDirection:"column", gap:"0.2rem" }}>
                  {d.clues.map(cl => (
                    <li key={cl} style={{ fontSize:"0.78rem", color:"rgba(240,240,232,0.42)", display:"flex", alignItems:"center", gap:"0.4rem" }}>
                      <span style={{ color:d.col, fontSize:"0.6rem" }}>▸</span> {cl}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* How to play */}
          <div style={{ background:"#0f1a26", border:"1px solid #1e2e3e", borderRadius:10, padding:"1rem 1.2rem", marginBottom:"1.8rem" }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"0.85rem", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", color:"#f5c842", letterSpacing:"0.08em", marginBottom:"0.65rem" }}>How to play</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"0.38rem", fontSize:"0.8rem", color:"rgba(240,240,232,0.55)", lineHeight:1.5 }}>
              <div>⚽ Guess a PL player's <strong style={{ color:"#f0f0e8" }}>surname</strong> in 5 tries</div>
              <div>🟩 <strong style={{ color:"#4ddb82" }}>Green</strong> — right letter, right position</div>
              <div>🟨 <strong style={{ color:"#f5c842" }}>Yellow</strong> — right letter, wrong position</div>
              <div>⬛ Grey — letter not in the name</div>
              <div>💡 3 lifelines per streak: First Name · Position · First Letter</div>
              <div>🔗 Each correct guess extends your streak</div>
            </div>
          </div>

          <button
            disabled={!difficulty}
            style={{ width:"100%", padding:"0.95rem", fontSize:"1.05rem", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", letterSpacing:"0.05em", background:difficulty?"#f5c842":"#1e2a3a", color:difficulty?"#0d1117":"rgba(240,240,232,0.2)", border:"none", borderRadius:8, cursor:difficulty?"pointer":"not-allowed", transition:"all 0.2s" }}
            onClick={() => difficulty && startGame(difficulty)}
          >
            Start playing →
          </button>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────
  //  GAME OVER SCREEN
  // ─────────────────────────────────────────────────────────
  if (screen === "over") {
    const diffColour = difficulty==="easy"?"#4ddb82":difficulty==="medium"?"#f5c842":"#ff5a5a";
    return (
      <div style={{ minHeight:"100vh", background:"#0d1117", color:"#f0f0e8", fontFamily:"'Barlow',sans-serif", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"2rem 1rem" }}>
        <style>{CSS}</style>
        <div style={{ width:"100%", maxWidth:380, textAlign:"center" }}>
          <div style={{ fontSize:"3rem", marginBottom:"0.8rem" }}>💔</div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(2rem,7vw,3rem)", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", letterSpacing:-1, marginBottom:"0.4rem" }}>
            Streak <span style={{ color:"#ff5a5a" }}>over</span>
          </div>
          <div style={{ fontSize:"0.88rem", color:"rgba(240,240,232,0.4)", marginBottom:"2rem" }}>
            The answer was <strong style={{ color:"#f5c842" }}>{player?.firstname} {target}</strong> — {player?.club}
          </div>

          {/* Stats */}
          <div style={{ display:"flex", gap:"2rem", justifyContent:"center", marginBottom:"2.5rem" }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"3rem", fontWeight:900, fontStyle:"italic", color:"#ff5a5a", lineHeight:1 }}>{streak}</div>
              <div style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(240,240,232,0.32)", marginTop:3 }}>Final streak</div>
            </div>
            <div style={{ width:1, background:"#1e2e3e" }} />
            <div style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"3rem", fontWeight:900, fontStyle:"italic", color:"#f5c842", lineHeight:1 }}>{best}</div>
              <div style={{ fontSize:"0.65rem", fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(240,240,232,0.32)", marginTop:3 }}>Best ever</div>
            </div>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"0.65rem" }}>
            <button style={{ background:"#f5c842", color:"#0d1117", border:"none", borderRadius:8, padding:"0.9rem", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"1.05rem", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", letterSpacing:"0.05em", cursor:"pointer", width:"100%" }}
              onClick={() => { setScreen("playing"); loadPlayer(difficulty, []); setSeen([]); setStreak(0); }}>
              🔄 Try again
            </button>
            <button style={{ background:"transparent", color:"rgba(240,240,232,0.45)", border:`1px solid ${diffColour}40`, borderRadius:8, padding:"0.8rem", fontFamily:"'Barlow Condensed',sans-serif", fontSize:"0.9rem", fontWeight:700, fontStyle:"italic", textTransform:"uppercase", cursor:"pointer", width:"100%", transition:"all 0.2s" }}
              onClick={() => { setScreen("difficulty"); setDifficulty(null); setStreak(0); setBest(b=>b); }}>
              Change difficulty
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────
  //  PLAYING SCREEN
  // ─────────────────────────────────────────────────────────
  const diffCol  = difficulty==="easy"?"#4ddb82":difficulty==="medium"?"#f5c842":"#ff5a5a";
  const diffEmoji = difficulty==="easy"?"😎":difficulty==="medium"?"🔥":"💀";
  const attLeft  = MAX_GUESSES - guesses.length;
  const lifeLeft = linesLeft;

  // Which lifelines are available
  const canFirstName   = !usedFirstName   && lifeLeft > 0;
  const canPos         = !usedPos         && lifeLeft > 0;
  const canFirstLetter = !usedFirstLetter && lifeLeft > 0 && difficulty !== "easy";

  return (
    <div style={{ minHeight:"100vh", background:"#0d1117", color:"#f0f0e8", fontFamily:"'Barlow',sans-serif", display:"flex", flexDirection:"column", alignItems:"center" }}>
      <style>{CSS}</style>
      {toast && <div className="toast">{toast}</div>}

      {/* ── TOP BAR ── */}
      <div style={{ width:"100%", background:"rgba(13,17,23,0.97)", backdropFilter:"blur(8px)", borderBottom:"1px solid #1a2535", padding:"0 1.1rem", height:52, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:30 }}>
        <button onClick={() => setScreen("difficulty")} style={{ background:"none", border:"none", color:"rgba(240,240,232,0.38)", cursor:"pointer", fontSize:"0.78rem", fontFamily:"'Barlow',sans-serif", fontWeight:600, padding:"0.4rem 0" }}>← Back</button>
        <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"1.4rem", fontWeight:900, fontStyle:"italic", textTransform:"uppercase", letterSpacing:-1 }}>
          <span style={{ color:"#4ddb82" }}>Pl</span><span style={{ color:"#f5c842" }}>in</span><span>guo</span>
        </span>
        <div style={{ display:"flex", alignItems:"center", gap:"0.55rem" }}>
          <div style={{ textAlign:"right" }}>
            <div className={streakPop?"tile-pop":""} style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"1.45rem", fontWeight:900, fontStyle:"italic", color:"#f5c842", lineHeight:1 }}>{streak}</div>
            <div style={{ fontSize:"0.55rem", color:"rgba(240,240,232,0.28)", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase" }}>streak</div>
          </div>
          <div style={{ width:1, height:26, background:"#1a2535" }} />
          <div style={{ textAlign:"right" }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"1.45rem", fontWeight:900, fontStyle:"italic", color:"rgba(240,240,232,0.35)", lineHeight:1 }}>{best}</div>
            <div style={{ fontSize:"0.55rem", color:"rgba(240,240,232,0.22)", fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase" }}>best</div>
          </div>
        </div>
      </div>

      <div style={{ width:"100%", maxWidth:460, padding:"1rem 0.9rem 2rem", display:"flex", flexDirection:"column", gap:"0.85rem" }}>

        {/* Difficulty + attempts bar */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontSize:"0.68rem", background:`${diffCol}18`, border:`1px solid ${diffCol}35`, color:diffCol, padding:"0.2rem 0.6rem", borderRadius:4, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase" }}>{diffEmoji} {difficulty}</span>
          <div style={{ display:"flex", alignItems:"center", gap:"0.5rem" }}>
            <span style={{ fontSize:"0.75rem", color:"rgba(240,240,232,0.35)", fontWeight:600 }}>{attLeft} left</span>
            <div style={{ display:"flex", gap:3 }}>
              {[...Array(MAX_GUESSES)].map((_,i) => (
                <div key={i} style={{ width:5, height:5, borderRadius:"50%", background: i < attLeft ? diffCol : "#1e2e3e", transition:"background 0.3s" }} />
              ))}
            </div>
          </div>
        </div>

        {/* ── CLUE PANEL ── */}
        <div style={{ background:"#0c1520", border:"1px solid #1a2535", borderRadius:10, padding:"0.85rem 1rem", display:"flex", flexDirection:"column", gap:"0.5rem" }}>

          {/* Club — always shown */}
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
            <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>Club</span>
            <span className="clue-pill">⚽ {player?.club}</span>
          </div>

          {/* Nationality — auto-revealed based on difficulty */}
          <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
            <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>Nation</span>
            {natRevealed
              ? <span className="nat-pill">🌍 {player?.nat}</span>
              : <span style={{ fontSize:"0.78rem", color:"rgba(240,240,232,0.22)", fontStyle:"italic" }}>
                  {difficulty==="medium" ? `Revealed after 3 guesses (${Math.max(0, 3 - guesses.length)} left)` : `Revealed on final guess`}
                </span>
            }
          </div>

          {/* Easy: first letter always shown */}
          {difficulty === "easy" && (
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
              <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>Starts</span>
              <span className="clue-pill">🔤 {player?.surname[0]}</span>
            </div>
          )}

          {/* Hard: letter count */}
          {difficulty === "hard" && (
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
              <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>Letters</span>
              <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                {[...Array(target.length)].map((_,i) => (
                  <div key={i} style={{ width:14, height:3, background:"#2a3a4a", borderRadius:2 }} />
                ))}
                <span style={{ fontSize:"0.75rem", color:"rgba(240,240,232,0.35)", marginLeft:4 }}>{target.length}</span>
              </div>
            </div>
          )}

          {/* Lifeline-revealed clues */}
          {firstNameRevealed && (
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", animation:"revealclue 0.35s ease" }}>
              <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>First</span>
              <span className="nat-pill">👤 {player?.firstname}</span>
            </div>
          )}
          {posRevealed && (
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", animation:"revealclue 0.35s ease" }}>
              <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>Pos</span>
              <span className="nat-pill">📍 {player?.pos}</span>
            </div>
          )}
          {usedFirstLetter && firstLetterRevealed && (
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", animation:"revealclue 0.35s ease" }}>
              <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)", minWidth:60 }}>Starts</span>
              <span className="nat-pill">🔤 {player?.surname[0]}</span>
            </div>
          )}
        </div>

        {/* ── GRID ── */}
        <div style={{ display:"flex", flexDirection:"column", gap: tileGap, alignItems:"center", padding:"0.5rem 0" }}>
          {renderGrid()}
        </div>

        {/* ── LIFELINES ── */}
        <div style={{ display:"flex", flexDirection:"column", gap:"0.45rem" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ fontSize:"0.62rem", fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:"rgba(240,240,232,0.28)" }}>Lifelines</span>
            <div style={{ display:"flex", gap:3, alignItems:"center" }}>
              {[...Array(3)].map((_,i) => (
                <div key={i} style={{ width:7, height:7, borderRadius:"50%", background: i < lifeLeft ? "#f5c842" : "#1e2e3e" }} />
              ))}
              <span style={{ fontSize:"0.62rem", color:"rgba(240,240,232,0.28)", marginLeft:4 }}>{lifeLeft}/3</span>
            </div>
          </div>
          <div style={{ display:"flex", gap:"0.45rem", flexWrap:"wrap" }}>
            <button className="lifeline-btn" disabled={!canFirstName} onClick={() => useLifeline("firstname")}>
              👤 First name
            </button>
            <button className="lifeline-btn" disabled={!canPos} onClick={() => useLifeline("pos")}>
              📍 Position
            </button>
            {difficulty !== "easy" && (
              <button className="lifeline-btn" disabled={!canFirstLetter} onClick={() => useLifeline("first")}>
                🔤 First letter
              </button>
            )}
          </div>
        </div>

        {/* ── KEYBOARD ── */}
        <div style={{ display:"flex", flexDirection:"column", gap:5, marginTop:"0.3rem" }}>
          {renderKeyboard()}
        </div>

      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  CAPS — Higher or Lower on PL Appearances
// ═══════════════════════════════════════════════════════════
const CAPS_DATA = [
  // 600+
  { name:"James Milner",         club:"Brighton",         apps:658, pos:"Midfielder" },
  { name:"Gareth Barry",         club:"West Brom",         apps:653, pos:"Midfielder" },
  { name:"Ryan Giggs",           club:"Man Utd",           apps:632, pos:"Midfielder" },
  { name:"Frank Lampard",        club:"Chelsea",           apps:609, pos:"Midfielder" },
  // 500–599
  { name:"David James",          club:"Portsmouth",        apps:572, pos:"Goalkeeper" },
  { name:"Gary Speed",           club:"Bolton",            apps:535, pos:"Midfielder" },
  { name:"Emile Heskey",         club:"Aston Villa",       apps:516, pos:"Forward"    },
  { name:"Mark Schwarzer",       club:"Chelsea",           apps:514, pos:"Goalkeeper" },
  { name:"Jamie Carragher",      club:"Liverpool",         apps:508, pos:"Defender"   },
  { name:"Phil Neville",         club:"Everton",           apps:505, pos:"Defender"   },
  { name:"Paul Scholes",         club:"Man Utd",           apps:499, pos:"Midfielder" },
  { name:"Steven Gerrard",       club:"Liverpool",         apps:493, pos:"Midfielder" },
  { name:"John Terry",           club:"Chelsea",           apps:492, pos:"Defender"   },
  { name:"Wayne Rooney",         club:"Everton",           apps:491, pos:"Forward"    },
  { name:"Jermain Defoe",        club:"Bournemouth",       apps:496, pos:"Forward"    },
  // 400–499
  { name:"Kevin Davies",         club:"Bolton",            apps:445, pos:"Forward"    },
  { name:"Petr Cech",            club:"Arsenal",           apps:443, pos:"Goalkeeper" },
  { name:"Alan Shearer",         club:"Newcastle",         apps:441, pos:"Forward"    },
  { name:"Hugo Lloris",          club:"Spurs",             apps:430, pos:"Goalkeeper" },
  { name:"Brad Friedel",         club:"Spurs",             apps:450, pos:"Goalkeeper" },
  { name:"Michael Carrick",      club:"Man Utd",           apps:464, pos:"Midfielder" },
  { name:"Peter Crouch",         club:"Stoke",             apps:468, pos:"Forward"    },
  { name:"Leighton Baines",      club:"Everton",           apps:420, pos:"Defender"   },
  { name:"Rio Ferdinand",        club:"QPR",               apps:455, pos:"Defender"   },
  { name:"Gary Neville",         club:"Man Utd",           apps:400, pos:"Defender"   },
  { name:"David Silva",          club:"Man City",          apps:436, pos:"Midfielder" },
  { name:"Kyle Walker",          club:"Man City",          apps:398, pos:"Defender"   },
  { name:"Aaron Ramsey",         club:"Arsenal",           apps:369, pos:"Midfielder" },
  { name:"Theo Walcott",         club:"Everton",           apps:397, pos:"Forward"    },
  { name:"Robbie Fowler",        club:"Blackburn",         apps:379, pos:"Forward"    },
  { name:"Ashley Cole",          club:"Chelsea",           apps:385, pos:"Defender"   },
  { name:"Teddy Sheringham",     club:"West Ham",          apps:418, pos:"Forward"    },
  { name:"Patrice Evra",         club:"Man Utd",           apps:379, pos:"Defender"   },
  { name:"Phil Jagielka",        club:"Everton",           apps:385, pos:"Defender"   },
  { name:"Eden Hazard",          club:"Chelsea",           apps:352, pos:"Midfielder" },
  { name:"Raheem Sterling",      club:"Chelsea",           apps:420, pos:"Forward"    },
  { name:"David de Gea",         club:"Man Utd",           apps:390, pos:"Goalkeeper" },
  // 300–399
  { name:"Heung-min Son",        club:"Spurs",             apps:376, pos:"Forward"    },
  { name:"Wilfried Zaha",        club:"Crystal Palace",    apps:384, pos:"Midfielder" },
  { name:"Paul Robinson",        club:"Blackburn",         apps:378, pos:"Goalkeeper" },
  { name:"Shay Given",           club:"Aston Villa",       apps:354, pos:"Goalkeeper" },
  { name:"Darren Bent",          club:"Aston Villa",       apps:353, pos:"Forward"    },
  { name:"Stewart Downing",      club:"Middlesbrough",     apps:360, pos:"Midfielder" },
  { name:"Jordan Henderson",     club:"Liverpool",         apps:392, pos:"Midfielder" },
  { name:"Kasper Schmeichel",    club:"Leicester",         apps:380, pos:"Goalkeeper" },
  { name:"Riyad Mahrez",         club:"Man City",          apps:305, pos:"Midfielder" },
  { name:"Laurent Koscielny",    club:"Arsenal",           apps:313, pos:"Defender"   },
  { name:"Christian Eriksen",    club:"Brentford",         apps:305, pos:"Midfielder" },
  { name:"Robbie Keane",         club:"Aston Villa",       apps:371, pos:"Forward"    },
  { name:"Joleon Lescott",       club:"West Brom",         apps:317, pos:"Defender"   },
  { name:"Glenn Johnson",        club:"Stoke",             apps:307, pos:"Defender"   },
  { name:"Jamie Vardy",          club:"Leicester",         apps:360, pos:"Forward"    },
  { name:"Harry Kane",           club:"Spurs",             apps:320, pos:"Forward"    },
  { name:"Cesc Fabregas",        club:"Chelsea",           apps:350, pos:"Midfielder" },
  { name:"Adam Lallana",         club:"Brighton",          apps:323, pos:"Midfielder" },
  { name:"Michael Dawson",       club:"Spurs",             apps:308, pos:"Defender"   },
  { name:"Leon Osman",           club:"Everton",           apps:350, pos:"Midfielder" },
  { name:"Andrew Cole",          club:"Sunderland",        apps:414, pos:"Forward"    },
  { name:"Granit Xhaka",         club:"Arsenal",           apps:253, pos:"Midfielder" },
  // 200–299
  { name:"N'Golo Kante",         club:"Chelsea",           apps:269, pos:"Midfielder" },
  { name:"Dele Alli",            club:"Everton",           apps:269, pos:"Midfielder" },
  { name:"Sadio Mane",           club:"Liverpool",         apps:269, pos:"Forward"    },
  { name:"John Stones",          club:"Man City",          apps:267, pos:"Defender"   },
  { name:"Vincent Kompany",      club:"Man City",          apps:265, pos:"Defender"   },
  { name:"Kevin De Bruyne",      club:"Man City",          apps:258, pos:"Midfielder" },
  { name:"Bernardo Silva",       club:"Man City",          apps:258, pos:"Midfielder" },
  { name:"Romelu Lukaku",        club:"Chelsea",           apps:252, pos:"Forward"    },
  { name:"Declan Rice",          club:"Arsenal",           apps:245, pos:"Midfielder" },
  { name:"Jack Grealish",        club:"Man City",          apps:240, pos:"Midfielder" },
  { name:"Ederson",              club:"Man City",          apps:236, pos:"Goalkeeper" },
  { name:"Michael Antonio",      club:"West Ham",          apps:235, pos:"Forward"    },
  { name:"Andrew Robertson",     club:"Liverpool",         apps:234, pos:"Defender"   },
  { name:"Yaya Toure",           club:"Man City",          apps:230, pos:"Midfielder" },
  { name:"Trent Alexander-Arnold",club:"Liverpool",        apps:221, pos:"Defender"   },
  { name:"Paul Pogba",           club:"Man Utd",           apps:225, pos:"Midfielder" },
  { name:"Phil Foden",           club:"Man City",          apps:219, pos:"Midfielder" },
  { name:"Roberto Firmino",      club:"Liverpool",         apps:218, pos:"Forward"    },
  { name:"Nemanja Vidic",        club:"Man Utd",           apps:211, pos:"Defender"   },
  { name:"Wayne Bridge",         club:"Man City",          apps:212, pos:"Defender"   },
  { name:"Gareth Bale",          club:"Spurs",             apps:203, pos:"Forward"    },
  { name:"Marcos Alonso",        club:"Chelsea",           apps:190, pos:"Defender"   },
  { name:"Alisson Becker",       club:"Liverpool",         apps:195, pos:"Goalkeeper" },
  { name:"Mesut Ozil",           club:"Arsenal",           apps:197, pos:"Midfielder" },
  { name:"Bruno Fernandes",      club:"Man Utd",           apps:196, pos:"Midfielder" },
  { name:"Mason Mount",          club:"Man Utd",           apps:195, pos:"Midfielder" },
  { name:"Robin van Persie",     club:"Man Utd",           apps:194, pos:"Forward"    },
  { name:"Luke Shaw",            club:"Man Utd",           apps:194, pos:"Defender"   },
  { name:"Alexandre Lacazette",  club:"Arsenal",           apps:206, pos:"Forward"    },
  // 100–199
  { name:"Mohamed Salah",        club:"Liverpool",         apps:299, pos:"Forward"    },
  { name:"Virgil van Dijk",      club:"Liverpool",         apps:185, pos:"Defender"   },
  { name:"Ruben Dias",           club:"Man City",          apps:185, pos:"Defender"   },
  { name:"Jarrod Bowen",         club:"West Ham",          apps:185, pos:"Midfielder" },
  { name:"Harry Maguire",        club:"Man Utd",           apps:224, pos:"Defender"   },
  { name:"Danny Ings",           club:"Aston Villa",       apps:261, pos:"Forward"    },
  { name:"Ollie Watkins",        club:"Aston Villa",       apps:175, pos:"Forward"    },
  { name:"Conor Gallagher",      club:"Aston Villa",       apps:176, pos:"Midfielder" },
  { name:"James Maddison",       club:"Spurs",             apps:220, pos:"Midfielder" },
  { name:"Jack Wilshere",        club:"Bournemouth",       apps:197, pos:"Midfielder" },
  { name:"Alexis Sanchez",       club:"Man Utd",           apps:166, pos:"Forward"    },
  { name:"Reece James",          club:"Chelsea",           apps:163, pos:"Defender"   },
  { name:"Santi Cazorla",        club:"Arsenal",           apps:180, pos:"Midfielder" },
  { name:"Richarlison",          club:"Spurs",             apps:152, pos:"Forward"    },
  { name:"Ben Chilwell",         club:"Chelsea",           apps:148, pos:"Defender"   },
  { name:"Philippe Coutinho",    club:"Liverpool",         apps:152, pos:"Midfielder" },
  { name:"Pierre-Emerick Aubameyang",club:"Arsenal",       apps:128, pos:"Forward"    },
  { name:"Fernando Torres",      club:"Chelsea",           apps:213, pos:"Forward"    },
  { name:"Leroy Sane",           club:"Man City",          apps:135, pos:"Forward"    },
  { name:"Luis Suarez",          club:"Liverpool",         apps:133, pos:"Forward"    },
  { name:"Luka Modric",          club:"Spurs",             apps:127, pos:"Midfielder" },
  { name:"Sergio Aguero",        club:"Man City",          apps:275, pos:"Forward"    },
  { name:"Nicolas Pepe",         club:"Arsenal",           apps:112, pos:"Forward"    },
  { name:"Gabriel Jesus",        club:"Arsenal",           apps:159, pos:"Forward"    },
  { name:"Mitrovic",             club:"Fulham",            apps:149, pos:"Forward"    },
  { name:"Marcus Rashford",      club:"Man Utd",           apps:296, pos:"Forward"    },
  { name:"Bukayo Saka",          club:"Arsenal",           apps:198, pos:"Midfielder" },
  { name:"Said Benrahma",        club:"West Ham",          apps:120, pos:"Midfielder" },
  { name:"Dejan Kulusevski",     club:"Spurs",             apps:100, pos:"Forward"    },
  { name:"Rodrigo Bentancur",    club:"Spurs",             apps:91,  pos:"Midfielder" },
  { name:"Ivan Toney",           club:"Arsenal",           apps:90,  pos:"Forward"    },
  { name:"Erling Haaland",       club:"Man City",          apps:83,  pos:"Forward"    },
  { name:"Darwin Nunez",         club:"Liverpool",         apps:78,  pos:"Forward"    },
  { name:"Thiago Silva",         club:"Chelsea",           apps:79,  pos:"Defender"   },
  { name:"Cole Palmer",          club:"Chelsea",           apps:68,  pos:"Midfielder" },
];

function randFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickShuffled(exclude) {
  const pool = CAPS_DATA.filter(p => !exclude.includes(p.name));
  if (pool.length === 0) return randFrom(CAPS_DATA);
  return pool[Math.floor(Math.random() * pool.length)];
}

function Caps() {
  const [phase, setPhase]       = useState("intro");  // intro | playing | over
  const [anchor, setAnchor]     = useState(null);
  const [challenger, setChallenger] = useState(null);
  const [streak, setStreak]     = useState(0);
  const [best, setBest]         = useState(0);
  const [seen, setSeen]         = useState([]);
  const [revealed, setRevealed] = useState(false);
  const [result, setResult]     = useState(null);    // "correct" | "wrong"
  const [busy, setBusy]         = useState(false);

  // ── Initialise on first mount ──────────────────────────
  useEffect(() => {
    const a = randFrom(CAPS_DATA);
    let b = randFrom(CAPS_DATA);
    while (b.name === a.name) b = randFrom(CAPS_DATA);
    setAnchor(a);
    setChallenger(b);
    setSeen([a.name, b.name]);
  }, []);

  function restartGame() {
    const a = randFrom(CAPS_DATA);
    let b = randFrom(CAPS_DATA);
    while (b.name === a.name) b = randFrom(CAPS_DATA);
    setAnchor(a);
    setChallenger(b);
    setSeen([a.name, b.name]);
    setStreak(0);
    setRevealed(false);
    setResult(null);
    setBusy(false);
    setPhase("intro");
  }

  function startPlaying() { setPhase("playing"); }

  function makeGuess(dir) {
    if (busy || !anchor || !challenger) return;
    setBusy(true);

    const correct =
      (dir === "higher" && challenger.apps >= anchor.apps) ||
      (dir === "lower"  && challenger.apps <= anchor.apps);

    setRevealed(true);
    setResult(correct ? "correct" : "wrong");

    setTimeout(() => {
      if (!correct) {
        setBest(b => Math.max(b, streak));
        setPhase("over");
        return;
      }

      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > best) setBest(newStreak);

      // challenger becomes new anchor; pick fresh challenger
      const newSeen = [...seen];
      let next = pickShuffled(newSeen);
      // make sure it's different from current challenger too
      let tries = 0;
      while (next.name === challenger.name && tries < 20) {
        next = pickShuffled(newSeen);
        tries++;
      }
      newSeen.push(next.name);

      setAnchor(challenger);
      setChallenger(next);
      setSeen(newSeen);
      setRevealed(false);
      setResult(null);
      setBusy(false);
    }, 1400);
  }

  const CAPS_CSS = `
    @keyframes capsIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes glow-green{0%,100%{box-shadow:0 0 0 0 rgba(77,219,130,0)}50%{box-shadow:0 0 0 12px rgba(77,219,130,0.2)}}
    @keyframes glow-red{0%,100%{box-shadow:0 0 0 0 rgba(255,90,90,0)}50%{box-shadow:0 0 0 12px rgba(255,90,90,0.2)}}
    .caps-card{background:#0c1e30;border:1.5px solid #1e3048;border-radius:14px;padding:1.6rem 1.4rem;text-align:center;transition:border-color 0.3s;}
    .caps-card.correct{border-color:#4ddb82;animation:glow-green 0.6s ease;}
    .caps-card.wrong{border-color:#ff5a5a;animation:glow-red 0.6s ease;}
    .caps-apps{font-family:'Barlow Condensed',sans-serif;font-size:clamp(3rem,12vw,5rem);font-weight:900;font-style:italic;line-height:1;animation:capsIn 0.3s ease;}
    .caps-higher{width:100%;padding:1rem;background:linear-gradient(135deg,#1a7a42,#4ddb82);color:#000;border:none;border-radius:12px;font-family:'Barlow Condensed',sans-serif;font-size:1.3rem;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:0.04em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:0.5rem;transition:all 0.18s;}
    .caps-higher:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 20px rgba(77,219,130,0.3);}
    .caps-lower{width:100%;padding:1rem;background:linear-gradient(135deg,#7a1a1a,#e84040);color:#fff;border:none;border-radius:12px;font-family:'Barlow Condensed',sans-serif;font-size:1.3rem;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:0.04em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:0.5rem;transition:all 0.18s;}
    .caps-lower:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 20px rgba(232,64,64,0.3);}
    .caps-higher:disabled,.caps-lower:disabled{opacity:0.45;cursor:not-allowed;transform:none !important;box-shadow:none !important;}
  `;

  const bar = (
    <div style={{width:"100%",background:"rgba(10,22,40,0.96)",backdropFilter:"blur(8px)",borderBottom:"1px solid #1a2535",padding:"0 1.2rem",height:52,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:30}}>
      <button onClick={restartGame} style={{background:"none",border:"none",color:"rgba(240,240,232,0.38)",cursor:"pointer",fontSize:"0.78rem",fontFamily:"'Barlow',sans-serif",fontWeight:600,padding:"0.4rem 0"}}>← Quit</button>
      <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.4rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1}}>📊 <span style={{color:"#f5c842"}}>Caps</span></span>
      <div style={{display:"flex",alignItems:"center",gap:"0.55rem"}}>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.45rem",fontWeight:900,fontStyle:"italic",color:"#f5c842",lineHeight:1}}>{streak}</div>
          <div style={{fontSize:"0.55rem",color:"rgba(240,240,232,0.28)",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>streak</div>
        </div>
        <div style={{width:1,height:26,background:"#1a2535"}}/>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.45rem",fontWeight:900,fontStyle:"italic",color:"rgba(240,240,232,0.35)",lineHeight:1}}>{best}</div>
          <div style={{fontSize:"0.55rem",color:"rgba(240,240,232,0.22)",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>best</div>
        </div>
      </div>
    </div>
  );

  function PlayerCard({ player, showApps, resultClass }) {
    if (!player) return null;
    return (
      <div className={`caps-card ${resultClass || ""}`}>
        <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(1.3rem,5vw,1.8rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-0.5,marginBottom:"0.25rem",lineHeight:1.1}}>{player.name}</div>
        <div style={{fontSize:"0.75rem",color:"rgba(240,240,232,0.38)",marginBottom:"1rem"}}>{player.club} · {player.pos}</div>
        <div style={{fontSize:"0.6rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.28)",marginBottom:"0.3rem"}}>PL Appearances</div>
        {showApps
          ? <div className="caps-apps" style={{color: resultClass==="correct"?"#4ddb82":resultClass==="wrong"?"#ff5a5a":"#f5c842"}}>{player.apps}</div>
          : <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(3rem,12vw,5rem)",fontWeight:900,fontStyle:"italic",color:"rgba(240,240,232,0.1)",lineHeight:1}}>?</div>
        }
      </div>
    );
  }

  // ── INTRO ───────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <div style={{minHeight:"100vh",background:"#0a1628",color:"#f0f0e8",fontFamily:"'Barlow',sans-serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
        <style>{CAPS_CSS}</style>
        {bar}
        <div style={{maxWidth:440,width:"100%",padding:"1.5rem 1rem 3rem",display:"flex",flexDirection:"column",gap:"1.2rem",animation:"capsIn 0.4s ease"}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(1.8rem,6vw,2.6rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1,marginBottom:"0.35rem"}}>Higher or <span style={{color:"#f5c842"}}>Lower?</span></div>
            <p style={{color:"rgba(240,240,232,0.4)",fontSize:"0.85rem",lineHeight:1.6}}>Does the next player have more or fewer Premier League appearances? Build the longest streak you can.</p>
          </div>

          {/* Anchor card — fully revealed */}
          <div>
            <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.28)",marginBottom:"0.5rem",textAlign:"center"}}>Starting player</div>
            <PlayerCard player={anchor} showApps={true} />
          </div>

          <button
            style={{background:"#f5c842",color:"#0a1628",border:"none",borderRadius:10,padding:"1rem",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.1rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:"0.05em",cursor:"pointer",transition:"all 0.2s",width:"100%"}}
            onClick={startPlaying}
          >
            Start →
          </button>
          <p style={{textAlign:"center",fontSize:"0.72rem",color:"rgba(240,240,232,0.22)",lineHeight:1.5}}>One wrong answer ends your streak</p>
        </div>
      </div>
    );
  }

  // ── GAME OVER ───────────────────────────────────────────
  if (phase === "over") {
    return (
      <div style={{minHeight:"100vh",background:"#0a1628",color:"#f0f0e8",fontFamily:"'Barlow',sans-serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
        <style>{CAPS_CSS}</style>
        {bar}
        <div style={{maxWidth:420,width:"100%",padding:"2.5rem 1rem 3rem",textAlign:"center",animation:"capsIn 0.4s ease"}}>
          <div style={{fontSize:"3rem",marginBottom:"0.8rem"}}>💔</div>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2rem,7vw,3rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1,marginBottom:"0.5rem"}}>Streak <span style={{color:"#ff5a5a"}}>over</span></div>
          <div style={{fontSize:"0.88rem",color:"rgba(240,240,232,0.42)",marginBottom:"0.3rem"}}>
            {challenger?.name} had <strong style={{color:"#f5c842"}}>{challenger?.apps}</strong> apps
          </div>
          <div style={{fontSize:"0.8rem",color:"rgba(240,240,232,0.3)",marginBottom:"2.5rem"}}>
            vs {anchor?.name}'s {anchor?.apps}
          </div>
          <div style={{display:"flex",gap:"2rem",justifyContent:"center",marginBottom:"2.5rem"}}>
            <div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"3.5rem",fontWeight:900,fontStyle:"italic",color:"#ff5a5a",lineHeight:1}}>{streak}</div>
              <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginTop:4}}>Final streak</div>
            </div>
            <div style={{width:1,background:"#1e2e3e"}}/>
            <div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"3.5rem",fontWeight:900,fontStyle:"italic",color:"#f5c842",lineHeight:1}}>{best}</div>
              <div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginTop:4}}>Best ever</div>
            </div>
          </div>
          <button style={{background:"#f5c842",color:"#0a1628",border:"none",borderRadius:10,padding:"0.9rem",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:"0.05em",cursor:"pointer",width:"100%"}}
            onClick={restartGame}>
            🔄 Play again
          </button>
        </div>
      </div>
    );
  }

  // ── PLAYING ─────────────────────────────────────────────
  return (
    <div style={{minHeight:"100vh",background:"#0a1628",color:"#f0f0e8",fontFamily:"'Barlow',sans-serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
      <style>{CAPS_CSS}</style>
      {bar}
      <div style={{maxWidth:440,width:"100%",padding:"1.2rem 1rem 3rem",display:"flex",flexDirection:"column",gap:"0.9rem"}}>

        {/* Anchor — always revealed */}
        <div>
          <div style={{fontSize:"0.6rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.25)",marginBottom:"0.45rem",textAlign:"center"}}>Current player</div>
          <PlayerCard player={anchor} showApps={true} />
        </div>

        {/* VS divider */}
        <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
          <div style={{flex:1,height:1,background:"#1a2535"}}/>
          <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.8rem",fontWeight:900,fontStyle:"italic",color:"rgba(240,240,232,0.2)",letterSpacing:"0.12em",textTransform:"uppercase"}}>vs</span>
          <div style={{flex:1,height:1,background:"#1a2535"}}/>
        </div>

        {/* Challenger — apps hidden until guess */}
        <div>
          <div style={{fontSize:"0.6rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.25)",marginBottom:"0.45rem",textAlign:"center"}}>Next player</div>
          <PlayerCard player={challenger} showApps={revealed} resultClass={revealed ? result : null} />
        </div>

        {/* Feedback */}
        {result && (
          <div style={{textAlign:"center",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:result==="correct"?"#4ddb82":"#ff5a5a",animation:"capsIn 0.25s ease"}}>
            {result==="correct" ? "✓ Correct! Keep going" : "✗ Wrong — game over"}
          </div>
        )}

        {/* Buttons */}
        <div style={{display:"flex",gap:"0.75rem",marginTop:"0.3rem"}}>
          <button className="caps-higher" disabled={busy} onClick={()=>makeGuess("higher")}>↑ Higher</button>
          <button className="caps-lower"  disabled={busy} onClick={()=>makeGuess("lower")}>↓ Lower</button>
        </div>

        <p style={{textAlign:"center",fontSize:"0.72rem",color:"rgba(240,240,232,0.2)",lineHeight:1.5}}>
          Does <strong style={{color:"rgba(240,240,232,0.4)"}}>{challenger?.name}</strong> have more or fewer PL apps than <strong style={{color:"rgba(240,240,232,0.4)"}}>{anchor?.name}</strong>?
        </p>
      </div>
    </div>
  );
}
// ═══════════════════════════════════════════════════════════
//  MARKET MAYHEM — Transfer Wordle
// ═══════════════════════════════════════════════════════════
const MM_TRANSFERS = [
  // 2024/25
  { surname:"CAICEDO",    fullname:"MOISES CAICEDO",       from:"Brighton",      to:"Chelsea",         fee:"£115m", season:"2024/25" },
  { surname:"PALMER",     fullname:"COLE PALMER",           from:"Man City",      to:"Chelsea",         fee:"£42.5m",season:"2023/24" },
  { surname:"RICE",       fullname:"DECLAN RICE",           from:"West Ham",      to:"Arsenal",         fee:"£105m", season:"2023/24" },
  { surname:"MADDISON",   fullname:"JAMES MADDISON",        from:"Leicester",     to:"Spurs",           fee:"£40m",  season:"2023/24" },
  { surname:"BELLINGHAM", fullname:"JUDE BELLINGHAM",       from:"Dortmund",      to:"Real Madrid",     fee:"£103m", season:"2023/24" },
  { surname:"HAVERTZ",    fullname:"KAI HAVERTZ",           from:"Chelsea",       to:"Arsenal",         fee:"£65m",  season:"2023/24" },
  { surname:"KANTE",      fullname:"NGOLO KANTE",           from:"Chelsea",       to:"Al-Ittihad",      fee:"Free",  season:"2023/24" },
  { surname:"MOUNT",      fullname:"MASON MOUNT",           from:"Chelsea",       to:"Man Utd",         fee:"£60m",  season:"2023/24" },
  { surname:"KUDUS",      fullname:"MOHAMMED KUDUS",        from:"Ajax",          to:"West Ham",        fee:"£38m",  season:"2023/24" },
  { surname:"TROSSARD",   fullname:"LEANDRO TROSSARD",      from:"Brighton",      to:"Arsenal",         fee:"£27m",  season:"2022/23" },
  { surname:"MUDRYK",     fullname:"MYKHAILO MUDRYK",       from:"Shakhtar",      to:"Chelsea",         fee:"£89m",  season:"2022/23" },
  { surname:"ENZO",       fullname:"ENZO FERNANDEZ",        from:"Benfica",       to:"Chelsea",         fee:"£107m", season:"2022/23" },
  { surname:"FOFANA",     fullname:"WESLEY FOFANA",         from:"Leicester",     to:"Chelsea",         fee:"£70m",  season:"2022/23" },
  { surname:"ANTONY",     fullname:"ANTONY MATHEUS",        from:"Ajax",          to:"Man Utd",         fee:"£85m",  season:"2022/23" },
  { surname:"CUCURELLA",  fullname:"MARC CUCURELLA",        from:"Brighton",      to:"Chelsea",         fee:"£62m",  season:"2022/23" },
  { surname:"NUNEZ",      fullname:"DARWIN NUNEZ",          from:"Benfica",       to:"Liverpool",       fee:"£85m",  season:"2022/23" },
  { surname:"HAALAND",    fullname:"ERLING HAALAND",        from:"Dortmund",      to:"Man City",        fee:"£51m",  season:"2022/23" },
  { surname:"JESUS",      fullname:"GABRIEL JESUS",         from:"Man City",      to:"Arsenal",         fee:"£45m",  season:"2022/23" },
  { surname:"GABRIEL",    fullname:"GABRIEL MAGALHAES",     from:"Lille",         to:"Arsenal",         fee:"£27m",  season:"2020/21" },
  { surname:"MAGUIRE",    fullname:"HARRY MAGUIRE",         from:"Leicester",     to:"Man Utd",         fee:"£80m",  season:"2019/20" },
  { surname:"LUKAKU",     fullname:"ROMELU LUKAKU",         from:"Inter Milan",   to:"Chelsea",         fee:"£97.5m",season:"2021/22" },
  { surname:"GREALISH",   fullname:"JACK GREALISH",         from:"Aston Villa",   to:"Man City",        fee:"£100m", season:"2021/22" },
  { surname:"SANCHO",     fullname:"JADON SANCHO",          from:"Dortmund",      to:"Man Utd",         fee:"£73m",  season:"2021/22" },
  { surname:"TRIPPIER",   fullname:"KIERAN TRIPPIER",       from:"Atletico",      to:"Newcastle",       fee:"£12m",  season:"2021/22" },
  { surname:"ISAK",       fullname:"ALEXANDER ISAK",        from:"Real Sociedad", to:"Newcastle",       fee:"£63m",  season:"2022/23" },
  { surname:"FERNANDES",  fullname:"BRUNO FERNANDES",       from:"Sporting CP",   to:"Man Utd",         fee:"£67m",  season:"2019/20" },
  { surname:"VARDY",      fullname:"JAMIE VARDY",           from:"Fleetwood",     to:"Leicester",       fee:"£1m",   season:"2012/13" },
  { surname:"STERLING",   fullname:"RAHEEM STERLING",       from:"Liverpool",     to:"Man City",        fee:"£49m",  season:"2015/16" },
  { surname:"STERLING",   fullname:"RAHEEM STERLING",       from:"Man City",      to:"Chelsea",         fee:"£47.5m",season:"2022/23" },
  { surname:"SALAH",      fullname:"MOHAMED SALAH",         from:"Roma",          to:"Liverpool",       fee:"£36.9m",season:"2017/18" },
  { surname:"MANE",       fullname:"SADIO MANE",            from:"Southampton",   to:"Liverpool",       fee:"£34m",  season:"2016/17" },
  { surname:"ALISSON",    fullname:"ALISSON BECKER",        from:"Roma",          to:"Liverpool",       fee:"£67m",  season:"2018/19" },
  { surname:"VIRGIL",     fullname:"VIRGIL VAN DIJK",       from:"Southampton",   to:"Liverpool",       fee:"£75m",  season:"2017/18" },
  { surname:"POGBA",      fullname:"PAUL POGBA",            from:"Juventus",      to:"Man Utd",         fee:"£89m",  season:"2016/17" },
  { surname:"COUTINHO",   fullname:"PHILIPPE COUTINHO",     from:"Liverpool",     to:"Barcelona",       fee:"£142m", season:"2017/18" },
  { surname:"DIJK",       fullname:"VIRGIL VAN DIJK",       from:"Southampton",   to:"Liverpool",       fee:"£75m",  season:"2017/18" },
  { surname:"MAHREZ",     fullname:"RIYAD MAHREZ",          from:"Leicester",     to:"Man City",        fee:"£60m",  season:"2018/19" },
  { surname:"LAPORTE",    fullname:"AYMERIC LAPORTE",       from:"Athletic Bilbao",to:"Man City",       fee:"£57m",  season:"2017/18" },
  { surname:"SANE",       fullname:"LEROY SANE",            from:"Man City",      to:"Bayern Munich",   fee:"£55m",  season:"2020/21" },
  { surname:"MENDY",      fullname:"BENJAMIN MENDY",        from:"Monaco",        to:"Man City",        fee:"£52m",  season:"2017/18" },
  { surname:"KEPA",       fullname:"KEPA ARRIZABALAGA",     from:"Athletic Bilbao",to:"Chelsea",        fee:"£71m",  season:"2018/19" },
  { surname:"JORGINHO",   fullname:"JORGINHO FRELLO",       from:"Napoli",        to:"Chelsea",         fee:"£57m",  season:"2018/19" },
  { surname:"ZAHA",       fullname:"WILFRIED ZAHA",         from:"Crystal Palace",to:"Galatasaray",     fee:"Free",  season:"2023/24" },
  { surname:"RASHFORD",   fullname:"MARCUS RASHFORD",       from:"Man Utd",       to:"Aston Villa",     fee:"Loan",  season:"2024/25" },
  { surname:"GORDON",     fullname:"ANTHONY GORDON",        from:"Everton",       to:"Newcastle",       fee:"£45m",  season:"2022/23" },
  { surname:"SAKA",       fullname:"BUKAYO SAKA",           from:"Arsenal",       to:"Arsenal",         fee:"Academy",season:"2018/19"},
  { surname:"DIAZ",       fullname:"LUIS DIAZ",             from:"Porto",         to:"Liverpool",       fee:"£49m",  season:"2021/22" },
  { surname:"JOTA",       fullname:"DIOGO JOTA",            from:"Wolves",        to:"Liverpool",       fee:"£41m",  season:"2020/21" },
  { surname:"THIAGO",     fullname:"THIAGO ALCANTARA",      from:"Bayern Munich", to:"Liverpool",       fee:"£25m",  season:"2020/21" },
  { surname:"TONEY",      fullname:"IVAN TONEY",            from:"Peterborough",  to:"Brentford",       fee:"£10m",  season:"2020/21" },
  { surname:"WATKINS",    fullname:"OLLIE WATKINS",         from:"Brentford",     to:"Aston Villa",     fee:"£28m",  season:"2020/21" },
  { surname:"MBEUMO",     fullname:"BRYAN MBEUMO",          from:"Troyes",        to:"Brentford",       fee:"£6m",   season:"2019/20" },
  { surname:"CHILWELL",   fullname:"BEN CHILWELL",          from:"Leicester",     to:"Chelsea",         fee:"£50m",  season:"2020/21" },
  { surname:"TUCHEL",     fullname:"THOMAS TUCHEL",         from:"Chelsea",       to:"Bayern Munich",   fee:"Manager",season:"2022/23"},
  { surname:"TORRES",     fullname:"FERRAN TORRES",         from:"Man City",      to:"Barcelona",       fee:"£55m",  season:"2021/22" },
  { surname:"DIAS",       fullname:"RUBEN DIAS",            from:"Benfica",       to:"Man City",        fee:"£62m",  season:"2020/21" },
  { surname:"STONES",     fullname:"JOHN STONES",           from:"Everton",       to:"Man City",        fee:"£47.5m",season:"2016/17" },
  { surname:"DEMBELE",    fullname:"MOUSSA DEMBELE",        from:"Spurs",         to:"Barcelona",       fee:"£135m", season:"2017/18" },
  { surname:"NKUNKU",     fullname:"CHRISTOPHER NKUNKU",    from:"RB Leipzig",    to:"Chelsea",         fee:"£52m",  season:"2023/24" },
  { surname:"GALLAGHER",  fullname:"CONOR GALLAGHER",       from:"Chelsea",       to:"Aston Villa",     fee:"£40m",  season:"2024/25" },
  { surname:"GUSTO",      fullname:"MALO GUSTO",            from:"Lyon",          to:"Chelsea",         fee:"£30m",  season:"2023/24" },
  { surname:"MAATSEN",    fullname:"IAN MAATSEN",           from:"Chelsea",       to:"Aston Villa",     fee:"£37.5m",season:"2024/25" },
  { surname:"ONANA",      fullname:"ANDRE ONANA",           from:"Inter Milan",   to:"Man Utd",         fee:"£47m",  season:"2023/24" },
  { surname:"BRANTHWAITE",fullname:"JARRAD BRANTHWAITE",    from:"Carlisle",      to:"Everton",         fee:"£1.5m", season:"2020/21" },
  { surname:"MAINOO",     fullname:"KOBBIE MAINOO",         from:"Man Utd",       to:"Man Utd",         fee:"Academy",season:"2023/24"},
  { surname:"DELAP",      fullname:"LIAM DELAP",            from:"Man City",      to:"Ipswich",         fee:"£20m",  season:"2024/25" },
  { surname:"SILVA",      fullname:"THIAGO SILVA",          from:"PSG",           to:"Chelsea",         fee:"Free",  season:"2020/21" },
];

// Filter: only entries where surname is all letters 3-10 chars, fullname reasonable
const MM_VALID = MM_TRANSFERS.filter(t =>
  /^[A-Z]+$/.test(t.surname) && t.surname.length >= 3 &&
  /^[A-Z ]+$/.test(t.fullname)
);

function mmSeason(s) {
  // Return the three-season window centred on s, e.g. "2023/24" -> "2022/23 ↔ 2024/25"
  const yr = parseInt(s.split("/")[0]);
  const fmt = y => `${y}/${String(y+1).slice(-2)}`;
  return `${fmt(yr-1)} ↔ ${fmt(yr+1)}`;
}

function mmGetTileColours(guess, target) {
  const result = Array(target.length).fill("grey");
  const tCount = {};
  [...target].forEach((c,i) => { if(guess[i]===c) result[i]="green"; else tCount[c]=(tCount[c]||0)+1; });
  [...guess].forEach((c,i) => { if(result[i]==="green") return; if(tCount[c]>0){result[i]="yellow";tCount[c]--;} });
  return result;
}

const MM_KEYBOARD_ROWS = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","⌫"],
];

function mmTileSize(len) {
  // Viewport-safe: tiles + gaps must fit within ~92vw (max ~420px)
  // Formula: tileSize = min(fixedMax, floor((92vw - gaps) / len))
  // We return a CSS calc() string so it adapts to any screen width
  const gap = len > 10 ? 3 : 4;
  const totalGaps = (len - 1) * gap;
  // Fixed caps per length band
  const maxSz = len <= 5 ? 52 : len <= 7 ? 46 : len <= 9 ? 40 : len <= 12 ? 34 : 28;
  const fnt   = len <= 5 ? "1.4rem" : len <= 7 ? "1.25rem" : len <= 9 ? "1.1rem" : len <= 12 ? "0.95rem" : "0.82rem";
  // CSS calc that shrinks tiles on narrow screens
  const sz = `min(${maxSz}px, calc((min(92vw, 440px) - ${totalGaps}px - 36px) / ${len}))`;
  return { sz, fnt, gap };
}

function MarketMayhem() {
  const [screen, setScreen]       = useState("mode");    // mode | play | over
  const [mode, setMode]           = useState(null);       // "easy" | "hard"
  const [transfer, setTransfer]   = useState(null);
  const [guesses, setGuesses]     = useState([]);         // [{word, colours}]
  const [current, setCurrent]     = useState("");
  const [keyColours, setKeyColours] = useState({});
  const [streak, setStreak]       = useState(0);
  const [best, setBest]           = useState(0);
  const [seen, setSeen]           = useState([]);
  const [shaking, setShaking]     = useState(false);
  const [flipRow, setFlipRow]     = useState(-1);
  const [toast, setToast]         = useState(null);
  const [won, setWon]             = useState(false);

  const MAX_GUESSES = 3;

  function getTarget(t, m) {
    return m === "easy" ? t.surname : t.fullname.replace(/ /g,"");
  }

  const target = transfer ? getTarget(transfer, mode) : "";
  const {sz, fnt, gap} = mmTileSize(target.length);

  function pickTransfer(m, seenList) {
    const pool = MM_VALID.filter(t => !seenList.includes(t.surname+t.season));
    return pool.length ? pool[Math.floor(Math.random()*pool.length)] : MM_VALID[Math.floor(Math.random()*MM_VALID.length)];
  }

  function startGame(m) {
    setMode(m);
    const t = pickTransfer(m, []);
    setTransfer(t);
    setGuesses([]);
    setCurrent("");
    setKeyColours({});
    setSeen([t.surname+t.season]);
    setStreak(0);
    setFlipRow(-1);
    setWon(false);
    setScreen("play");
  }

  function nextRound() {
    const t = pickTransfer(mode, seen);
    setTransfer(t);
    setGuesses([]);
    setCurrent("");
    setKeyColours({});
    setSeen(s => [...s, t.surname+t.season]);
    setFlipRow(-1);
    setWon(false);
  }

  function showToast(msg) { setToast(msg); setTimeout(()=>setToast(null), 2200); }

  const handleKey = useCallback((key) => {
    if(screen !== "play" || flipRow >= 0 || won) return;
    if(key==="⌫"||key==="BACKSPACE") { setCurrent(c=>c.slice(0,-1)); return; }
    if(key==="ENTER") { submitGuess(); return; }
    if(/^[A-Z]$/.test(key) && current.length < target.length) setCurrent(c=>c+key);
  }, [screen, current, target, flipRow, won]);

  useEffect(() => {
    const fn = e => { const k=e.key.toUpperCase(); if(k==="BACKSPACE"||k==="ENTER"||/^[A-Z]$/.test(k)) handleKey(k); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [handleKey]);

  function updateKeys(word, colours) {
    setKeyColours(prev => {
      const next={...prev};
      [...word].forEach((l,i)=>{const c=colours[i];if(!next[l]||c==="green"||(c==="yellow"&&next[l]==="grey"))next[l]=c;});
      return next;
    });
  }

  function submitGuess() {
    if(current.length !== target.length) {
      showToast(`${target.length} letters needed`);
      setShaking(true); setTimeout(()=>setShaking(false), 420);
      return;
    }
    const word = current.toUpperCase();
    const colours = mmGetTileColours(word, target);
    const rowIdx = guesses.length;
    setFlipRow(rowIdx);

    setTimeout(() => {
      const newGuesses = [...guesses, {word, colours}];
      setGuesses(newGuesses);
      setCurrent("");
      setFlipRow(-1);
      updateKeys(word, colours);

      if(word === target) {
        const ns = streak+1;
        setStreak(ns); setBest(b=>Math.max(b,ns));
        setWon(true);
        showToast(ns===1?"Correct! 🎉":ns<5?`Correct! Streak: ${ns} 🔥`:`Unstoppable! ${ns} 🔥🔥`);
      } else if(newGuesses.length >= MAX_GUESSES) {
        setBest(b=>Math.max(b,streak));
        setScreen("over");
      }
    }, target.length*70+180);
  }

  const MM_CSS = `
    @keyframes mmIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes mmFlip{0%{transform:rotateX(0)}49%{transform:rotateX(-90deg)}50%{transform:rotateX(-90deg)}100%{transform:rotateX(0)}}
    @keyframes mmPop{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}
    @keyframes mmShake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
    @keyframes mmStreakPop{0%{transform:scale(1)}35%{transform:scale(1.35)}100%{transform:scale(1)}}
    .mm-tile{display:flex;align-items:center;justify-content:center;font-family:'Barlow Condensed',sans-serif;font-weight:900;border-radius:4px;border:2px solid;user-select:none;}
    .mm-tile.flip{animation:mmFlip 0.38s ease forwards;}
    .mm-tile.pop{animation:mmPop 0.12s ease;}
    .mm-tile.shake{animation:mmShake 0.4s ease;}
    .mm-key{height:46px;min-width:clamp(26px,8vw,34px);padding:0 2px;display:flex;align-items:center;justify-content:center;background:#1a2535;border:1px solid #2a3a4a;border-radius:5px;cursor:pointer;font-family:'Barlow Condensed',sans-serif;font-size:clamp(0.75rem,2.5vw,0.9rem);font-weight:700;color:#f0f0e8;transition:all 0.1s;user-select:none;-webkit-tap-highlight-color:transparent;}
    .mm-key.wide{min-width:clamp(40px,12vw,52px);font-size:clamp(0.6rem,2vw,0.72rem);}
    .mm-key:active{transform:scale(0.9);}
    .mm-key.green{background:#4ddb82!important;border-color:#4ddb82!important;color:#000!important;}
    .mm-key.yellow{background:#f5c842!important;border-color:#f5c842!important;color:#000!important;}
    .mm-key.grey{background:#2e353f!important;border-color:#2e353f!important;color:#888!important;}
    .mm-clue{background:#0b1e30;border:1.5px solid rgba(245,200,66,0.2);border-radius:12px;padding:1.2rem 1.5rem;display:flex;flex-direction:column;gap:0.6rem;}
    .mm-mode-btn{background:#0f1a26;border:1.5px solid #1e2e3e;border-radius:10px;padding:1.2rem 1.4rem;cursor:pointer;transition:all 0.2s;text-align:left;}
    .mm-mode-btn:hover,.mm-mode-btn.sel{border-color:#f5c842;background:rgba(245,200,66,0.07);}
    .mm-toast{position:fixed;top:72px;left:50%;transform:translateX(-50%);background:#f0f0e8;color:#0d1117;padding:0.6rem 1.3rem;border-radius:8px;font-weight:700;font-size:0.88rem;z-index:200;animation:mmIn 0.22s ease;pointer-events:none;white-space:nowrap;box-shadow:0 4px 16px rgba(0,0,0,0.4);}
  `;

  const topBar = (onBack) => (
    <div style={{width:"100%",background:"rgba(10,20,34,0.97)",backdropFilter:"blur(8px)",borderBottom:"1px solid #1a2535",padding:"0 1.2rem",height:52,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:30}}>
      <button onClick={onBack} style={{background:"none",border:"none",color:"rgba(240,240,232,0.38)",cursor:"pointer",fontSize:"0.78rem",fontFamily:"'Barlow',sans-serif",fontWeight:600}}>← Back</button>
      <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.35rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1}}>💸 <span style={{color:"#f5c842"}}>Market</span> Mayhem</span>
      <div style={{display:"flex",alignItems:"center",gap:"0.55rem"}}>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.4rem",fontWeight:900,fontStyle:"italic",color:"#f5c842",lineHeight:1}}>{streak}</div>
          <div style={{fontSize:"0.54rem",color:"rgba(240,240,232,0.28)",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>streak</div>
        </div>
        <div style={{width:1,height:24,background:"#1a2535"}}/>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.4rem",fontWeight:900,fontStyle:"italic",color:"rgba(240,240,232,0.35)",lineHeight:1}}>{best}</div>
          <div style={{fontSize:"0.54rem",color:"rgba(240,240,232,0.22)",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>best</div>
        </div>
      </div>
    </div>
  );

  // Grid
  function renderGrid() {
    const rows = [];
    for(let r=0; r<MAX_GUESSES; r++) {
      const submitted = r < guesses.length;
      const active    = r === guesses.length && !won;
      const flipping  = r === flipRow;
      const cells = [];
      for(let c=0; c<target.length; c++) {
        let letter="", bg="transparent", border="#2a3545", color="#f0f0e8", cls="mm-tile";
        if(submitted) {
          const g=guesses[r]; letter=g.word[c];
          const col=g.colours[c];
          bg=col==="green"?"#4ddb82":col==="yellow"?"#f5c842":"#2e353f";
          border=bg; color=col==="grey"?"#aaa":"#000";
        } else if(flipping) {
          letter=current[c]||""; border="#5a7a9a"; cls="mm-tile flip";
        } else if(active) {
          letter=current[c]||"";
          if(letter){border="#5a7a9a"; if(!shaking) cls="mm-tile pop";}
          if(shaking&&c===0) cls="mm-tile shake";
        }
        cells.push(
          <div key={c} className={cls} style={{width:sz,height:sz,fontSize:fnt,background:bg,borderColor:border,color,animationDelay:flipping?`${c*70}ms`:"0ms"}}>{letter}</div>
        );
      }
      rows.push(
        <div key={r} style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center",width:"100%"}}>
          <div style={{display:"flex",gap,flexShrink:0}}>{cells}</div>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.68rem",fontWeight:700,color:active?"rgba(240,240,232,0.45)":"rgba(240,240,232,0.2)",minWidth:26,flexShrink:0,textAlign:"left",userSelect:"none"}}>
            {active?`${current.length}/${target.length}`:`${target.length}`}
          </div>
        </div>
      );
    }
    return rows;
  }

  function renderKeyboard() {
    return MM_KEYBOARD_ROWS.map((row,ri)=>(
      <div key={ri} style={{display:"flex",gap:4,justifyContent:"center"}}>
        {row.map(k=>(
          <div key={k} className={`mm-key${(k==="ENTER"||k==="⌫")?" wide":""} ${keyColours[k]||""}`} onPointerDown={()=>handleKey(k)}>{k}</div>
        ))}
      </div>
    ));
  }

  // ── MODE SELECTION ──────────────────────────────────────
  if(screen==="mode") return (
    <div style={{minHeight:"100vh",background:"#0a1420",color:"#f0f0e8",fontFamily:"'Barlow',sans-serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
      <style>{MM_CSS}</style>
      {topBar(()=>{})}
      <div style={{maxWidth:420,width:"100%",padding:"2rem 1rem",animation:"mmIn 0.4s ease"}}>
        <div style={{textAlign:"center",marginBottom:"2rem"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2rem,7vw,3.2rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1,marginBottom:"0.5rem"}}>
            💸 <span style={{color:"#f5c842"}}>Market</span> Mayhem
          </div>
          <p style={{color:"rgba(240,240,232,0.42)",fontSize:"0.88rem",lineHeight:1.65}}>Guess the Premier League transfer from the club, fee and season clues. 3 attempts. Wordle-style feedback.</p>
        </div>

        <div style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(240,240,232,0.28)",marginBottom:"0.7rem"}}>Choose difficulty</div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.7rem",marginBottom:"1.8rem"}}>
          {[
            {id:"easy",e:"😎",col:"#4ddb82",label:"Easy",desc:"Guess the player's surname only · 3 attempts"},
            {id:"hard",e:"💀",col:"#ff5a5a",label:"Hard",desc:"Guess the full name (no spaces) · 3 attempts"},
          ].map(d=>(
            <div key={d.id} className={`mm-mode-btn${mode===d.id?" sel":""}`} onClick={()=>setMode(d.id)}>
              <div style={{display:"flex",alignItems:"center",gap:"0.7rem",marginBottom:"0.3rem"}}>
                <span style={{fontSize:"1.2rem"}}>{d.e}</span>
                <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.25rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:d.col}}>{d.label}</span>
                {mode===d.id&&<span style={{marginLeft:"auto",fontSize:"0.65rem",color:d.col,fontWeight:700,letterSpacing:"0.1em"}}>✓ SELECTED</span>}
              </div>
              <div style={{fontSize:"0.78rem",color:"rgba(240,240,232,0.42)",paddingLeft:"2rem"}}>{d.desc}</div>
            </div>
          ))}
        </div>

        <div style={{background:"#0b1a28",border:"1px solid #1e2e3e",borderRadius:10,padding:"1rem 1.2rem",marginBottom:"1.8rem"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.85rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",color:"#f5c842",letterSpacing:"0.08em",marginBottom:"0.65rem"}}>How to play</div>
          <div style={{display:"flex",flexDirection:"column",gap:"0.35rem",fontSize:"0.8rem",color:"rgba(240,240,232,0.5)",lineHeight:1.5}}>
            <div>💸 You're shown the clubs, fee and season window of a real PL transfer</div>
            <div>🟩 <strong style={{color:"#4ddb82"}}>Green</strong> — right letter, right position</div>
            <div>🟨 <strong style={{color:"#f5c842"}}>Yellow</strong> — right letter, wrong position</div>
            <div>⬛ Grey — letter not in the answer</div>
            <div>🔗 3 attempts per transfer · build your streak</div>
          </div>
        </div>

        <button disabled={!mode} style={{width:"100%",padding:"0.95rem",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:"0.05em",background:mode?"#f5c842":"#1e2a3a",color:mode?"#0a1420":"rgba(240,240,232,0.2)",border:"none",borderRadius:8,cursor:mode?"pointer":"not-allowed",transition:"all 0.2s"}}
          onClick={()=>mode&&startGame(mode)}>
          Start playing →
        </button>
      </div>
    </div>
  );

  // ── GAME OVER ───────────────────────────────────────────
  if(screen==="over") return (
    <div style={{minHeight:"100vh",background:"#0a1420",color:"#f0f0e8",fontFamily:"'Barlow',sans-serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
      <style>{MM_CSS}</style>
      {topBar(()=>setScreen("mode"))}
      <div style={{maxWidth:400,width:"100%",padding:"2.5rem 1rem",textAlign:"center",animation:"mmIn 0.4s ease"}}>
        <div style={{fontSize:"2.8rem",marginBottom:"0.8rem"}}>💔</div>
        <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2rem,7vw,3rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-1,marginBottom:"0.5rem"}}>Streak <span style={{color:"#ff5a5a"}}>over</span></div>
        <div style={{fontSize:"0.88rem",color:"rgba(240,240,232,0.4)",marginBottom:"0.3rem"}}>
          The answer was <strong style={{color:"#f5c842"}}>{mode==="easy"?transfer?.surname:transfer?.fullname}</strong>
        </div>
        <div style={{fontSize:"0.78rem",color:"rgba(240,240,232,0.28)",marginBottom:"2.2rem"}}>
          {transfer?.from} → {transfer?.to} · {transfer?.fee} · {transfer?.season}
        </div>
        <div style={{display:"flex",gap:"2rem",justifyContent:"center",marginBottom:"2.5rem"}}>
          <div><div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"3.5rem",fontWeight:900,fontStyle:"italic",color:"#ff5a5a",lineHeight:1}}>{streak}</div><div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginTop:4}}>Final streak</div></div>
          <div style={{width:1,background:"#1e2e3e"}}/>
          <div><div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"3.5rem",fontWeight:900,fontStyle:"italic",color:"#f5c842",lineHeight:1}}>{best}</div><div style={{fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginTop:4}}>Best ever</div></div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.65rem"}}>
          <button style={{background:"#f5c842",color:"#0a1420",border:"none",borderRadius:8,padding:"0.9rem",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:"0.05em",cursor:"pointer",width:"100%"}} onClick={()=>startGame(mode)}>🔄 Try again</button>
          <button style={{background:"transparent",color:"rgba(240,240,232,0.42)",border:"1px solid rgba(240,240,232,0.15)",borderRadius:8,padding:"0.8rem",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"0.9rem",fontWeight:700,fontStyle:"italic",textTransform:"uppercase",cursor:"pointer",width:"100%"}} onClick={()=>setScreen("mode")}>Change difficulty</button>
        </div>
      </div>
    </div>
  );

  // ── PLAY SCREEN ─────────────────────────────────────────
  const modeCol = mode==="easy"?"#4ddb82":"#ff5a5a";
  const attLeft = MAX_GUESSES - guesses.length;

  return (
    <div style={{minHeight:"100vh",background:"#0a1420",color:"#f0f0e8",fontFamily:"'Barlow',sans-serif",display:"flex",flexDirection:"column",alignItems:"center"}}>
      <style>{MM_CSS}</style>
      {toast && <div className="mm-toast">{toast}</div>}
      {topBar(()=>setScreen("mode"))}

      <div style={{maxWidth:460,width:"100%",padding:"1rem 1rem 3rem",display:"flex",flexDirection:"column",gap:"1rem"}}>

        {/* Difficulty + attempts */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span style={{fontSize:"0.68rem",background:`${modeCol}18`,border:`1px solid ${modeCol}35`,color:modeCol,padding:"0.2rem 0.6rem",borderRadius:4,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>{mode==="easy"?"😎 Easy":"💀 Hard"}</span>
          <div style={{display:"flex",alignItems:"center",gap:"0.5rem"}}>
            <span style={{fontSize:"0.75rem",color:"rgba(240,240,232,0.35)",fontWeight:600}}>{attLeft} attempt{attLeft!==1?"s":""} left</span>
            <div style={{display:"flex",gap:3}}>
              {[...Array(MAX_GUESSES)].map((_,i)=>(
                <div key={i} style={{width:7,height:7,borderRadius:"50%",background:i<attLeft?modeCol:"#1e2e3e",transition:"background 0.3s"}}/>
              ))}
            </div>
          </div>
        </div>

        {/* Clue panel */}
        <div className="mm-clue">
          <div style={{display:"flex",alignItems:"center",gap:"0.75rem",flexWrap:"wrap"}}>
            <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",color:"#f0f0e8"}}>{transfer?.from}</span>
            <span style={{color:"#f5c842",fontSize:"1.1rem",fontWeight:900}}>→</span>
            <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",color:"#f0f0e8"}}>{transfer?.to}</span>
          </div>
          <div style={{display:"flex",gap:"1.5rem",flexWrap:"wrap"}}>
            <div>
              <div style={{fontSize:"0.6rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.28)",marginBottom:"0.2rem"}}>Fee</div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.4rem",fontWeight:900,fontStyle:"italic",color:"#4ddb82"}}>{transfer?.fee}</div>
            </div>
            <div>
              <div style={{fontSize:"0.6rem",fontWeight:700,letterSpacing:"0.14em",textTransform:"uppercase",color:"rgba(240,240,232,0.28)",marginBottom:"0.2rem"}}>Season window</div>
              <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.4rem",fontWeight:900,fontStyle:"italic",color:"#5bb8ff"}}>{transfer ? mmSeason(transfer.season) : ""}</div>
            </div>
          </div>
          {mode==="hard"&&(
            <div style={{fontSize:"0.72rem",color:"rgba(240,240,232,0.3)",fontStyle:"italic"}}>💀 Hard — guess the full name, no spaces</div>
          )}
          {mode==="easy"&&(
            <div style={{fontSize:"0.72rem",color:"rgba(240,240,232,0.3)",fontStyle:"italic"}}>😎 Easy — guess the surname only</div>
          )}
        </div>

        {/* Grid */}
        <div style={{display:"flex",flexDirection:"column",gap:5,alignItems:"center",padding:"0.4rem 0"}}>
          {renderGrid()}
        </div>

        {/* Correct — next button */}
        {won && (
          <button style={{background:"#4ddb82",color:"#000",border:"none",borderRadius:8,padding:"0.85rem",fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.05rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:"0.05em",cursor:"pointer",width:"100%",animation:"mmIn 0.3s ease"}} onClick={nextRound}>
            ⚽ Next transfer →
          </button>
        )}

        {/* Keyboard */}
        {!won && (
          <div style={{display:"flex",flexDirection:"column",gap:5,marginTop:"0.2rem"}}>
            {renderKeyboard()}
          </div>
        )}

      </div>
    </div>
  );
}

const GAMES=[
  {id:"home",     label:"Home",            icon:null,  live:false,available:true},
  {id:"squad",    label:"Squad Builder",   icon:"🏗️",  live:false,available:true},
  {id:"plinguo",  label:"Plinguo",         icon:"🔤",  live:false,available:true},
  {id:"caps",     label:"Caps",            icon:"📊",  live:false,available:true},
  {id:"mayhem",   label:"Market Mayhem",   icon:"💸",  live:false,available:true},
  {id:"soon",     label:"Coming Soon",     icon:"🔜",  live:false,available:false},
];

function Home({onPlay}){
  return(
    <div style={{animation:"fadeup 0.45s ease"}}>
      <div style={{textAlign:"center",padding:"3rem 1rem 2.5rem",position:"relative"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 80% 60% at 50% 0%,rgba(26,107,47,0.18) 0%,transparent 70%)",pointerEvents:"none"}}/>
        <div style={{display:"inline-block",background:"rgba(245,200,66,0.1)",border:"1px solid rgba(245,200,66,0.3)",color:"#f5c842",fontSize:"0.7rem",fontWeight:700,letterSpacing:"0.16em",textTransform:"uppercase",padding:"0.3rem 0.9rem",borderRadius:3,marginBottom:"1.2rem"}}>⚽ Premier League Mini Games</div>
        <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2.8rem,9vw,5.5rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",lineHeight:0.9,letterSpacing:-2,marginBottom:"1.5rem"}}>
          <span style={{display:"block"}}>Half</span>
          <span style={{color:"#f5c842",display:"block"}}>Space</span>
        </div>

        {/* Intro text */}
        <div style={{maxWidth:560,margin:"0 auto 2.2rem",textAlign:"left",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(245,200,66,0.1)",borderLeft:"3px solid rgba(245,200,66,0.5)",borderRadius:"0 8px 8px 0",padding:"1.4rem 1.6rem",display:"flex",flexDirection:"column",gap:"0.9rem"}}>
          <p style={{color:"rgba(240,240,232,0.7)",fontSize:"0.92rem",lineHeight:1.75}}>
            Welcome to Half Space — a mini game website inspired by a passion for football and the creativity that lives between the lines.
          </p>
          <p style={{color:"rgba(240,240,232,0.55)",fontSize:"0.88rem",lineHeight:1.75}}>
            Taking its name from the modern football concept of the half space, this is a tribute to the players who thrive in those pockets of possibility — where intelligence, vision, and brilliance turn tight moments into magic.
          </p>
          <p style={{color:"rgba(240,240,232,0.55)",fontSize:"0.88rem",lineHeight:1.75}}>
            Here you'll find fun games to play, compete in, and share with your friends or foes.
          </p>
          <p style={{color:"rgba(240,240,232,0.7)",fontSize:"0.92rem",fontWeight:600,fontStyle:"italic"}}>
            Enjoy the games.
          </p>
        </div>

        <button className="btn-gold" style={{fontSize:"1rem",padding:"0.9rem 2.2rem"}} onClick={()=>onPlay("squad")}>Play now →</button>
      </div>
      <div style={{display:"flex",justifyContent:"center",background:"rgba(245,200,66,0.05)",border:"1px solid rgba(245,200,66,0.1)",borderRadius:10,padding:"1rem 2rem",gap:"2.5rem",flexWrap:"wrap",marginBottom:"3rem"}}>
        {[["4","Mini Games"],["316+","PL Players"],["5","Formations"],["Easy + Hard","Difficulty"]].map(([v,l])=>(
          <div key={l} style={{textAlign:"center"}}>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.8rem",fontWeight:900,fontStyle:"italic",color:"#f5c842",lineHeight:1}}>{v}</div>
            <div style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",color:"rgba(240,240,232,0.35)",marginTop:2}}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{fontSize:"0.68rem",fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(240,240,232,0.3)",marginBottom:"0.9rem"}}>Choose your game</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1rem"}}>
        {GAMES.filter(g=>g.id!=="home").map(game=>(
          <div key={game.id} className={`game-card-hub ${!game.available?"coming-soon":""}`} onClick={()=>game.available&&onPlay(game.id)}>
            {!game.available&&<div style={{position:"absolute",top:"1rem",right:"1rem",background:"rgba(240,240,232,0.06)",border:"1px solid rgba(240,240,232,0.12)",borderRadius:4,padding:"0.18rem 0.55rem",fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"rgba(240,240,232,0.35)"}}>Coming soon</div>}
            {game.live&&game.available&&<div style={{position:"absolute",top:"1rem",right:"1rem",display:"flex",alignItems:"center",gap:"0.35rem",background:"rgba(230,48,48,0.12)",border:"1px solid rgba(230,48,48,0.25)",borderRadius:4,padding:"0.18rem 0.55rem",fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#ff6b6b"}}><span style={{width:5,height:5,borderRadius:"50%",background:"#ff4444",animation:"liveblink 1.4s ease infinite",display:"inline-block"}}/>Live</div>}
            <div style={{fontSize:"2.2rem",marginBottom:"0.3rem",filter:!game.available?"grayscale(0.5) opacity(0.5)":"none"}}>{game.icon}</div>
            <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.4rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-0.5,color:game.available?"#f0f0e8":"rgba(240,240,232,0.4)"}}>{game.label}</div>
            <div style={{fontSize:"0.8rem",color:"rgba(240,240,232,0.42)",lineHeight:1.55,marginTop:"0.2rem"}}>
              {game.id==="squad"&&"Draft your Premier League XI from 316+ legends. Simulate a full 38-game season."}
              {game.id==="plinguo"&&"Wordle meets football. Guess the PL player's surname and build the longest streak you can."}
              {game.id==="caps"&&"Higher or lower on Premier League appearances. How well do you know the numbers?"}
              {game.id==="mayhem"&&"Wordle meets the transfer market. Guess the player from the club, fee and season clues."}
              {game.id==="soon"&&"More games are on the way. Watch this space."}
            </div>
            {game.available&&<div style={{display:"flex",alignItems:"center",gap:"0.4rem",marginTop:"0.6rem",color:"#f5c842",fontSize:"0.78rem",fontWeight:700}}>Play now <span>→</span></div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CHANGE THIS to your chosen password ──────────────────
const SITE_PASSWORD = "WorldCup";

export default function KickoffHub(){
  const[activeTab,setActiveTab]=useState("home");
  const[unlocked,setUnlocked]=useState(false);
  const[pwInput,setPwInput]=useState("");
  const[pwError,setPwError]=useState(false);
  const[shake,setShake]=useState(false);

  function submitPassword(){
    if(pwInput.trim()===SITE_PASSWORD){
      setUnlocked(true);
    } else {
      setPwError(true);
      setShake(true);
      setPwInput("");
      setTimeout(()=>{setPwError(false);setShake(false);},1400);
    }
  }

  function switchTab(id){
    const game=GAMES.find(g=>g.id===id);
    if(game&&!game.available&&id!=="home")return;
    setActiveTab(id);
    window.scrollTo({top:0,behavior:"smooth"});
  }

  // ── PASSWORD GATE ──────────────────────────────────────
  if(!unlocked) return(
    <div style={{minHeight:"100vh",background:"#0a1628",fontFamily:"'Barlow',sans-serif",color:"#f0f0e8",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"2rem"}}>
      <style>{GLOBAL_CSS}</style>
      <style>{`
        @keyframes gateShake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
        @keyframes gateIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .gate-input{width:100%;background:#0f2235;border:1.5px solid #1e3a52;border-radius:8px;padding:0.85rem 1.1rem;font-family:'Barlow',sans-serif;font-size:1rem;color:#f0f0e8;outline:none;transition:border-color 0.2s;letter-spacing:0.08em;}
        .gate-input:focus{border-color:rgba(245,200,66,0.6);}
        .gate-input.error{border-color:#ff5a5a!important;animation:gateShake 0.45s ease;}
        .gate-submit{width:100%;background:#f5c842;color:#0a1628;border:none;border-radius:8px;padding:0.9rem;font-family:'Barlow Condensed',sans-serif;font-size:1.1rem;font-weight:900;font-style:italic;text-transform:uppercase;letter-spacing:0.05em;cursor:pointer;transition:all 0.2s;margin-top:0.6rem;}
        .gate-submit:hover{background:#f9d84a;transform:translateY(-2px);box-shadow:0 8px 22px rgba(245,200,66,0.25);}
      `}</style>
      <div style={{position:"fixed",inset:0,backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 80px,rgba(255,255,255,0.011) 80px,rgba(255,255,255,0.011) 160px)",pointerEvents:"none"}}/>
      <div style={{width:"100%",maxWidth:380,animation:"gateIn 0.5s ease"}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"clamp(2.8rem,9vw,4.5rem)",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",lineHeight:0.9,letterSpacing:-2,marginBottom:"0.7rem"}}>
            Half<span style={{color:"#f5c842"}}> Space</span>
          </div>
          <span style={{fontSize:"0.65rem",background:"rgba(245,200,66,0.12)",border:"1px solid rgba(245,200,66,0.28)",color:"#f5c842",padding:"0.2rem 0.6rem",borderRadius:3,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League Mini Games</span>
        </div>

        {/* Gate card */}
        <div style={{background:"#0f2235",border:"1px solid #1e3a52",borderRadius:12,padding:"2rem"}}>
          <div style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.15rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:-0.5,marginBottom:"0.4rem"}}>
            🔒 Private access
          </div>
          <p style={{fontSize:"0.82rem",color:"rgba(240,240,232,0.42)",lineHeight:1.6,marginBottom:"1.5rem"}}>
            This site is invite-only. Enter the password to continue.
          </p>
          <input
            className={`gate-input${pwError?" error":""}`}
            type="password"
            placeholder="Enter password"
            value={pwInput}
            onChange={e=>setPwInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&submitPassword()}
            autoFocus
          />
          {pwError&&(
            <div style={{fontSize:"0.78rem",color:"#ff5a5a",marginTop:"0.5rem",fontWeight:600}}>
              Incorrect password — try again
            </div>
          )}
          <button className="gate-submit" onClick={submitPassword}>
            Enter →
          </button>
        </div>
      </div>
    </div>
  );

  // ── MAIN SITE ──────────────────────────────────────────
  return(
    <div style={{minHeight:"100vh",background:"#0a1628",fontFamily:"'Barlow',sans-serif",color:"#f0f0e8"}}>
      <style>{GLOBAL_CSS}</style>
      <div style={{position:"fixed",inset:0,backgroundImage:"repeating-linear-gradient(90deg,transparent,transparent 80px,rgba(255,255,255,0.011) 80px,rgba(255,255,255,0.011) 160px)",pointerEvents:"none"}}/>
      <nav style={{background:"rgba(10,22,40,0.94)",backdropFilter:"blur(12px)",borderBottom:"1px solid rgba(245,200,66,0.13)",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:1000,margin:"0 auto",padding:"0 1.2rem",height:56,display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.5rem"}}>
          <button onClick={()=>switchTab("home")} style={{background:"none",border:"none",cursor:"pointer",padding:0,display:"flex",alignItems:"center",gap:"0.6rem",flexShrink:0}}>
            <span style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:"1.35rem",fontWeight:900,fontStyle:"italic",textTransform:"uppercase",letterSpacing:"-0.5px",color:"#f0f0e8"}}>Half<span style={{color:"#f5c842"}}> Space</span></span>
            <span style={{fontSize:"0.6rem",background:"rgba(245,200,66,0.12)",border:"1px solid rgba(245,200,66,0.28)",color:"#f5c842",padding:"0.15rem 0.5rem",borderRadius:3,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase"}}>🏴󠁧󠁢󠁥󠁮󠁧󠁿 PL</span>
          </button>
          <div style={{display:"flex",alignItems:"center",gap:"0.2rem",overflowX:"auto",scrollbarWidth:"none",flexShrink:1}}>
            {GAMES.map(game=>(
              <button key={game.id} className={`tab-btn ${activeTab===game.id?"active":""} ${!game.available&&game.id!=="home"?"coming":""}`} onClick={()=>switchTab(game.id)} style={{position:"relative"}}>
                {game.icon&&<span style={{marginRight:"0.3rem"}}>{game.icon}</span>}
                {game.id==="home"?"🏠 Home":game.label}
                {game.live&&game.available&&<span style={{position:"absolute",top:4,right:4,width:5,height:5,borderRadius:"50%",background:"#ff4444",animation:"liveblink 1.4s ease infinite"}}/>}
                {!game.available&&game.id!=="home"&&<span style={{marginLeft:"0.35rem",fontSize:"0.55rem",background:"rgba(240,240,232,0.08)",padding:"0.1rem 0.35rem",borderRadius:3,letterSpacing:"0.06em",textTransform:"uppercase",verticalAlign:"middle"}}>soon</span>}
              </button>
            ))}
          </div>
        </div>
      </nav>
      <div style={{maxWidth:900,margin:"0 auto",padding:"2rem 1rem 5rem"}}>
        {activeTab==="home"     && <Home onPlay={switchTab}/>}
        {activeTab==="squad"    && <SquadBuilder/>}
        {activeTab==="plinguo"  && <Plinguo/>}
        {activeTab==="caps"     && <Caps/>}
        {activeTab==="mayhem"   && <MarketMayhem/>}
        {activeTab==="guess"    && <ComingSoon/>}
        {activeTab==="soon"     && <ComingSoon/>}
      </div>
    </div>
  );
}
