/* Havn table: Skärgård and Pro from the live game, plus five seats and the Nordic map. */
//@ts-nocheck
import * as D from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen as g,
  Bot as _,
  Castle as ee,
  CircleDot as v,
  Copy as y,
  CreditCard as b,
  Handshake as x,
  House as te,
  Link2 as S,
  LogOut as C,
  Map as ne,
  MoveRight as re,
  Music as ie,
  Plus as ae,
  Route as oe,
  Sailboat as w,
  SkipForward as T,
  Trash2 as se,
  User as ce,
  Volume2 as le,
  VolumeX as E,
  X as ue,
} from "lucide-react";
import { Button as Rt } from "@/components/ui/button";
import { cn as It } from "@/lib/utils";
import { create as Wt } from "zustand";
import { makeRoomCode } from "@/game/match";
import { buildLargeClassic, buildNordic } from "@/game/boards";
import {
  aiNames as en,
  allAiNames as rn,
  friendNames as nn,
  LocaleSwitch as an,
  t as L,
  useLocaleStore as $t,
  useT as R,
  youNames as tn,
} from "@/game/i18n";

const I = { jsx, jsxs, Fragment };

var on = { wood: 1, wool: 1 },
  sn = [`wood`, `brick`, `wool`, `grain`, `ore`];
function z(e) {
  return e?.mode === `sea` || e?.mode === `nordic`;
}
function cn(e) {
  return e === `sea` || e === `lake`;
}
var ln = Math.sqrt(3),
  un = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 },
  ];
function dn(e, t) {
  return `${e},${t}`;
}
function fn(e, t) {
  return { x: 100 * ln * (e + t / 2), y: 150 * t };
}
function pn(e, t) {
  let n = fn(e, t);
  return [0, 1, 2, 3, 4, 5].map((e) => {
    let t = (Math.PI / 180) * (60 * e - 30);
    return { x: n.x + 100 * Math.cos(t), y: n.y + 100 * Math.sin(t) };
  });
}
function mn(e, t) {
  return `${Math.round(e)}:${Math.round(t)}`;
}
function hn(e, t) {
  return e < t ? `${e}|${t}` : `${t}|${e}`;
}
function gn(e) {
  let t = [],
    n = -e,
    r = e;
  for (let i = 0; i < 6; i++)
    for (let a = 0; a < e; a++) t.push({ q: n, r }), (n += un[i].q), (r += un[i].r);
  return t;
}
function _n(e, t) {
  let n = e.slice();
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1));
    [n[e], n[r]] = [n[r], n[e]];
  }
  return n;
}
var vn = [
    ...[, , , ,].fill(`wood`),
    ...[, , , ,].fill(`wool`),
    ...[, , , ,].fill(`grain`),
    ...[, , ,].fill(`brick`),
    ...[, , ,].fill(`ore`),
  ],
  yn = [2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12],
  bn = [
    `gold`,
    `gold`,
    `wood`,
    `wood`,
    `brick`,
    `brick`,
    `wool`,
    `wool`,
    `grain`,
    `grain`,
    `ore`,
    `ore`,
  ],
  xn = [2, 3, 4, 4, 5, 6, 8, 9, 10, 10, 11, 12],
  Sn = [!1, !0, !0, !0, !1, !1, !0, !1],
  Cn = [`generic`, `generic`, `generic`, `generic`, `wood`, `brick`, `wool`, `grain`, `ore`];
function wn(e) {
  return e === 6 || e === 8;
}
function Tn(e) {
  let t = Math.floor(e() * 8),
    n = gn(4),
    r = n.filter((e, n) => Sn[(n + t) % 8]),
    i = [...gn(1), ...gn(2)],
    a = _n(vn, e),
    o = _n(bn, e),
    s = [];
  s.push({ id: dn(0, 0), q: 0, r: 0, terrain: `lake`, number: null }),
    i.forEach((e, t) => s.push({ id: dn(e.q, e.r), q: e.q, r: e.r, terrain: a[t], number: null }));
  for (let e of gn(3)) s.push({ id: dn(e.q, e.r), q: e.q, r: e.r, terrain: `sea`, number: null });
  n.forEach((e) => {
    let t = r.indexOf(e);
    s.push({ id: dn(e.q, e.r), q: e.q, r: e.r, terrain: t >= 0 ? o[t] : `sea`, number: null });
  });
  let c = new Map(s.map((e) => [e.id, e])),
    l = (e) => e.filter((e) => !cn(e.terrain)),
    u = s.filter((e) => i.some((t) => dn(t.q, t.r) === e.id)),
    d = l(s.filter((e) => r.some((t) => dn(t.q, t.r) === e.id))),
    f = () =>
      s.some(
        (e) =>
          (e.terrain === `gold` && wn(e.number)) ||
          (wn(e.number) && un.some((t) => wn(c.get(dn(e.q + t.q, e.r + t.r))?.number ?? null))),
      );
  for (let t = 0; t < 200; t++) {
    let t = _n(yn, e),
      n = _n(xn, e);
    if ((u.forEach((e, n) => (e.number = t[n])), d.forEach((e, t) => (e.number = n[t])), !f()))
      break;
  }
  let p = 1;
  for (let e of s) e.island = cn(e.terrain) ? null : void 0;
  let m = (e, t) => {
    let n = [e];
    for (e.island = t; n.length; ) {
      let e = n.pop();
      for (let r of un) {
        let i = c.get(dn(e.q + r.q, e.r + r.r));
        i && i.island === void 0 && ((i.island = t), n.push(i));
      }
    }
  };
  m(c.get(dn(1, 0)), 0);
  for (let e of s) e.island === void 0 && m(e, p++);
  let h = new Map(),
    g = new Map();
  for (let e of s) {
    let t = pn(e.q, e.r).map((t) => {
      let n = mn(t.x, t.y),
        r = h.get(n);
      return (
        r
          ? r.hexIds.includes(e.id) || r.hexIds.push(e.id)
          : h.set(n, { id: n, x: t.x, y: t.y, hexIds: [e.id], port: null, building: null }),
        n
      );
    });
    for (let n = 0; n < 6; n++) {
      let r = t[n],
        i = t[(n + 1) % 6],
        a = hn(r, i),
        o = g.get(a);
      if (o) {
        o.hexIds.includes(e.id) || o.hexIds.push(e.id);
        continue;
      }
      let s = h.get(r),
        c = h.get(i),
        l = (s.x + c.x) / 2,
        u = (s.y + c.y) / 2,
        d = fn(e.q, e.r),
        f = Math.hypot(l - d.x, u - d.y) || 1;
      g.set(a, {
        id: a,
        a: r,
        b: i,
        hexIds: [e.id],
        midX: l,
        midY: u,
        ox: (l - d.x) / f,
        oy: (u - d.y) / f,
        road: null,
        ship: null,
        port: null,
      });
    }
  }
  for (let e of h.values()) {
    let t = e.hexIds.map((e) => c.get(e)).filter((e) => !cn(e.terrain));
    (e.land = t.length > 0), (e.island = t[0]?.island ?? null);
  }
  for (let e of g.values()) {
    let t = e.hexIds.map((e) => c.get(e));
    (e.land = t.some((e) => !cn(e.terrain))), (e.water = t.some((e) => cn(e.terrain)));
  }
  let _ = [...g.values()].filter((e) => {
    let t = e.hexIds.map((e) => c.get(e));
    return t.some((e) => e.island === 0) && t.some((e) => e.terrain === `sea`);
  });
  _.sort((e, t) => Math.atan2(e.midY, e.midX) - Math.atan2(t.midY, t.midX));
  let ee = _n(Cn, e),
    v = Math.floor(e() * 3);
  ee.forEach((e, t) => {
    let n = _[(v + t * 3) % _.length],
      r = { kind: e };
    n.port = r;
    let i = n.hexIds.map((e) => c.get(e)).find((e) => e.island === 0),
      a = fn(i.q, i.r),
      o = Math.hypot(n.midX - a.x, n.midY - a.y) || 1;
    (n.ox = (n.midX - a.x) / o), (n.oy = (n.midY - a.y) / o);
    for (let e of [n.a, n.b]) {
      let t = h.get(e);
      t.port ||= r;
    }
  });
  let y = s.filter(
      (e) =>
        e.terrain === `sea` && Math.max(Math.abs(e.q), Math.abs(e.r), Math.abs(e.q + e.r)) === 3,
    ),
    b = y[Math.floor(e() * y.length)];
  return {
    board: { hexes: s, vertices: [...h.values()], edges: [...g.values()] },
    robberHexId: null,
    pirateHexId: b.id,
  };
}
function En(e) {
  return new Map(e.board.vertices.map((e) => [e.id, e]));
}
function Dn(e, t, n) {
  return e.board.edges.filter((e) => e.id !== n && (e.a === t || e.b === t));
}
function On(e, t) {
  return t ? cn(e.board.hexes.find((e) => e.id === t)?.terrain) : !1;
}
function kn(e) {
  return e.land !== !1;
}
function An(e) {
  return e.water === !0;
}
function jn(e) {
  return e.land !== !1;
}
function Mn(e, t) {
  return !!e.pirateHexId && t.hexIds.includes(e.pirateHexId);
}
function Nn(e, t, n, r) {
  let i = e.board.edges.find((e) => e.id === n);
  if (!i || i.id === r || !An(i) || i.road || i.ship || Mn(e, i)) return !1;
  if (e.phase === `setup`) return e.lastSettlementId === i.a || e.lastSettlementId === i.b;
  let a = En(e);
  for (let n of [i.a, i.b]) {
    let o = a.get(n);
    if (
      o &&
      (o.building?.player === t ||
        (!o.building && Dn(e, n, i.id).some((e) => e.id !== r && e.ship?.player === t)))
    )
      return !0;
  }
  return !1;
}
function Pn(e, t) {
  if (!z(e)) return [];
  let n = e.players[t];
  return !n || (n.shipsLeft ?? 0) <= 0
    ? []
    : e.board.edges.filter((n) => Nn(e, t, n.id)).map((e) => e.id);
}
function Fn(e, t) {
  if (!z(e) || e.movedShipThisTurn) return [];
  let n = new Set(e.shipsBuiltThisTurn ?? []),
    r = En(e);
  return e.board.edges
    .filter((i) =>
      i.ship?.player !== t || n.has(i.id) || Mn(e, i)
        ? !1
        : [i.a, i.b].some(
            (n) =>
              r.get(n)?.building?.player !== t && !Dn(e, n, i.id).some((e) => e.ship?.player === t),
          ),
    )
    .filter((n) => In(e, t, n.id).length > 0)
    .map((e) => e.id);
}
function In(e, t, n) {
  let r = e.board.edges.find((e) => e.id === n);
  if (!r || r.ship?.player !== t) return [];
  let i = r.ship;
  r.ship = null;
  try {
    return e.board.edges.filter((r) => r.id !== n && Nn(e, t, r.id, n)).map((e) => e.id);
  } finally {
    r.ship = i;
  }
}
function Ln(e, t, n) {
  let r = new Set();
  for (let i of e.board.edges) {
    if (!i.ship || i.ship.player === n || !i.hexIds.includes(t)) continue;
    let a = e.players[i.ship.player];
    a && sn.some((e) => a.resources[e] > 0) && r.add(i.ship.player);
  }
  return [...r];
}
function Rn(e, t, n) {
  if (!z(e)) return null;
  let r = e.board.vertices.find((e) => e.id === n)?.island;
  return r == null || r === 0 || e.players[t]?.islands?.includes(r) ? null : r;
}
function zn(e) {
  return (e?.islands?.length ?? 0) * 2;
}
function Bn(e, t) {
  let n = e.board.edges.filter((e) => e.road?.player === t || e.ship?.player === t);
  if (n.length === 0) return 0;
  let r = En(e),
    i = {};
  for (let e of n) i[e.id] = [];
  for (let e = 0; e < n.length; e++)
    for (let a = e + 1; a < n.length; a++) {
      let o = n[e],
        s = n[a],
        c = o.a === s.a || o.a === s.b ? o.a : o.b === s.a || o.b === s.b ? o.b : null;
      if (!c) continue;
      let l = r.get(c)?.building?.player;
      (l == null || l === t) &&
        (!!o.road == !!s.road || l === t) &&
        (i[o.id].push(s.id), i[s.id].push(o.id));
    }
  let a = 1,
    o = (e, t, n) => {
      n > a && (a = n);
      for (let r of i[e]) t.has(r) || (t.add(r), o(r, t, n + 1), t.delete(r));
    };
  for (let e of n) o(e.id, new Set([e.id]), 1);
  return a;
}
function Vn(e, t) {
  let n = e.players.map(() => 0);
  for (let r of e.board.hexes)
    if (r.terrain === `gold` && r.number === t && r.id !== e.robberHexId)
      for (let t of e.board.vertices)
        t.building &&
          t.hexIds.includes(r.id) &&
          (n[t.building.player] += t.building.type === `city` ? 2 : 1);
  let r = [],
    i = e.players.length;
  for (let t = 0; t < i; t++) {
    let a = (e.currentPlayer + t) % i;
    n[a] > 0 && r.push({ player: a, n: n[a] });
  }
  return r;
}
function Hn(e) {
  return sn.reduce((t, n) => t + (e[n] ?? 0), 0);
}
function Un(e) {
  let t = e.goldQueue?.[0];
  return t ? Math.min(t.n, Hn(e.bank)) : 0;
}
function Wn(e, t, n, r) {
  let i = { wood: 0, brick: 0, wool: 0, grain: 0, ore: 0 },
    a = { ...e },
    o = { ...t };
  for (let e = 0; e < n; e++) {
    let e = null;
    for (let t of r) if (((e = sn.find((e) => (t[e] ?? 0) > a[e] && o[e] > 0) ?? null), e)) break;
    if (!e) {
      let t = sn.filter((e) => o[e] > 0);
      if (!t.length) break;
      e = t.sort((e, t) => a[e] - a[t])[0];
    }
    (i[e] += 1), (a[e] += 1), --o[e];
  }
  return i;
}
function Gn(e, t, n, r = 6) {
  if (!z(e) || (e.players[t]?.shipsLeft ?? 0) <= 0) return null;
  let i = En(e),
    a = new Map(),
    o = new Map(),
    s = [];
  for (let n of e.board.vertices) {
    let r = n.building?.player === t,
      i = !n.building && Dn(e, n.id).some((e) => e.ship?.player === t);
    (r || i) && (a.set(n.id, 0), s.push(n.id));
  }
  for (; s.length; ) {
    let t = s.shift(),
      n = a.get(t);
    if (n >= r) continue;
    let c = i.get(t);
    if (!(n > 0 && c?.building))
      for (let r of Dn(e, t)) {
        if (!An(r) || r.road || r.ship || Mn(e, r)) continue;
        let i = r.a === t ? r.b : r.a;
        a.has(i) || (a.set(i, n + 1), o.set(i, n === 0 ? r.id : o.get(t)), s.push(i));
      }
  }
  let c = e.players[t],
    l = null;
  for (let [t, r] of a) {
    if (r === 0) continue;
    let a = i.get(t);
    if (
      !a ||
      !jn(a) ||
      a.building ||
      a.island == null ||
      a.island === 0 ||
      Dn(e, t).some((e) => i.get(e.a === t ? e.b : e.a)?.building)
    )
      continue;
    let s = c?.islands?.includes(a.island) ? 0 : 7,
      u = n(t) + s - 2.2 * r;
    (!l || u > l.value) && (l = { edgeId: o.get(t), dist: r, target: t, value: u });
  }
  return l;
}
var Kn = { sea: `#2a5d73`, lake: `#3f8090`, gold: `#6b4a1e` };
function qn() {
  return (0, I.jsxs)(I.Fragment, {
    children: [
      (0, I.jsxs)(`pattern`, {
        id: `terrain-sea`,
        width: `48`,
        height: `24`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `48`, height: `24`, fill: Kn.sea }),
          (0, I.jsx)(`path`, {
            d: `M0 8 Q12 2 24 8 T48 8`,
            fill: `none`,
            stroke: `#3d7a90`,
            strokeWidth: `2`,
            opacity: `0.8`,
          }),
          (0, I.jsx)(`path`, {
            d: `M0 18 Q12 12 24 18 T48 18`,
            fill: `none`,
            stroke: `#214b5c`,
            strokeWidth: `2`,
          }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-lake`,
        width: `40`,
        height: `22`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `40`, height: `22`, fill: Kn.lake }),
          (0, I.jsx)(`path`, {
            d: `M2 8 Q10 4 18 8`,
            fill: `none`,
            stroke: `#7fb8c0`,
            strokeWidth: `1.6`,
            opacity: `0.8`,
          }),
          (0, I.jsx)(`path`, {
            d: `M20 17 Q28 13 36 17`,
            fill: `none`,
            stroke: `#7fb8c0`,
            strokeWidth: `1.6`,
            opacity: `0.6`,
          }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-gold`,
        width: `70`,
        height: `60`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `70`, height: `60`, fill: Kn.gold }),
          (0, I.jsx)(`path`, {
            d: `M-6 40 Q18 22 36 36 T76 26`,
            fill: `none`,
            stroke: `#3f8aa0`,
            strokeWidth: `8`,
          }),
          (0, I.jsx)(`path`, {
            d: `M-6 40 Q18 22 36 36 T76 26`,
            fill: `none`,
            stroke: `#9ed2dc`,
            strokeWidth: `2`,
            opacity: `0.7`,
          }),
          (0, I.jsx)(`polygon`, {
            points: `14,8 20,14 14,20 8,14`,
            fill: `#ffd95a`,
            stroke: `#fff3c4`,
            strokeWidth: `1`,
          }),
          (0, I.jsx)(`polygon`, {
            points: `52,6 56,10 52,14 48,10`,
            fill: `#ffd95a`,
            stroke: `#fff3c4`,
            strokeWidth: `1`,
          }),
          (0, I.jsx)(`polygon`, {
            points: `56,46 61,51 56,56 51,51`,
            fill: `#ffd95a`,
            stroke: `#fff3c4`,
            strokeWidth: `1`,
          }),
          (0, I.jsx)(`circle`, { cx: `30`, cy: `54`, r: `2`, fill: `#ffd95a` }),
        ],
      }),
    ],
  });
}
function Jn({ x1: e, y1: t, x2: n, y2: r, fill: i, stroke: a, selected: o }) {
  let s = (e + n) / 2,
    c = (t + r) / 2;
  return (0, I.jsxs)(`g`, {
    transform: `translate(${s} ${c + 4}) scale(1.1)`,
    pointerEvents: `none`,
    children: [
      o &&
        (0, I.jsx)(`circle`, {
          r: `34`,
          fill: `none`,
          stroke: `#f3efe6`,
          strokeWidth: `3`,
          strokeDasharray: `6 4`,
        }),
      (0, I.jsx)(`ellipse`, {
        cx: `0`,
        cy: `14`,
        rx: `26`,
        ry: `4.5`,
        fill: `#0b0907`,
        opacity: `0.35`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-26,2 L26,2 L17,14 L-17,14 Z`,
        fill: i,
        stroke: a,
        strokeWidth: `2.6`,
        strokeLinejoin: `round`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-1,0 L-1,-26 L18,-2 Z`,
        fill: `#f3efe6`,
        stroke: a,
        strokeWidth: `2`,
        strokeLinejoin: `round`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-5,0 L-5,-19 L-19,-2 Z`,
        fill: i,
        stroke: a,
        strokeWidth: `2`,
        strokeLinejoin: `round`,
      }),
    ],
  });
}
function Yn({ x: e, y: t, pulse: n }) {
  return (0, I.jsxs)(`g`, {
    transform: `translate(${e} ${t})`,
    pointerEvents: `none`,
    children: [
      n &&
        (0, I.jsx)(`circle`, {
          r: `44`,
          fill: `none`,
          stroke: `#f3efe6`,
          strokeWidth: `2.5`,
          strokeDasharray: `6 5`,
          children: (0, I.jsx)(`animate`, {
            attributeName: `opacity`,
            values: `0.4;1;0.4`,
            dur: `1.4s`,
            repeatCount: `indefinite`,
          }),
        }),
      (0, I.jsx)(`ellipse`, {
        cx: `0`,
        cy: `22`,
        rx: `30`,
        ry: `5`,
        fill: `#0b0907`,
        opacity: `0.4`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-30,8 L30,8 L20,22 L-20,22 Z`,
        fill: `#161210`,
        stroke: `#c8c2b6`,
        strokeWidth: `2`,
        strokeLinejoin: `round`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-2,6 L-2,-30 L22,4 Z`,
        fill: `#26201c`,
        stroke: `#c8c2b6`,
        strokeWidth: `1.8`,
        strokeLinejoin: `round`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-6,6 L-6,-22 L-24,4 Z`,
        fill: `#26201c`,
        stroke: `#c8c2b6`,
        strokeWidth: `1.8`,
        strokeLinejoin: `round`,
      }),
      (0, I.jsx)(`path`, { d: `M-2,-30 L-16,-36 L-2,-40 Z`, fill: `#b42318` }),
      (0, I.jsx)(`circle`, { cx: `8`, cy: `-8`, r: `4`, fill: `#efe6d2` }),
    ],
  });
}
var Xn = g,
  Zn = _,
  Qn = ee,
  $n = v,
  er = b,
  tr = x,
  nr = te,
  rr = C,
  ir = ne,
  ar = ae,
  or = oe,
  sr = T,
  cr = se,
  lr = ce,
  ur = le,
  dr = E,
  fr = ue,
  pr = It,
  B = Rt,
  V = [`wood`, `brick`, `wool`, `grain`, `ore`],
  mr = class extends Error {
    constructor(e) {
      super(e), (this.name = `GameError`);
    }
  },
  H = [
    { fill: `#b42318`, stroke: `#3a0d0a`, label: `Karmosin` },
    { fill: `#2b5f8a`, stroke: `#0c2233`, label: `Havsblå` },
    { fill: `#e8dcc4`, stroke: `#4a4030`, label: `Linne` },
    { fill: `#1f6b56`, stroke: `#08221b`, label: `Furugrön` },
    { fill: `#c47b2b`, stroke: `#3d250c`, label: `Bärnsten` },
  ],
  U = {
    road: { wood: 1, brick: 1 },
    settlement: { wood: 1, brick: 1, wool: 1, grain: 1 },
    city: { grain: 2, ore: 3 },
    dev: { wool: 1, grain: 1, ore: 1 },
    ship: on,
  },
  hr = { 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 8: 5, 9: 4, 10: 3, 11: 2, 12: 1 },
  gr = Math.sqrt(3),
  _r = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 },
  ];
function vr(e, t) {
  let n = -e - t;
  return (Math.abs(e) + Math.abs(t) + Math.abs(n)) / 2;
}
function yr(e, t) {
  return `${e},${t}`;
}
function br(e, t) {
  return { x: 100 * gr * (e + t / 2), y: 150 * t };
}
function xr(e, t) {
  let n = br(e, t);
  return [0, 1, 2, 3, 4, 5].map((e) => {
    let t = (Math.PI / 180) * (60 * e - 30);
    return { x: n.x + 100 * Math.cos(t), y: n.y + 100 * Math.sin(t) };
  });
}
function Sr(e, t) {
  return `${Math.round(e)}:${Math.round(t)}`;
}
function Cr(e = 2) {
  let t = [];
  for (let n = -e; n <= e; n++) for (let r = -e; r <= e; r++) vr(n, r) <= e && t.push({ q: n, r });
  return t;
}
function wr(e, t) {
  return xr(e, t)
    .map((e) => `${e.x.toFixed(2)},${e.y.toFixed(2)}`)
    .join(` `);
}
function Tr(e, t) {
  return _r.map((n) => ({ q: e + n.q, r: t + n.r }));
}
function Er(e) {
  let t = e >>> 0;
  return () => {
    (t |= 0), (t = (t + 1831565813) | 0);
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    return (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e), ((e ^ (e >>> 14)) >>> 0) / 4294967296;
  };
}
function Dr(e, t) {
  let n = e.slice();
  for (let e = n.length - 1; e > 0; e--) {
    let r = Math.floor(t() * (e + 1)),
      i = n[e];
    (n[e] = n[r]), (n[r] = i);
  }
  return n;
}
function Or(e, t, n) {
  return t + Math.floor(e() * (n - t + 1));
}
var kr = [
    `wood`,
    `wood`,
    `wood`,
    `wood`,
    `wool`,
    `wool`,
    `wool`,
    `wool`,
    `grain`,
    `grain`,
    `grain`,
    `grain`,
    `brick`,
    `brick`,
    `brick`,
    `ore`,
    `ore`,
    `ore`,
    `desert`,
  ],
  Ar = [2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12],
  jr = [
    { kind: `generic` },
    { kind: `generic` },
    { kind: `generic` },
    { kind: `generic` },
    { kind: `wood` },
    { kind: `brick` },
    { kind: `wool` },
    { kind: `grain` },
    { kind: `ore` },
  ];
function Mr(e, t) {
  return e < t ? `${e}|${t}` : `${t}|${e}`;
}
function Nr(e) {
  let t = Cr(2),
    n = Dr(kr, e),
    r = Dr(Ar, e),
    i = t.map((e, t) => ({ id: yr(e.q, e.r), q: e.q, r: e.r, terrain: n[t], number: null })),
    a = i.find((e) => e.terrain === `desert`),
    o = (e) => {
      let t = new Map(e.map((e) => [e.id, e]));
      for (let n of e)
        if (n.number === 6 || n.number === 8)
          for (let e of Tr(n.q, n.r)) {
            let n = t.get(yr(e.q, e.r));
            if (n && (n.number === 6 || n.number === 8)) return !0;
          }
      return !1;
    };
  for (let t = 0; t < 80; t++) {
    let n = Dr(Ar, e),
      a = 0,
      s = i.map((e) => ({ ...e, number: e.terrain === `desert` ? null : n[a++] }));
    if (!o(s)) {
      (i = s), (r = n);
      break;
    }
    if (t === 79) {
      let e = 0;
      i = i.map((t) => ({ ...t, number: t.terrain === `desert` ? null : r[e++] }));
    }
  }
  let s = new Map(),
    c = new Map();
  for (let e of i) {
    let t = xr(e.q, e.r).map((t) => {
      let n = Sr(t.x, t.y),
        r = s.get(n);
      return (
        r
          ? r.hexIds.includes(e.id) || r.hexIds.push(e.id)
          : s.set(n, { id: n, x: t.x, y: t.y, hexIds: [e.id], port: null, building: null }),
        n
      );
    });
    for (let n = 0; n < 6; n++) {
      let r = t[n],
        i = t[(n + 1) % 6],
        a = Mr(r, i),
        o = s.get(r),
        l = s.get(i),
        u = c.get(a);
      if (u) u.hexIds.includes(e.id) || u.hexIds.push(e.id);
      else {
        let t = (o.x + l.x) / 2,
          n = (o.y + l.y) / 2,
          s = br(e.q, e.r),
          u = t - s.x,
          d = n - s.y,
          f = Math.hypot(u, d) || 1;
        (u /= f),
          (d /= f),
          c.set(a, {
            id: a,
            a: r,
            b: i,
            hexIds: [e.id],
            midX: t,
            midY: n,
            ox: u,
            oy: d,
            road: null,
            port: null,
          });
      }
    }
  }
  let l = [...c.values()].filter((e) => e.hexIds.length === 1);
  l.sort((e, t) => Math.atan2(e.midY, e.midX) - Math.atan2(t.midY, t.midX));
  let u = Dr(jr, e),
    d = 0;
  for (let e = 0; e < l.length && d < u.length; e += 2) {
    let t = l[e],
      n = u[d++];
    t.port = n;
    let r = s.get(t.a),
      i = s.get(t.b);
    r && !r.port && (r.port = n), i && !i.port && (i.port = n);
  }
  return {
    board: { hexes: i, vertices: [...s.values()], edges: [...c.values()] },
    robberHexId: a.id,
  };
}
function Pr(e) {
  return V.includes(e);
}
function Fr() {
  return { wood: 0, brick: 0, wool: 0, grain: 0, ore: 0 };
}
function Ir(e = 4) {
  let t = e >= 5 ? 24 : 19;
  return { wood: t, brick: t, wool: t, grain: t, ore: t };
}
function W(e) {
  return V.reduce((t, n) => t + e[n], 0);
}
function G(e, t) {
  return V.every((n) => e[n] >= (t[n] ?? 0));
}
function Lr(e, t, n) {
  for (let r of V) {
    let i = n[r] ?? 0;
    (e[r] -= i), (t[r] += i);
  }
}
function Rr(e) {
  let t = Array.from({ length: e }, (e, t) => t);
  return [...t, ...t.slice().reverse()];
}
function zr(e) {
  if (e.phase === `discard`) return e.discardQueue[0] ?? e.currentPlayer;
  if (e.phase === `gold`) return e.goldQueue?.[0]?.player ?? e.currentPlayer;
  if (e.tradeOffer) {
    let t = wi(e);
    return t.find((t) => e.players[t]?.isAi) ?? t[0] ?? e.currentPlayer;
  }
  return e.currentPlayer;
}
function Br(e, t) {
  return e.board.vertices.find((e) => e.id === t);
}
function Vr(e, t) {
  return e.board.edges.find((e) => e.id === t);
}
function Hr(e, t) {
  return e.board.hexes.find((e) => e.id === t);
}
function Ur(e, t) {
  let n = [];
  for (let r of e.board.edges) r.a === t ? n.push(r.b) : r.b === t && n.push(r.a);
  return n;
}
function Wr(e, t) {
  return e.board.edges.filter((e) => e.a === t || e.b === t);
}
function Gr(e, t) {
  let n = Br(e, t);
  return !n || n.building || !jn(n) ? !1 : Ur(e, t).every((t) => !Br(e, t)?.building);
}
function Kr(e, t, n) {
  return Wr(e, n).some((e) => e.road?.player === t || e.ship?.player === t);
}
function qr(e, t, n) {
  let r = Vr(e, n);
  if (!r || !kn(r)) return !1;
  for (let n of [r.a, r.b]) {
    let i = Br(e, n);
    if (
      i?.building?.player === t ||
      (!(i?.building && i.building.player !== t) &&
        Wr(e, n).some((e) => e.id !== r.id && e.road?.player === t))
    )
      return !0;
  }
  return !1;
}
function Jr(e, t) {
  let n = e.phase === `setup`;
  return e.board.vertices
    .filter(
      (r) =>
        !(r.building || !Gr(e, r.id) || (!n && !Kr(e, t, r.id)) || (n && z(e) && r.island !== 0)),
    )
    .map((e) => e.id);
}
function Yr(e, t) {
  let n = e.players[t];
  if (!n || n.roadsLeft <= 0) return [];
  if (e.phase === `setup`) {
    let t = e.lastSettlementId;
    return t
      ? Wr(e, t)
          .filter((e) => !e.road && !e.ship && kn(e))
          .map((e) => e.id)
      : [];
  }
  return e.board.edges.filter((n) => !n.road && !n.ship && qr(e, t, n.id)).map((e) => e.id);
}
function Xr(e, t) {
  return e.board.vertices
    .filter((e) => e.building?.player === t && e.building.type === `settlement`)
    .map((e) => e.id);
}
function Zr(e, t, n) {
  let r = !1,
    i = !1;
  for (let a of e.board.vertices)
    a.building?.player !== t ||
      !a.port ||
      (a.port.kind === n && (i = !0), a.port.kind === `generic` && (r = !0));
  return i ? 2 : r ? 3 : 4;
}
function Qr(e, t) {
  let n = e.players[t];
  if (!n) return 0;
  let r = 0;
  for (let n of e.board.vertices)
    n.building?.player === t && (r += n.building.type === `city` ? 2 : 1);
  return n.hasLongestRoad && (r += 2), n.hasLargestArmy && (r += 2), r + zn(n);
}
function $r(e, t) {
  return Qr(e, t) + (e.players[t]?.vpCards ?? 0);
}
function ei(e, t) {
  return Bn(e, t);
}
function ti(e) {
  return e == null ? 0 : (hr[e] ?? 0);
}
function ni(e, t, n) {
  let r = Br(e, t);
  if (!r) return -1 / 0;
  let i = 0,
    a = new Set();
  for (let t of r.hexIds) {
    let r = Hr(e, t);
    r &&
      r.id !== e.robberHexId &&
      ((i += ti(r.number)),
      Pr(r.terrain) && (a.add(r.terrain), n && !n.includes(r.terrain) && (i += 1.4)));
  }
  return (i += a.size * 1.8), r.port && (r.port.kind === `generic` ? (i += 1.2) : (i += 1.6)), i;
}
function ri(e, t) {
  let n = new Set();
  for (let r of e.board.vertices)
    if (r.building?.player === t)
      for (let t of r.hexIds) {
        let r = Hr(e, t);
        r?.number != null && n.add(r.number);
      }
  return n;
}
function ii(e, t, n) {
  let r = ni(e, t, Wi(e, n)),
    i = Br(e, t);
  if (!i) return r;
  let a = new Set(Wi(e, n)),
    o = ri(e, n);
  for (let t of i.hexIds) {
    let n = Hr(e, t);
    !n ||
      n.id === e.robberHexId ||
      !Pr(n.terrain) ||
      ((n.terrain === `ore` || n.terrain === `grain`) && !a.has(n.terrain) && (r += 2.4),
      n.number != null && o.has(n.number) && (r -= ti(n.number) * 0.85),
      (n.number === 6 || n.number === 8) && !o.has(n.number) && (r += 1.2));
  }
  return i.port && (r += i.port.kind === `generic` ? 0.8 : 1.6), r;
}
function ai(e, t, n) {
  return e.pro ? ii(e, t, n) : ni(e, t, Wi(e, n));
}
function oi(e, t) {
  let n = (e.players[t]?.knightsPlayed ?? 0) + 1;
  if (n < 3) return !1;
  let r = 0;
  for (let n of e.players) n.id !== t && (r = Math.max(r, n.knightsPlayed));
  return n > r;
}
function si(e, t) {
  let n = 0;
  for (let r of V) n += Math.max(0, (t[r] ?? 0) - (e[r] ?? 0));
  return n;
}
function ci(e, t) {
  return !G(e, t) && si(e, t) === 1;
}
function li(e, t, n, r) {
  let i = e.players[t];
  if (!i || i.citiesLeft <= 0) return !1;
  let a = Fr();
  for (let e of V) a[e] = (i.resources[e] ?? 0) - (n[e] ?? 0) + (r[e] ?? 0);
  return !G(i.resources, U.city) && G(a, U.city);
}
function ui(e, t, n) {
  if (On(e, t)) return Ln(e, t, n);
  let r = new Set();
  for (let i of e.board.vertices)
    !i.hexIds.includes(t) ||
      !i.building ||
      (i.building.player !== n &&
        (W(e.players[i.building.player].resources) <= 0 || r.add(i.building.player)));
  return [...r];
}
function K(e) {
  return U[e];
}
function di(e, t) {
  let n = [];
  for (let t of V) for (let r = 0; r < e[t]; r++) n.push(t);
  return n.length === 0 ? null : n[t(n.length)];
}
var q = {
    get wood() {
      return L(`resource.wood`);
    },
    get brick() {
      return L(`resource.brick`);
    },
    get wool() {
      return L(`resource.wool`);
    },
    get grain() {
      return L(`resource.grain`);
    },
    get ore() {
      return L(`resource.ore`);
    },
  },
  fi = {
    get wood() {
      return L(`terrain.wood`);
    },
    get brick() {
      return L(`terrain.brick`);
    },
    get wool() {
      return L(`terrain.wool`);
    },
    get grain() {
      return L(`terrain.grain`);
    },
    get ore() {
      return L(`terrain.ore`);
    },
    get desert() {
      return L(`terrain.desert`);
    },
    get sea() {
      return L(`terrain.sea`);
    },
    get lake() {
      return L(`terrain.lake`);
    },
    get gold() {
      return L(`terrain.gold`);
    },
  },
  pi = {
    get knight() {
      return L(`dev.knight`);
    },
    get vp() {
      return L(`dev.vp`);
    },
    get roads() {
      return L(`dev.roads`);
    },
    get plenty() {
      return L(`dev.plenty`);
    },
    get monopoly() {
      return L(`dev.monopoly`);
    },
  };
function mi(e, t, n) {
  let r = e.players[zr(e)],
    i = n == null || r?.id === n,
    a = r?.name ?? ``;
  if (e.tradeOffer) {
    let t = e.tradeOffer,
      r = e.players[t.from],
      i = wi(e);
    return i.includes(n)
      ? L(`hint.wantsTrade`, { name: r?.name ?? `` })
      : L(`hint.waitFor`, {
          name: i
            .map((t) => e.players[t]?.name)
            .filter(Boolean)
            .join(`, `),
        });
  }
  if (!i && r && !r.isAi) return L(`hint.waitFor`, { name: r.name });
  switch (e.phase) {
    case `setup`:
      return e.setupNeed === `settlement`
        ? L(e.setupIndex >= e.players.length ? `hint.setupSecond` : `hint.setupSettle`, { you: a })
        : L(z(e) ? `hint.setupRoute` : `hint.setupRoad`, { you: a });
    case `roll`:
      return L(`hint.roll`, { you: a });
    case `discard`:
      return L(`hint.discard`, { you: a, n: Math.floor(W(r?.resources ?? Fr()) / 2) });
    case `robber`:
      return L(z(e) ? `hint.robberSea` : `hint.robber`, { you: a });
    case `gold`:
      return L(`hint.gold`, { you: a, n: Un(e) });
    case `roadBuilding`: {
      let t = e.pendingFreeRoads;
      return L(
        z(e)
          ? t === 1
            ? `hint.freeRoute`
            : `hint.freeRoutes`
          : t === 1
            ? `hint.freeRoad`
            : `hint.freeRoads`,
        { you: a, n: t },
      );
    }
    case `main`:
      return t === `settlement`
        ? L(`hint.pickSettle`)
        : t === `city`
          ? L(`hint.pickCity`)
          : t === `road`
            ? L(`hint.pickRoad`)
            : t === `ship`
              ? L(`hint.pickShip`)
              : t === `moveShip`
                ? L(`hint.pickMoveShip`)
                : typeof t == `string` && t.startsWith(`moveShip:`)
                  ? L(`hint.pickShipTarget`)
                  : xi(e, r?.id) || L(`hint.main`, { you: a });
    case `gameOver`: {
      let t = e.players[e.winnerId ?? 0];
      return L(`hint.win`, { name: t?.name ?? `—`, n: $r(e, t?.id ?? 0) });
    }
    default:
      return ``;
  }
}
function hi(e) {
  return V.filter((t) => (e[t] ?? 0) > 0)
    .map((t) => `${e[t]} ${q[t].toLowerCase()}`)
    .join(`, `);
}
function gi(e, t) {
  return V.filter((n) => (t[n] ?? 0) > (e[n] ?? 0))
    .map((n) => `${(t[n] ?? 0) - (e[n] ?? 0)} ${q[n].toLowerCase()}`)
    .join(`, `);
}
function _i(e, t, n, r, i) {
  if (!t) return i ? `${e} · ${i}` : e;
  let a = gi(n, r);
  return a ? `${e} · ${L(`ui.short`, { list: a })}` : e;
}
function vi(e, t) {
  if (!z(e)) return ``;
  if (e.movedShipThisTurn) return L(`ui.alreadyMoved`);
  if (Fn(e, t).length > 0) return ``;
  let n = e.pirateHexId;
  return n && e.board.edges.some((e) => e.ship?.player === t && e.hexIds.includes(n))
    ? L(`ui.pirateBlocks`)
    : ``;
}
function yi(e, t) {
  let n = e.lastPayout?.[t];
  if (!e.lastRoll || e.lastRoll.total === 7 || !n) return ``;
  let r = hi(n);
  return r ? L(`ui.youGain`, { list: r }) : L(`ui.youGainNone`);
}
function bi(e, t) {
  let n = Br(e, t);
  if (!n) return ``;
  let r = [];
  for (let t of n.hexIds) {
    let n = Hr(e, t);
    if (n && !cn(n.terrain)) {
      if (n.terrain === `gold`) {
        r.push(L(`terrain.gold`));
        continue;
      }
      Pr(n.terrain) && r.push(`${n.number} ${fi[n.terrain]} · ${ti(n.number)}`);
    }
  }
  return (
    n.port && r.push(n.port.kind === `generic` ? `3:1` : `2:1 ${fi[n.port.kind] ?? ``}`.trim()),
    (z(e) ? Rn(e, e.currentPlayer, t) : null) != null && r.push(L(`ui.islandPlus`)),
    r.join(` · `)
  );
}
function xi(e, t) {
  if (!z(e) || t == null) return ``;
  let n = Gn(e, t, (n) => ai(e, n, t));
  if (!n || n.dist < 1 || n.dist > 3) return ``;
  let r = Rn(e, t, n.target) != null;
  return L(n.dist === 1 ? `hint.nextIsland` : `hint.nextIslands`, {
    n: n.dist,
    vp: 1 + (r ? 2 : 0),
    extra: L(r ? `hint.islandExtra` : `hint.settleOnly`),
  });
}
var Si = 10;
function Ci(e) {
  return z(e) ? 13 : Si;
}
function J(e, t) {
  (e.logSeq += 1),
    e.log.push({ id: e.logSeq, text: t }),
    e.log.length > 80 && e.log.splice(0, e.log.length - 80);
}
function Y(e, t) {
  if (!e) throw new mr(t);
}
function X(e, t) {
  let n = e.players[t];
  return Y(n, L(`engine.badPlayer`)), n;
}
function wi(e) {
  let t = e.tradeOffer;
  return t
    ? Array.isArray(t.pending) && t.pending.length
      ? t.pending.filter((t) => e.players[t])
      : typeof t.to == `number` && t.to >= 0 && e.players[t.to]
        ? [t.to]
        : []
    : [];
}
function Ti(e, t, n) {
  let r = e.hand.indexOf(t);
  if (r >= 0) {
    e.hand.splice(r, 1);
    return;
  }
  if (n) {
    let n = e.newHand.indexOf(t);
    if (n >= 0) {
      e.newHand.splice(n, 1);
      return;
    }
  }
  throw new mr(L(`engine.noCard`));
}
function Ei(e) {
  let t = e.players.map((t) => ei(e, t.id)),
    n = Math.max(0, ...t),
    r = e.players.find((e) => e.hasLongestRoad) ?? null;
  if (n < 5) {
    for (let t of e.players) t.hasLongestRoad = !1;
    return;
  }
  let i = e.players.filter((e) => t[e.id] === n);
  if (!(r && t[r.id] === n)) {
    if (i.length === 1) {
      for (let t of e.players) t.hasLongestRoad = t.id === i[0].id;
      J(e, L(`engine.longest`, { name: i[0].name }));
    } else for (let t of e.players) t.hasLongestRoad = !1;
  }
}
function Di(e) {
  let t = e.players.find((e) => e.hasLargestArmy) ?? null,
    n = Math.max(...e.players.map((e) => e.knightsPlayed));
  if (n < 3) return;
  let r = e.players.filter((e) => e.knightsPlayed === n);
  if (!(t && t.knightsPlayed === n) && r.length === 1) {
    for (let t of e.players) t.hasLargestArmy = t.id === r[0].id;
    J(e, L(`engine.army`, { name: r[0].name }));
  }
}
function Oi(e, t) {
  $r(e, t) >= Ci(e) &&
    ((e.phase = `gameOver`),
    (e.winnerId = t),
    (e.tradeOffer = null),
    J(e, L(`engine.wins`, { name: X(e, t).name, n: $r(e, t) })));
}
function ki(e, t) {
  let n = e.players.map(() => Fr());
  for (let r of e.board.hexes)
    if (r.number === t && r.id !== e.robberHexId && Pr(r.terrain))
      for (let t of e.board.vertices)
        !t.hexIds.includes(r.id) ||
          !t.building ||
          (n[t.building.player][r.terrain] += t.building.type === `city` ? 2 : 1);
  for (let t of V) {
    let r = n.reduce((e, n) => e + n[t], 0);
    if (r !== 0) {
      if (r > e.bank[t]) {
        J(e, L(`engine.bankShort`, { resource: q[t].toLowerCase() }));
        continue;
      }
      for (let r of e.players) {
        let i = n[r.id][t];
        i <= 0 || ((r.resources[t] += i), (e.bank[t] -= i));
      }
    }
  }
  for (let t of e.players) {
    let r = n[t.id];
    W(r) > 0 && J(e, L(`engine.gains`, { name: t.name, list: hi(r) }));
  }
  (e.lastPayout = n), z(e) && (e.goldQueue = Vn(e, t));
}
function Ai(e, t, n) {
  let r = Br(e, t);
  if (!r) return;
  let i = Fr();
  for (let t of r.hexIds) {
    let r = Hr(e, t);
    !r ||
      !Pr(r.terrain) ||
      e.bank[r.terrain] <= 0 ||
      (ji(e.players[n].resources, r.terrain, 1), --e.bank[r.terrain], (i[r.terrain] += 1));
  }
  W(i) > 0 && J(e, L(`engine.harvest`, { name: X(e, n).name, list: hi(i) }));
}
function ji(e, t, n) {
  e[t] += n;
}
function Mi(e, t) {
  (e.currentPlayer = t),
    (e.phase = `roll`),
    (e.rolledThisTurn = !1),
    (e.playedDevThisTurn = !1),
    (e.pendingFreeRoads = 0),
    (e.tradeOffer = null),
    (e.offeredTradeThisTurn = !1),
    (e.lastSettlementId = null),
    (e.movedShipThisTurn = !1),
    (e.shipsBuiltThisTurn = []),
    (e.goldQueue = []);
}
function Ni(e) {
  let t = Rr(e.players.length);
  if (
    ((e.setupIndex += 1),
    (e.setupNeed = `settlement`),
    (e.lastSettlementId = null),
    e.setupIndex >= t.length)
  ) {
    J(e, L(`engine.settled`)), (e.turnNumber = 1), Mi(e, 0);
    return;
  }
  e.currentPlayer = t[e.setupIndex];
}
function Pi(e) {
  let t = e.players.length,
    n = [];
  for (let r = 0; r < t; r++) {
    let i = (e.currentPlayer + r) % t;
    W(e.players[i].resources) > 7 && n.push(i);
  }
  n.length > 0
    ? ((e.phase = `discard`),
      (e.discardQueue = n),
      J(e, L(`engine.mustDiscard`, { name: X(e, n[0]).name })))
    : (e.phase = `robber`);
}
function Fi(e, t = 4) {
  return Dr(
    t >= 5
      ? [
          ...Array(20).fill(`knight`),
          ...Array(5).fill(`vp`),
          ...Array(3).fill(`roads`),
          ...Array(3).fill(`plenty`),
          ...Array(3).fill(`monopoly`),
        ]
      : [
          ...Array(14).fill(`knight`),
          ...[, , , , ,].fill(`vp`),
          ...[, ,].fill(`roads`),
          ...[, ,].fill(`plenty`),
          ...[, ,].fill(`monopoly`),
        ],
    e,
  );
}
function Ii(e) {
  let t = e.seed ?? Math.floor(Math.random() * 1e9),
    n = Er(t),
    mode = e.mode === `nordic` ? `nordic` : e.mode === `sea` ? `sea` : null,
    r = mode != null,
    s = (Array.isArray(e.seats) ? e.seats : []).slice(0, 5);
  Y(s.length >= 2 && s.length <= 5, L(`engine.pickSeats`));
  let built =
      mode === `nordic` ? buildNordic(n) : r ? Tn(n) : s.length >= 5 ? buildLargeClassic(n) : Nr(n),
    i = built.board,
    a = built.robberHexId,
    o = built.pirateHexId ?? null,
    c = {
    revision: 1,
    phase: `setup`,
    board: i,
    players: s.map((e, t) => ({
      id: t,
      name: e.name.trim() || L(`engine.playerN`, { n: t + 1 }),
      colorIndex: e.colorIndex,
      isAi: e.isAi,
      resources: Fr(),
      hand: [],
      newHand: [],
      vpCards: 0,
      settlementsLeft: 5,
      citiesLeft: 4,
      roadsLeft: 15,
      knightsPlayed: 0,
      hasLongestRoad: !1,
      hasLargestArmy: !1,
      ...(r ? { shipsLeft: 15, islands: [] } : {}),
    })),
    currentPlayer: 0,
    robberHexId: a,
    ...(r
      ? {
          mode,
          pirateHexId: o,
          movedShipThisTurn: !1,
          shipsBuiltThisTurn: [],
          goldQueue: [],
        }
      : {}),
    bank: Ir(s.length),
    deck: Fi(n, s.length),
    discardQueue: [],
    setupIndex: 0,
    setupNeed: `settlement`,
    lastSettlementId: null,
    rolledThisTurn: !1,
    playedDevThisTurn: !1,
    pendingFreeRoads: 0,
    tradeOffer: null,
    offeredTradeThisTurn: !1,
    lastRoll: null,
    winnerId: null,
    turnNumber: 0,
    log: [],
    logSeq: 0,
    seed: t,
    pro: !!e.pro,
  };
  return J(c, L(`engine.setupLog`)), c;
}
function Li(e, t) {
  if (e.phase === `gameOver` || e.phase === `menu`) throw new mr(L(`engine.notRunning`));
  if (e.tradeOffer && t.type !== `respondTrade` && t.type !== `cancelTrade`)
    throw new mr(L(`engine.waitTrade`));
  t.type !== `undoBank` && (e.undoBank = null);
  let n = zr(e);
  switch (t.type) {
    case `placeSettlement`: {
      Y(e.phase === `setup` || e.phase === `main`, L(`engine.noSettleNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`)),
        Y(e.phase !== `setup` || e.setupNeed === `settlement`, L(`engine.placeRoadFirst`)),
        Y(Jr(e, r.id).includes(t.vertexId), L(`engine.badVertex`));
      let i = Br(e, t.vertexId);
      e.phase === `main`
        ? (Y(r.settlementsLeft > 0, L(`engine.noSettlements`)),
          Y(G(r.resources, K(`settlement`)), L(`engine.cantAffordSettle`)),
          Lr(r.resources, e.bank, K(`settlement`)))
        : Y(r.settlementsLeft > 0, L(`engine.noSettlements`)),
        (i.building = { player: r.id, type: `settlement` }),
        --r.settlementsLeft,
        e.phase === `setup`
          ? ((e.lastSettlementId = i.id),
            (e.setupNeed = `road`),
            e.setupIndex >= e.players.length && Ai(e, i.id, r.id),
            J(e, L(`engine.foundsSettle`, { name: r.name })))
          : (J(e, L(`engine.buildsSettle`, { name: r.name })), Ri(e, r, i.id), Ei(e), Oi(e, r.id));
      return;
    }
    case `placeRoad`: {
      let r = e.phase === `setup` || e.phase === `roadBuilding`;
      Y(
        e.phase === `setup` || e.phase === `main` || e.phase === `roadBuilding`,
        L(`engine.noRoadNow`),
      );
      let i = X(e, e.currentPlayer);
      Y(n === i.id, L(`engine.notYourTurn`)),
        e.phase === `setup` && Y(e.setupNeed === `road`, L(`engine.placeSettleFirst`)),
        Y(Yr(e, i.id).includes(t.edgeId), L(`engine.badRoad`));
      let a = Vr(e, t.edgeId);
      r ||
        (Y(G(i.resources, K(`road`)), L(`engine.cantAffordRoad`)),
        Lr(i.resources, e.bank, K(`road`))),
        (a.road = { player: i.id }),
        --i.roadsLeft,
        e.phase === `setup`
          ? (J(e, L(`engine.drawsRoad`, { name: i.name })), Ni(e))
          : e.phase === `roadBuilding`
            ? (--e.pendingFreeRoads,
              J(e, L(`engine.freeRoad`, { name: i.name })),
              Ei(e),
              Oi(e, i.id),
              (e.pendingFreeRoads <= 0 || (Yr(e, i.id).length === 0 && Pn(e, i.id).length === 0)) &&
                ((e.pendingFreeRoads = 0), (e.phase = `main`)))
            : (J(e, L(`engine.buildsRoad`, { name: i.name })), Ei(e), Oi(e, i.id));
      return;
    }
    case `placeCity`: {
      Y(e.phase === `main`, L(`engine.noCityNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`)),
        Y(Xr(e, r.id).includes(t.vertexId), L(`engine.badCity`)),
        Y(r.citiesLeft > 0, L(`engine.noCities`)),
        Y(G(r.resources, K(`city`)), L(`engine.cantAffordCity`)),
        Lr(r.resources, e.bank, K(`city`));
      let i = Br(e, t.vertexId);
      (i.building = { player: r.id, type: `city` }),
        --r.citiesLeft,
        (r.settlementsLeft += 1),
        J(e, L(`engine.buildsCity`, { name: r.name })),
        Oi(e, r.id);
      return;
    }
    case `roll`: {
      Y(e.phase === `roll`, L(`engine.alreadyRolled`));
      let t = X(e, e.currentPlayer);
      Y(n === t.id, L(`engine.notYourTurn`));
      let r = Er(e.seed + e.revision * 9973 + e.turnNumber * 13),
        i = Or(r, 1, 6),
        a = Or(r, 1, 6),
        o = i + a;
      (e.lastRoll = { d1: i, d2: a, total: o, revision: e.revision }),
        (e.rolledThisTurn = !0),
        J(e, L(`engine.rolled`, { name: t.name, d1: i, d2: a, total: o })),
        o === 7
          ? ((e.lastPayout = null), Pi(e))
          : (ki(e, o), (e.phase = e.goldQueue?.length ? `gold` : `main`));
      return;
    }
    case `discard`: {
      Y(e.phase === `discard`, L(`engine.noDiscard`));
      let n = e.discardQueue[0];
      Y(n !== void 0, L(`engine.emptyQueue`));
      let r = X(e, n),
        i = W(r.resources),
        a = Math.floor(i / 2),
        o = 0;
      for (let e of V) {
        let n = t.resources[e] ?? 0;
        Y(n >= 0 && n <= r.resources[e], L(`engine.badDiscard`)), (o += n);
      }
      Y(o === a, L(`engine.mustDiscardN`, { n: a }));
      for (let n of V) {
        let i = t.resources[n] ?? 0;
        (r.resources[n] -= i), (e.bank[n] += i);
      }
      J(e, L(`engine.discarded`, { name: r.name, n: a })),
        e.discardQueue.shift(),
        e.discardQueue.length === 0 && (e.phase = `robber`);
      return;
    }
    case `moveRobber`: {
      Y(e.phase === `robber`, L(`engine.noRobberNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`));
      let i = Hr(e, t.hexId);
      Y(i, L(`engine.badHex`));
      let a = cn(i.terrain);
      a
        ? (Y(z(e), L(`engine.badHex`)), Y(i.id !== e.pirateHexId, L(`engine.movePirateElse`)))
        : Y(i.id !== e.robberHexId, L(`engine.moveRobberElse`));
      let o = ui(e, i.id, r.id);
      if (
        (t.stealFrom == null
          ? Y(o.length === 0, L(`engine.pickVictim`))
          : Y(o.includes(t.stealFrom), L(`engine.cantSteal`)),
        a ? (e.pirateHexId = i.id) : (e.robberHexId = i.id),
        t.stealFrom != null)
      ) {
        let n = X(e, t.stealFrom),
          i = Er(e.seed + e.revision * 17 + 3),
          a = di(n.resources, (e) => Math.floor(i() * e));
        a &&
          (--n.resources[a],
          (r.resources[a] += 1),
          J(e, L(`engine.stole`, { name: r.name, resource: q[a].toLowerCase(), other: n.name })));
      } else J(e, L(a ? `engine.movedPirate` : `engine.movedRobber`, { name: r.name }));
      e.phase = e.rolledThisTurn ? `main` : `roll`;
      return;
    }
    case `buyDev`: {
      Y(e.phase === `main`, L(`engine.noBuyNow`));
      let t = X(e, e.currentPlayer);
      Y(n === t.id, L(`engine.notYourTurn`)),
        Y(e.deck.length > 0, L(`engine.noDevLeft`)),
        Y(G(t.resources, K(`dev`)), L(`engine.cantAffordDev`)),
        Lr(t.resources, e.bank, K(`dev`));
      let r = e.deck.shift();
      r === `vp`
        ? ((t.vpCards += 1), J(e, L(`engine.boughtDev`, { name: t.name })), Oi(e, t.id))
        : (t.newHand.push(r), J(e, L(`engine.boughtDev`, { name: t.name })));
      return;
    }
    case `playKnight`: {
      let t = X(e, e.currentPlayer);
      Y(n === t.id, L(`engine.notYourTurn`)),
        Y(e.phase === `roll` || e.phase === `main`, L(`engine.notNow`)),
        Y(!e.playedDevThisTurn, L(`engine.oneDev`)),
        Ti(t, `knight`, !1),
        (t.knightsPlayed += 1),
        (e.playedDevThisTurn = !0),
        (e.phase = `robber`),
        J(e, L(`engine.playsKnight`, { name: t.name })),
        Di(e),
        Oi(e, t.id);
      return;
    }
    case `playRoads`: {
      Y(e.phase === `main`, L(`engine.notNow`));
      let t = X(e, e.currentPlayer);
      if (
        (Y(n === t.id, L(`engine.notYourTurn`)),
        Y(!e.playedDevThisTurn, L(`engine.oneDev`)),
        Ti(t, `roads`, !1),
        (e.playedDevThisTurn = !0),
        (Yr(e, t.id).length === 0 || t.roadsLeft <= 0) && Pn(e, t.id).length === 0)
      ) {
        J(e, L(`engine.roadsNoBuild`, { name: t.name }));
        return;
      }
      (e.phase = `roadBuilding`),
        (e.pendingFreeRoads = Math.min(2, t.roadsLeft + (t.shipsLeft ?? 0))),
        J(e, L(`engine.playsRoads`, { name: t.name }));
      return;
    }
    case `skipFreeRoad`:
      Y(e.phase === `roadBuilding`, L(`engine.noFreeRoads`)),
        (e.pendingFreeRoads = 0),
        (e.phase = `main`);
      return;
    case `playPlenty`: {
      Y(e.phase === `main`, L(`engine.notNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`)),
        Y(!e.playedDevThisTurn, L(`engine.oneDev`)),
        Ti(r, `plenty`, !1),
        (e.playedDevThisTurn = !0);
      for (let n of [t.a, t.b]) e.bank[n] > 0 && (--e.bank[n], (r.resources[n] += 1));
      J(e, L(`engine.plenty`, { name: r.name, a: q[t.a].toLowerCase(), b: q[t.b].toLowerCase() }));
      return;
    }
    case `playMonopoly`: {
      Y(e.phase === `main`, L(`engine.notNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`)),
        Y(!e.playedDevThisTurn, L(`engine.oneDev`)),
        Ti(r, `monopoly`, !1),
        (e.playedDevThisTurn = !0);
      let i = 0;
      for (let n of e.players)
        n.id !== r.id && ((i += n.resources[t.resource]), (n.resources[t.resource] = 0));
      (r.resources[t.resource] += i),
        J(e, L(`engine.monopoly`, { name: r.name, resource: q[t.resource].toLowerCase(), n: i }));
      return;
    }
    case `bankTrade`: {
      Y(e.phase === `main`, L(`engine.notNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`)), Y(t.give !== t.get, L(`engine.differentRes`));
      let i = Zr(e, r.id, t.give);
      Y(
        r.resources[t.give] >= i,
        L(`engine.needRate`, { n: i, resource: q[t.give].toLowerCase() }),
      ),
        Y(e.bank[t.get] > 0, L(`engine.bankEmpty`)),
        (r.resources[t.give] -= i),
        (e.bank[t.give] += i),
        --e.bank[t.get],
        (r.resources[t.get] += 1),
        (e.undoBank = { player: r.id, give: t.give, get: t.get, rate: i }),
        J(
          e,
          L(`engine.bankSwap`, {
            name: r.name,
            n: i,
            give: q[t.give].toLowerCase(),
            get: q[t.get].toLowerCase(),
          }),
        );
      return;
    }
    case `undoBank`: {
      Y(e.phase === `main`, L(`engine.notNow`));
      let t = e.undoBank;
      Y(t, L(`engine.notNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id && r.id === t.player, L(`engine.notYourTurn`)),
        Y(r.resources[t.get] >= 1, L(`engine.noThoseCards`)),
        Y(e.bank[t.give] >= t.rate, L(`engine.bankEmpty`)),
        --r.resources[t.get],
        (e.bank[t.get] += 1),
        (e.bank[t.give] -= t.rate),
        (r.resources[t.give] += t.rate),
        (e.undoBank = null),
        J(e, L(`engine.undoBank`, { name: r.name }));
      return;
    }
    case `offerTrade`: {
      Y(e.phase === `main`, L(`engine.notNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`));
      let i =
        t.to === -1 ? e.players.filter((e) => e.id !== r.id).map((e) => e.id) : [X(e, t.to).id];
      Y(i.length > 0 && i.every((e) => e !== r.id), L(`engine.selfTrade`));
      let a = W(t.give),
        o = W(t.want);
      Y(a > 0 && o > 0, L(`engine.bothWays`));
      for (let e of V) Y(r.resources[e] >= t.give[e], L(`engine.noThoseCards`));
      let s = i
        .map((t) => e.players[t]?.name)
        .filter(Boolean)
        .join(`, `);
      (e.tradeOffer = {
        from: r.id,
        to: i.length === 1 ? i[0] : -1,
        pending: i,
        give: { ...t.give },
        want: { ...t.want },
      }),
        (e.offeredTradeThisTurn = !0),
        J(e, L(`engine.offers`, { name: r.name, other: s }));
      return;
    }
    case `respondTrade`: {
      let n = e.tradeOffer;
      Y(n, L(`engine.noOffer`));
      let r = wi(e),
        i =
          typeof t.playerId == `number` && r.includes(t.playerId)
            ? t.playerId
            : r.length === 1
              ? r[0]
              : null;
      Y(i != null, L(`engine.noOffer`));
      let a = X(e, n.from),
        o = X(e, i);
      if (!(t.accept && G(a.resources, n.give) && G(o.resources, n.want))) {
        let t = r.filter((e) => e !== i);
        J(e, L(`engine.declines`, { name: o.name })),
          (e.tradeOffer =
            t.length === 0 ? null : { ...n, pending: t, to: t.length === 1 ? t[0] : -1 });
        return;
      }
      for (let e of V)
        (a.resources[e] -= n.give[e]),
          (o.resources[e] += n.give[e]),
          (o.resources[e] -= n.want[e]),
          (a.resources[e] += n.want[e]);
      J(e, L(`engine.accepts`, { name: o.name, other: a.name })), (e.tradeOffer = null);
      return;
    }
    case `cancelTrade`: {
      let t = e.tradeOffer;
      Y(t, L(`engine.noOffer`)),
        Y(t.from === e.currentPlayer, L(`engine.onlyOfferer`)),
        (e.tradeOffer = null),
        J(e, L(`engine.retracts`, { name: X(e, t.from).name }));
      return;
    }
    case `placeShip`: {
      Y(z(e), L(`engine.noShipNow`));
      let r = e.phase === `roadBuilding`;
      Y(
        (e.phase === `setup` && e.setupNeed === `road`) || e.phase === `main` || r,
        L(`engine.noShipNow`),
      );
      let i = X(e, e.currentPlayer);
      Y(n === i.id, L(`engine.notYourTurn`)),
        Y((i.shipsLeft ?? 0) > 0, L(`engine.noShips`)),
        Y(Nn(e, i.id, t.edgeId), L(`engine.badShip`)),
        e.phase === `main` &&
          (Y(G(i.resources, K(`ship`)), L(`engine.cantAffordShip`)),
          Lr(i.resources, e.bank, K(`ship`)));
      let a = Vr(e, t.edgeId);
      if (
        ((a.ship = { player: i.id }),
        --i.shipsLeft,
        (e.shipsBuiltThisTurn ??= []).push(a.id),
        e.phase === `setup`)
      ) {
        J(e, L(`engine.launchesShip`, { name: i.name })), Ni(e);
        return;
      }
      if (r) {
        --e.pendingFreeRoads,
          J(e, L(`engine.freeShip`, { name: i.name })),
          Ei(e),
          Oi(e, i.id),
          (e.pendingFreeRoads <= 0 || (Yr(e, i.id).length === 0 && Pn(e, i.id).length === 0)) &&
            ((e.pendingFreeRoads = 0), e.phase === `roadBuilding` && (e.phase = `main`));
        return;
      }
      J(e, L(`engine.buildsShip`, { name: i.name })), Ei(e), Oi(e, i.id);
      return;
    }
    case `moveShip`: {
      Y(z(e) && e.phase === `main`, L(`engine.notNow`));
      let r = X(e, e.currentPlayer);
      Y(n === r.id, L(`engine.notYourTurn`)),
        Y(!e.movedShipThisTurn, L(`engine.shipMoved`)),
        Y(Fn(e, r.id).includes(t.from), L(`engine.badMove`)),
        Y(In(e, r.id, t.from).includes(t.to), L(`engine.badMove`)),
        (Vr(e, t.from).ship = null),
        (Vr(e, t.to).ship = { player: r.id }),
        (e.movedShipThisTurn = !0),
        J(e, L(`engine.movesShip`, { name: r.name })),
        Ei(e),
        Oi(e, r.id);
      return;
    }
    case `pickGold`: {
      Y(e.phase === `gold`, L(`engine.noGold`));
      let n = e.goldQueue?.[0];
      Y(n, L(`engine.noGold`));
      let r = X(e, n.player),
        i = Un(e),
        a = 0;
      for (let n of V) {
        let r = t.resources?.[n] ?? 0;
        Y(Number.isInteger(r) && r >= 0 && r <= e.bank[n], L(`engine.badGold`, { n: i })), (a += r);
      }
      Y(a === i, L(`engine.badGold`, { n: i }));
      for (let n of V) {
        let i = t.resources?.[n] ?? 0;
        (e.bank[n] -= i), (r.resources[n] += i);
      }
      i > 0 && J(e, L(`engine.goldPick`, { name: r.name, list: hi(t.resources) })),
        e.goldQueue.shift(),
        e.goldQueue.length === 0 && (e.phase = `main`);
      return;
    }
    case `endTurn`: {
      Y(e.phase === `main`, L(`engine.dontEnd`));
      let t = X(e, e.currentPlayer);
      Y(n === t.id, L(`engine.notYourTurn`)), t.hand.push(...t.newHand), (t.newHand = []);
      let r = (e.currentPlayer + 1) % e.players.length;
      r === 0 && (e.turnNumber += 1), J(e, L(`engine.endsTurn`, { name: t.name })), Mi(e, r);
      return;
    }
    default:
      throw new mr(L(`engine.unknown`));
  }
}
function Ri(e, t, n) {
  let r = Rn(e, t.id, n);
  r != null && ((t.islands ??= []).push(r), J(e, L(`engine.islandBonus`, { name: t.name })));
}
function zi(e, t) {
  try {
    let n = structuredClone(e);
    return Li(n, t), (n.revision += 1), { ok: !0, state: n };
  } catch (e) {
    if (e instanceof mr) return { ok: !1, error: e.message };
    throw e;
  }
}
function Bi(e, t) {
  return e ? zi(e, t) : { ok: !1, error: `No game is running.` };
}
function Vi(e, t) {
  return G(e, t);
}
function Hi(e, t) {
  let n = {};
  for (let r of V) {
    let i = (t[r] ?? 0) - e[r];
    i > 0 && (n[r] = i);
  }
  return n;
}
function Ui(e, t) {
  let n = Fr();
  for (let r of V) n[r] = Math.max(0, e[r] - (t[r] ?? 0));
  return n;
}
function Wi(e, t) {
  let n = new Set();
  for (let r of e.board.vertices)
    if (r.building?.player === t)
      for (let t of r.hexIds) {
        let r = Hr(e, t);
        r && Pr(r.terrain) && n.add(r.terrain);
      }
  return [...n];
}
function Gi(e, t, n) {
  if (t.length === 0) return null;
  let r = t[0],
    i = -1 / 0;
  for (let a of t) {
    let t = ai(e, a, n);
    t > i && ((i = t), (r = a));
  }
  return r;
}
function Ki(e, t) {
  let n = e.players[t],
    r = Fr();
  if (!n) return r;
  let i = Math.floor(W(n.resources) / 2),
    a = [],
    o = [`ore`, `grain`, `brick`, `wood`, `wool`],
    s = [...V].sort((e, t) => {
      let r = o.indexOf(e),
        i = o.indexOf(t);
      return n.resources[e] === n.resources[t] ? i - r : n.resources[t] - n.resources[e];
    });
  for (let e of s) for (let t = 0; t < n.resources[e]; t++) a.push(e);
  for (let e = 0; e < i && e < a.length; e++) r[a[e]] += 1;
  return r;
}
function qi(e, t) {
  let n = [],
    r = -1,
    i = -1;
  if (e.pro) {
    for (let n of e.players)
      if (n.id !== t) {
        let t = $r(e, n.id);
        t > i && ((i = t), (r = n.id));
      }
  }
  for (let i of e.board.hexes) {
    if (i.id === e.robberHexId) continue;
    let a = cn(i.terrain);
    if (a && (!z(e) || i.id === e.pirateHexId)) continue;
    let o = ui(e, i.id, t),
      s = a ? -2 : 0;
    (Pr(i.terrain) || i.terrain === `gold`) && (s += ti(i.number) * 2);
    let c = null,
      l = -1;
    for (let t of o) {
      let n = Qr(e, t),
        r = W(e.players[t].resources),
        i = n * 3 + r;
      i > l && ((l = i), (c = t)), (s += i);
    }
    !a &&
      e.pro &&
      r >= 0 &&
      e.board.vertices.some((e) => e.hexIds.includes(i.id) && e.building?.player === r) &&
      (s += ti(i.number) * 3 + 4),
      !a &&
        e.board.vertices.some((e) => e.hexIds.includes(i.id) && e.building?.player === t) &&
        (s -= 8),
      n.push({ hexId: i.id, score: s, stealFrom: c });
  }
  n.sort((e, t) => t.score - e.score);
  let a = n[0] ?? {
    hexId: e.board.hexes.find((t) => t.id !== e.robberHexId && !cn(t.terrain)).id,
    stealFrom: null,
  };
  return { type: `moveRobber`, hexId: a.hexId, stealFrom: a.stealFrom };
}
function Ji(e, t, n) {
  let r = e.players[t],
    i = Hi(r.resources, n),
    a = Ui(r.resources, n),
    o = V.filter((e) => (i[e] ?? 0) > 0);
  if (o.length === 0) return null;
  let s = o.sort((e, t) => (i[t] ?? 0) - (i[e] ?? 0))[0];
  if (e.bank[s] <= 0) return null;
  let c = V.filter((e) => e !== s)
    .map((n) => ({ r: n, n: a[n], rate: Zr(e, t, n) }))
    .filter((e) => e.n >= e.rate)
    .sort((e, t) => t.n - e.n)[0];
  return c ? { type: `bankTrade`, give: c.r, get: s } : null;
}
function Yi(e, t, n) {
  if (e.offeredTradeThisTurn) return null;
  let r = e.players[t],
    i = V.filter((e) => e !== n && r.resources[e] >= 1).sort(
      (e, t) => r.resources[t] - r.resources[e] || e.localeCompare(t),
    )[0];
  if (!i) return null;
  let a = e.players
    .filter((e) => e.id !== t && e.resources[n] > 0)
    .sort(
      (e, t) => Number(e.isAi) - Number(t.isAi) || t.resources[n] - e.resources[n] || e.id - t.id,
    )[0];
  if (!a) return null;
  let o = Fr(),
    s = Fr();
  return (
    (o[i] = e.pro && r.resources[i] >= 4 ? 2 : 1),
    (s[n] = 1),
    { type: `offerTrade`, to: a.id, give: o, want: s }
  );
}
function Xi(e, t, n) {
  let r = e.players[t],
    i = Hi(r.resources, n),
    a = V.filter((e) => (i[e] ?? 0) > 0).sort((e, t) => (i[t] ?? 0) - (i[e] ?? 0));
  for (let n of a) {
    let r = Yi(e, t, n);
    if (r) return r;
  }
  return null;
}
function Zi(e, t) {
  let n = e.players[t],
    r = V.filter((e) => n.resources[e] <= 1).sort(
      (e, t) => n.resources[e] - n.resources[t] || e.localeCompare(t),
    );
  for (let n of r) {
    let r = Yi(e, t, n);
    if (r) return r;
  }
  return null;
}
function Qi(e, t) {
  let n = Hr(e, e.robberHexId);
  return !n || !Pr(n.terrain) || ti(n.number) < 3
    ? !1
    : e.board.vertices.some((e) => e.hexIds.includes(n.id) && e.building?.player === t);
}
function $i(e, t) {
  let n = e.players[t];
  if (e.playedDevThisTurn) return null;
  if (n.hand.includes(`knight`) && (Qi(e, t) || n.knightsPlayed === 2 || (e.pro && oi(e, t))))
    return { type: `playKnight` };
  if (e.phase !== `main`) return null;
  if (n.hand.includes(`monopoly`)) {
    let n = `grain`,
      r = -1;
    for (let i of V) {
      let a = e.players.reduce((e, n) => (n.id === t ? e : e + n.resources[i]), 0);
      a > r && ((r = a), (n = i));
    }
    if (r >= 3) return { type: `playMonopoly`, resource: n };
  }
  if (n.hand.includes(`plenty`)) {
    let e = U.city,
      t = Hi(n.resources, e),
      r = V.filter((e) => (t[e] ?? 0) > 0);
    if (r.length > 0) {
      let e = r[0];
      return { type: `playPlenty`, a: e, b: r[1] ?? e };
    }
  }
  return n.hand.includes(`roads`) &&
    Yr(e, t).length > 0 &&
    n.roadsLeft >= 2 &&
    Jr(e, t).length === 0
    ? { type: `playRoads` }
    : n.hand.includes(`knight`) && Qr(e, t) >= 6
      ? { type: `playKnight` }
      : null;
}
function ea(e, t) {
  let n = Yr(e, t);
  if (n.length === 0) return null;
  let r = e.board.vertices
      .filter((t) => !t.building && ta(e, t.id))
      .sort((n, r) => ai(e, r.id, t) - ai(e, n.id, t))
      .slice(0, 4),
    i = n[0],
    a = -1;
  for (let t of n) {
    let n = e.board.edges.find((e) => e.id === t),
      o = 0;
    for (let t of r) (t.id === n.a || t.id === n.b) && (o += 12 + ni(e, t.id));
    (o += Math.random()), o > a && ((a = o), (i = t));
  }
  return i;
}
function ta(e, t) {
  let n = Br(e, t);
  return !n || n.building || !jn(n)
    ? !1
    : e.board.edges
        .filter((e) => e.a === t || e.b === t)
        .every((n) => !Br(e, n.a === t ? n.b : n.a)?.building);
}
function na(e, t, n) {
  let r = e.board.edges.find((e) => e.id === t);
  if (!r || r.road) return ei(e, n);
  let i = r.road;
  r.road = { player: n };
  try {
    return ei(e, n);
  } finally {
    r.road = i;
  }
}
function ra(e, t) {
  if (!e.pro) return null;
  let n = e.players[t];
  if (
    !n ||
    n.roadsLeft <= 0 ||
    !G(n.resources, U.road) ||
    (Jr(e, t).length && n.settlementsLeft > 0 && G(n.resources, U.settlement))
  )
    return null;
  let r = Yr(e, t);
  if (!r.length) return null;
  let i = ei(e, t),
    a = 0;
  for (let n of e.players) n.id !== t && (a = Math.max(a, ei(e, n.id)));
  let o = null,
    s = -1;
  for (let n of r) {
    let r = e.board.edges.find((e) => e.id === n);
    if (!r) continue;
    let c = na(e, n, t),
      l = 0;
    for (let n of [r.a, r.b]) {
      let r = Br(e, n);
      r && !r.building && (l = Math.max(l, ii(e, n, t)));
    }
    let u = (c - i) * 8 + l * 0.5;
    c >= 5 && c > a && (u += 24), u > s && ((s = u), (o = n));
  }
  return o != null && s >= 8 ? { type: `placeRoad`, edgeId: o } : null;
}
function ia(e, t) {
  let n = e.players[t],
    r = $r(e, t),
    i = Ci(e);
  if (r >= i) return { type: `endTurn` };
  let a = Xr(e, t),
    o = Jr(e, t),
    s = Yr(e, t);
  if (r >= i - 2 && a.length && Vi(n.resources, U.city) && n.citiesLeft > 0)
    return { type: `placeCity`, vertexId: e.pro ? Gi(e, a, t) : a[0] };
  if (r >= i - 1 && o.length && Vi(n.resources, U.settlement) && n.settlementsLeft > 0)
    return { type: `placeSettlement`, vertexId: Gi(e, o, t) };
  let c = $i(e, t);
  if (c) return c;
  if (a.length && n.citiesLeft > 0) {
    if (Vi(n.resources, U.city)) return { type: `placeCity`, vertexId: e.pro ? Gi(e, a, t) : a[0] };
    let r = Xi(e, t, U.city);
    if (r) return r;
    let i = Ji(e, t, U.city);
    if (i) return i;
  }
  if (o.length && n.settlementsLeft > 0) {
    if (Vi(n.resources, U.settlement)) return { type: `placeSettlement`, vertexId: Gi(e, o, t) };
    let r = Xi(e, t, U.settlement);
    if (r) return r;
    let i = Ji(e, t, U.settlement);
    if (i) return i;
  }
  if (z(e) && n.settlementsLeft > 0) {
    let r = Gn(e, t, (n) => ai(e, n, t));
    if (r && (o.length === 0 || r.value > 8)) {
      if (Vi(n.resources, U.ship)) return { type: `placeShip`, edgeId: r.edgeId };
      let i = Xi(e, t, U.ship);
      if (i) return i;
      let a = Ji(e, t, U.ship);
      if (a) return a;
    }
  }
  if (o.length === 0 && s.length && n.roadsLeft > 0) {
    if (e.pro) {
      let n = ra(e, t);
      if (n) return n;
    } else if (Vi(n.resources, U.road)) {
      let n = ea(e, t);
      if (n) return { type: `placeRoad`, edgeId: n };
    } else {
      let n = Xi(e, t, U.road);
      if (n) return n;
      let r = Ji(e, t, U.road);
      if (r) return r;
    }
  }
  if (e.pro) {
    let n = ra(e, t);
    if (n) return n;
  }
  let l = e.pro && n.citiesLeft > 0 && a.length > 0 && ci(n.resources, U.city);
  if (!l && e.deck.length > 0 && Vi(n.resources, U.dev)) return { type: `buyDev` };
  if (!l && e.deck.length > 0) {
    let n = Xi(e, t, U.dev);
    if (n) return n;
  }
  if (l) return { type: `endTurn` };
  let u = Ji(e, t, U.dev);
  return u && e.deck.length > 0 ? u : Zi(e, t) || { type: `endTurn` };
}
function aa(e) {
  if (e.phase === `gameOver` || e.phase === `menu`) return null;
  if (e.tradeOffer) {
    let t = e.tradeOffer,
      n = wi(e).find((t) => e.players[t]?.isAi);
    if (n == null) return null;
    let r = e.players[n];
    if (!G(r.resources, t.want) || (e.pro && li(e, t.from, t.give, t.want)))
      return { type: `respondTrade`, accept: !1, playerId: n };
    let i = W(t.give),
      a = W(t.want),
      o = V.some((e) => t.give[e] > 0 && r.resources[e] <= 1),
      s = V.some((e) => t.want[e] > 0 && r.resources[e] - t.want[e] <= 0);
    return { type: `respondTrade`, accept: (i >= a && !s) || (o && i + 1 >= a), playerId: n };
  }
  let t = zr(e),
    n = e.players[t];
  if (!n?.isAi) return null;
  switch (e.phase) {
    case `discard`:
      return { type: `discard`, resources: Ki(e, t) };
    case `gold`:
      return {
        type: `pickGold`,
        resources: Wn(n.resources, e.bank, Un(e), [U.city, U.settlement, U.ship, U.dev]),
      };
    case `setup`:
      if (e.setupNeed === `settlement`) {
        let n = Gi(e, Jr(e, t), t);
        return n ? { type: `placeSettlement`, vertexId: n } : null;
      }
      {
        let n = Yr(e, t);
        if (n.length === 0) return null;
        let r = e.lastSettlementId,
          i = n[0],
          a = -1 / 0;
        for (let o of n) {
          let n = e.board.edges.find((e) => e.id === o);
          if (!n) continue;
          let s = ai(e, n.a === r ? n.b : n.a, t);
          s > a && ((a = s), (i = o));
        }
        return { type: `placeRoad`, edgeId: i };
      }
    case `roll`:
      return !e.playedDevThisTurn && n.hand.includes(`knight`) && (Qi(e, t) || (e.pro && oi(e, t)))
        ? { type: `playKnight` }
        : { type: `roll` };
    case `robber`:
      return qi(e, t);
    case `roadBuilding`: {
      let n = z(e) ? Gn(e, t, (n) => ai(e, n, t)) : null;
      if (n && Nn(e, t, n.edgeId)) return { type: `placeShip`, edgeId: n.edgeId };
      let r = ea(e, t);
      return r ? { type: `placeRoad`, edgeId: r } : { type: `skipFreeRoad` };
    }
    case `main`:
      return ia(e, t);
    default:
      return null;
  }
}
var oa = `havn-save-v1`,
  sa = `havn-mute`;
function ca(e) {
  try {
    localStorage.setItem(oa, JSON.stringify(e));
  } catch {}
}
function la() {
  try {
    let e = localStorage.getItem(oa);
    if (!e) return null;
    let t = JSON.parse(e);
    return !t ||
      !t.board ||
      !Array.isArray(t.players) ||
      t.players.length < 2 ||
      (Array.isArray(t.discardQueue) || (t.discardQueue = []),
      Array.isArray(t.log) || (t.log = []),
      t.tradeOffer === void 0 && (t.tradeOffer = null),
      (t.offeredTradeThisTurn ??= !1),
      !t.phase)
      ? null
      : t;
  } catch {
    return null;
  }
}
function ua() {
  try {
    return localStorage.getItem(sa) === `1`;
  } catch {
    return !1;
  }
}
function da(e) {
  try {
    localStorage.setItem(sa, e ? `1` : `0`);
  } catch {}
}
var fa = null;
function pa() {
  if (typeof window > `u`) return null;
  if (!fa) {
    let e = window.AudioContext || window.webkitAudioContext;
    if (!e) return null;
    fa = new e();
  }
  return fa.state === `suspended` && fa.resume(), fa;
}
function ma() {
  pa();
}
function ha(e, t, n, r, i = 0.06) {
  try {
    let a = pa();
    if (!a) return;
    let o = a.createOscillator(),
      s = a.createGain();
    (o.type = r), (o.frequency.value = e);
    let c = a.currentTime + Math.max(0, t);
    s.gain.setValueAtTime(Math.max(1e-4, i), c),
      s.gain.exponentialRampToValueAtTime(1e-4, c + Math.max(0.02, n)),
      o.connect(s),
      s.connect(a.destination),
      o.start(c),
      o.stop(c + n + 0.02);
  } catch {}
}
function ga() {
  ha(220, 0, 0.08, `triangle`, 0.05), ha(330, 0.04, 0.07, `triangle`, 0.03);
}
function _a() {
  ha(140, 0, 0.05, `square`, 0.04),
    ha(180, 0.06, 0.05, `square`, 0.035),
    ha(120, 0.12, 0.08, `square`, 0.03);
}
function va() {
  ha(392, 0, 0.18, `sine`, 0.06),
    ha(494, 0.12, 0.2, `sine`, 0.06),
    ha(587, 0.24, 0.28, `sine`, 0.07);
}
function ya() {
  ha(110, 0, 0.16, `sawtooth`, 0.04);
}
function ba(e, t, n) {
  if (!e)
    try {
      t.type === `roll`
        ? _a()
        : t.type === `placeRoad` || t.type === `placeSettlement` || t.type === `placeCity`
          ? ga()
          : t.type === `moveRobber` && ya(),
        n.phase === `gameOver` && va();
    } catch {}
}
var xa = new Set(),
  Sa = new Set();
function Ca(e) {
  return (
    xa.add(e),
    () => {
      xa.delete(e);
    }
  );
}
function wa(e) {
  return (
    Sa.add(e),
    () => {
      Sa.delete(e);
    }
  );
}
function Ta(e) {
  let t = (Array.isArray(e) ? e.slice(0, 5) : []).map((e, t) => ({
    name: e.name,
    isAi: t !== 0 && !!e.isAi,
    colorIndex: e.colorIndex ?? t,
  }));
  return (
    t.length < 2 && t.push({ name: L(`mp.friend`), isAi: !1, colorIndex: 1 }),
    (t[0] = { ...t[0], isAi: !1 }),
    t.some((e, t) => t > 0 && !e.isAi) || (t[1] = { ...t[1], isAi: !1, name: L(`mp.friend`) }),
    t
  );
}
function Ea(e) {
  for (let t of xa) t(e);
}
var Da = {
    matchRole: `solo`,
    matchRoom: null,
    matchStatus: `idle`,
    matchPeerName: null,
    inviteOpen: !1,
    viewerId: 0,
  },
  Z = Wt((e, n) => ({
    state: null,
    buildMode: null,
    muted: !1,
    hydrated: !0,
    error: null,
    ...Da,
    hydrate: () => {
      if (
        n().matchRole === `guest` ||
        (typeof window < `u` && new URLSearchParams(window.location.search).has(`join`))
      ) {
        e({ muted: ua(), hydrated: !0 });
        return;
      }
      let t = la(),
        r = t && t.phase !== `gameOver` ? t : null;
      e({ muted: ua(), hydrated: !0, ...(n().state ? {} : { state: r }) });
    },
    start: (t) => {
      ma();
      let n = Ii(t);
      ca(n), e({ state: n, buildMode: null, error: null, ...Da });
    },
    startInvite: (r, i, a) => {
      try {
        ma();
        let o = n().matchRoom || makeRoomCode(),
          s = Ii({ seats: Ta(r), pro: !!i, mode: a && a !== `island` ? a : void 0 });
        return (
          ca(s),
          e({
            state: s,
            buildMode: null,
            error: null,
            matchRole: `host`,
            matchRoom: o,
            matchStatus: `waiting`,
            inviteOpen: !0,
            viewerId: 0,
            matchPeerName: null,
          }),
          Ea(s),
          o
        );
      } catch (t) {
        return e({ error: String(t && t.message ? t.message : t) }), ``;
      }
    },
    continueSave: () => {
      let t = la();
      t && t.phase !== `gameOver` && e({ state: t, buildMode: null, error: null });
    },
    toMenu: () => {
      e({ state: null, buildMode: null, error: null, ...Da });
    },
    dispatch: (t) => {
      let r = n();
      if (!r.state) return;
      if (r.matchRole === `guest`) {
        for (let e of Sa) e(t);
        return;
      }
      let i = zi(r.state, t);
      if (!i.ok) {
        e({ error: i.error });
        return;
      }
      ba(r.muted, t, i.state),
        ca(i.state),
        e({ state: i.state, error: null, buildMode: null }),
        r.matchRole === `host` && Ea(i.state);
    },
    adoptRemote: (t) => {
      if (!t) return !1;
      let r = n().state;
      return r && (t.revision ?? 0) < (r.revision ?? 0)
        ? !1
        : (e({ state: t, error: null, buildMode: null }), !0);
    },
    setMatch: (t) => e(t),
    resetMatch: () => e({ ...Da }),
    claimSeat: (t, r) => {
      let i = n();
      if (!i.state || i.matchRole === `guest` || !i.state.players[t] || t === 0) return !1;
      let a = structuredClone(i.state),
        o = String(r || ``).trim() || L(`mp.friend`);
      return (
        a.players.some((e, n) => n !== t && e.name === o) && (o = `${o} ${t + 1}`),
        (a.players[t].isAi = !1),
        (a.players[t].name = o),
        (a.revision += 1),
        ca(a),
        e({ state: a, error: null }),
        Ea(a),
        !0
      );
    },
    releaseSeat: (t) => {
      let r = n();
      if (!r.state || r.matchRole === `guest` || !r.state.players[t] || t === 0) return;
      let i = structuredClone(r.state);
      (i.players[t].isAi = !1),
        (i.players[t].name = L(`mp.friend`)),
        (i.revision += 1),
        ca(i),
        e({ state: i }),
        Ea(i);
    },
    fillEmptySeats: (t) => {
      let r = n();
      if (!r.state || r.matchRole === `guest`) return;
      let i = structuredClone(r.state),
        a = en(),
        o = new Set(i.players.map((e) => e.name)),
        s = 0;
      for (let e of t) {
        if (!i.players[e] || e === 0) continue;
        let t = a[s] ?? L(`start.computer`);
        for (; o.has(t); ) (s += 1), (t = a[s] ?? `${L(`start.computer`)} ${s + 1}`);
        (s += 1), o.add(t), (i.players[e].isAi = !0), (i.players[e].name = t);
      }
      (i.revision += 1), ca(i), e({ state: i }), Ea(i);
    },
    setBuildMode: (t) => e({ buildMode: t }),
    toggleMute: () => {
      let t = !n().muted;
      da(t), t || ma(), e({ muted: t });
    },
    tickAi: () => {
      if (n().matchRole === `guest`) return;
      let { state: e } = n();
      if (e)
        try {
          let t = aa(e);
          if (t) {
            n().dispatch(t);
            let r = n().state;
            r && r.revision === e.revision && Oa(r);
            return;
          }
          Oa(e);
        } catch {
          Oa(n().state ?? e);
        }
    },
  }));
function Oa(e) {
  let t = zr(e),
    n = e.players[t];
  if (!n?.isAi) return;
  let r = (e) => Z.getState().dispatch(e);
  if (e.tradeOffer) {
    r({ type: `respondTrade`, accept: !1 });
    return;
  }
  if (e.phase === `discard`) {
    let e = Math.floor(W(n.resources) / 2),
      t = Fr(),
      i = e;
    for (let e of V) {
      let r = Math.min(n.resources[e], i);
      if (((t[e] = r), (i -= r), i <= 0)) break;
    }
    r({ type: `discard`, resources: t });
    return;
  }
  if (e.phase === `gold`) {
    r({ type: `pickGold`, resources: Wn(n.resources, e.bank, Un(e), []) });
    return;
  }
  if (e.phase === `robber`) {
    let t = e.board.hexes.find((t) => t.id !== e.robberHexId && !cn(t.terrain));
    if (!t) return;
    let n = ui(e, t.id, e.currentPlayer);
    r({ type: `moveRobber`, hexId: t.id, stealFrom: n[0] ?? null });
    return;
  }
  if (e.phase === `roll`) {
    r({ type: `roll` });
    return;
  }
  e.phase === `main`
    ? r({ type: `endTurn` })
    : e.phase === `roadBuilding` && r({ type: `skipFreeRoad` });
}
function ka() {
  let e = la();
  return !!(e && e.phase !== `gameOver`);
}
var Aa = {
  1: [[1, 1]],
  2: [
    [0, 0],
    [2, 2],
  ],
  3: [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  4: [
    [0, 0],
    [0, 2],
    [2, 0],
    [2, 2],
  ],
  5: [
    [0, 0],
    [0, 2],
    [1, 1],
    [2, 0],
    [2, 2],
  ],
  6: [
    [0, 0],
    [0, 1],
    [0, 2],
    [2, 0],
    [2, 1],
    [2, 2],
  ],
};
function ja({ n: e, compact: t }) {
  let n = Aa[e] ?? Aa[1];
  return (0, I.jsx)(`div`, {
    className: pr(
      `grid grid-cols-3 grid-rows-3 rounded-[var(--radius-sm)] bg-fg text-bg shadow-panel`,
      t ? `size-8 gap-px p-1` : `size-11 gap-0.5 p-1.5`,
    ),
    children: Array.from({ length: 9 }, (e, t) => {
      let r = t % 3,
        i = Math.floor(t / 3),
        a = n.some((e) => e[0] === r && e[1] === i);
      return (0, I.jsx)(
        `span`,
        { className: pr(`size-full rounded-full`, a ? `bg-bg` : `bg-transparent`) },
        t,
      );
    }),
  });
}
function Ma({ d1: e, d2: t, compact: n }) {
  let r = R();
  return (0, I.jsxs)(`div`, {
    className: pr(`flex items-center`, n ? `gap-1.5` : `gap-2`),
    "aria-label": `${r(`ui.roll`)} ${e} ${t}`,
    children: [(0, I.jsx)(ja, { n: e, compact: n }), (0, I.jsx)(ja, { n: t, compact: n })],
  });
}
var Na = {
    wood: `#2a5c3e`,
    brick: `#b4533a`,
    wool: `#6fa35a`,
    grain: `#d4a017`,
    ore: `#6d7380`,
    desert: `#d2bf8a`,
    water: `#1a3a4a`,
  },
  Pa = { wood: `#1f4a32`, brick: `#6b2a22`, wool: `#355c32`, grain: `#7a5610`, ore: `#3a3e48` };
function Fa() {
  return (0, I.jsx)(`g`, {
    fill: `#d5c4a1`,
    children: (0, I.jsx)(`polygon`, {
      points: `16,3 7,14 12,14 6,22 13,22 5,29 27,29 19,22 26,22 20,14 25,14`,
    }),
  });
}
function Ia() {
  return (0, I.jsxs)(`g`, {
    fill: `#e8b4a4`,
    children: [
      (0, I.jsx)(`rect`, { x: `4`, y: `7`, width: `11`, height: `7`, rx: `1` }),
      (0, I.jsx)(`rect`, { x: `17`, y: `7`, width: `11`, height: `7`, rx: `1` }),
      (0, I.jsx)(`rect`, { x: `10`, y: `17`, width: `12`, height: `8`, rx: `1` }),
    ],
  });
}
function La() {
  return (0, I.jsxs)(`g`, {
    fill: `#f3efe6`,
    children: [
      (0, I.jsx)(`circle`, { cx: `12`, cy: `17`, r: `6.2` }),
      (0, I.jsx)(`circle`, { cx: `20`, cy: `16`, r: `7` }),
      (0, I.jsx)(`circle`, { cx: `16`, cy: `12`, r: `5.5` }),
    ],
  });
}
function Ra() {
  return (0, I.jsxs)(`g`, {
    fill: `none`,
    stroke: `#f3e2a0`,
    strokeWidth: `2.2`,
    strokeLinecap: `round`,
    children: [
      (0, I.jsx)(`path`, { d: `M16 28 V8` }),
      (0, I.jsx)(`path`, { d: `M16 10 q-7 -3 -8 4` }),
      (0, I.jsx)(`path`, { d: `M16 10 q7 -3 8 4` }),
      (0, I.jsx)(`path`, { d: `M16 16 q-8 -2 -9 5` }),
      (0, I.jsx)(`path`, { d: `M16 16 q8 -2 9 5` }),
      (0, I.jsx)(`path`, { d: `M16 22 q-8 -1 -8 5` }),
      (0, I.jsx)(`path`, { d: `M16 22 q8 -1 8 5` }),
    ],
  });
}
function za() {
  return (0, I.jsxs)(`g`, {
    children: [
      (0, I.jsx)(`polygon`, { points: `16,4 26,20 16,28 6,20`, fill: `#c5ccd4` }),
      (0, I.jsx)(`polygon`, { points: `16,4 16,28 6,20`, fill: `#9aa3ae` }),
      (0, I.jsx)(`polygon`, { points: `16,8 21,18 16,22`, fill: `#eef1f4`, opacity: `0.7` }),
    ],
  });
}
var Ba = { wood: Fa, brick: Ia, wool: La, grain: Ra, ore: za };
function Va({ resource: e, className: t }) {
  let n = Ba[e];
  return n
    ? (0, I.jsxs)(`svg`, {
        viewBox: `0 0 32 32`,
        className: t,
        "aria-hidden": !0,
        children: [
          (0, I.jsx)(`rect`, { width: `32`, height: `32`, rx: `7`, fill: Pa[e] ?? `#3a3e48` }),
          (0, I.jsx)(n, {}),
        ],
      })
    : null;
}
function Ha({ resource: e, x: t, y: n, size: r }) {
  let i = Ba[e];
  return i
    ? (0, I.jsxs)(`svg`, {
        x: t - r / 2,
        y: n - r / 2,
        width: r,
        height: r,
        viewBox: `0 0 32 32`,
        children: [
          (0, I.jsx)(`rect`, { width: `32`, height: `32`, rx: `16`, fill: Pa[e] ?? `#3a3e48` }),
          (0, I.jsx)(i, {}),
        ],
      })
    : null;
}
function Ua() {
  return (0, I.jsxs)(I.Fragment, {
    children: [
      (0, I.jsxs)(`pattern`, {
        id: `terrain-wood`,
        width: `88`,
        height: `76`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `88`, height: `76`, fill: Na.wood }),
          (0, I.jsx)(`polygon`, {
            points: `24,70 24,58 12,58 24,28 36,58 24,58 24,70`,
            fill: `#163224`,
          }),
          (0, I.jsx)(`polygon`, {
            points: `62,64 62,54 52,54 62,30 72,54 62,54 62,64`,
            fill: `#1c3e2c`,
          }),
          (0, I.jsx)(`polygon`, {
            points: `44,72 44,66 36,66 44,48 52,66 44,66 44,72`,
            fill: `#214a34`,
          }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-brick`,
        width: `90`,
        height: `70`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `90`, height: `70`, fill: Na.brick }),
          (0, I.jsx)(`ellipse`, { cx: `28`, cy: `58`, rx: `34`, ry: `16`, fill: `#8c3828` }),
          (0, I.jsx)(`ellipse`, { cx: `70`, cy: `50`, rx: `30`, ry: `14`, fill: `#9a4030` }),
          (0, I.jsx)(`path`, {
            d: `M0 28 Q22 16 44 28 T90 24`,
            fill: `none`,
            stroke: `#d47858`,
            strokeWidth: `3`,
          }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-wool`,
        width: `80`,
        height: `70`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `80`, height: `70`, fill: Na.wool }),
          (0, I.jsx)(`path`, {
            d: `M0 18 h80 M0 38 h80 M0 58 h80`,
            stroke: `#8bc46a`,
            strokeWidth: `3`,
            opacity: `0.45`,
          }),
          (0, I.jsx)(`ellipse`, { cx: `24`, cy: `32`, rx: `9`, ry: `7`, fill: `#f3efe6` }),
          (0, I.jsx)(`ellipse`, { cx: `58`, cy: `50`, rx: `8`, ry: `6`, fill: `#efe6d2` }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-grain`,
        width: `56`,
        height: `56`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `56`, height: `56`, fill: Na.grain }),
          (0, I.jsx)(`path`, {
            d: `M0 10 L56 0 M0 24 L56 14 M0 38 L56 28 M0 52 L56 42`,
            stroke: `#b88614`,
            strokeWidth: `4`,
          }),
          (0, I.jsx)(`path`, {
            d: `M8 56 L20 8`,
            stroke: `#f0d078`,
            strokeWidth: `2`,
            opacity: `0.7`,
          }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-ore`,
        width: `90`,
        height: `80`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `90`, height: `80`, fill: Na.ore }),
          (0, I.jsx)(`polygon`, { points: `28,70 8,70 28,22 48,70`, fill: `#4e555e` }),
          (0, I.jsx)(`polygon`, { points: `28,22 38,70 48,70`, fill: `#636b75` }),
          (0, I.jsx)(`polygon`, { points: `62,70 44,70 62,18 80,70`, fill: `#545b64` }),
          (0, I.jsx)(`polygon`, { points: `28,22 34,40 22,40`, fill: `#e8ecef` }),
          (0, I.jsx)(`polygon`, { points: `62,18 68,34 56,34`, fill: `#e8ecef` }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-desert`,
        width: `90`,
        height: `60`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `90`, height: `60`, fill: Na.desert }),
          (0, I.jsx)(`path`, {
            d: `M-4 24 Q20 8 44 24 T92 18`,
            fill: `none`,
            stroke: `#c4b078`,
            strokeWidth: `6`,
          }),
          (0, I.jsx)(`path`, {
            d: `M-8 44 Q18 32 46 46 T96 40`,
            fill: `none`,
            stroke: `#e0d0a4`,
            strokeWidth: `5`,
          }),
        ],
      }),
      (0, I.jsxs)(`pattern`, {
        id: `terrain-water`,
        width: `48`,
        height: `24`,
        patternUnits: `userSpaceOnUse`,
        children: [
          (0, I.jsx)(`rect`, { width: `48`, height: `24`, fill: Na.water }),
          (0, I.jsx)(`path`, {
            d: `M0 8 Q12 2 24 8 T48 8`,
            fill: `none`,
            stroke: `#2a5a68`,
            strokeWidth: `2`,
          }),
          (0, I.jsx)(`path`, {
            d: `M0 18 Q12 12 24 18 T48 18`,
            fill: `none`,
            stroke: `#163848`,
            strokeWidth: `2`,
          }),
        ],
      }),
    ],
  });
}
function Wa({ resource: e, size: t = `md` }) {
  return (0, I.jsx)(`span`, {
    className: pr(t === `sm` ? `size-7` : t === `lg` ? `size-12` : `size-9`, `inline-flex`),
    title: q[e],
    children: (0, I.jsx)(Va, {
      resource: e,
      className: `size-full rounded-[var(--radius-xs)] ring-1 ring-border`,
    }),
  });
}
function Ga({
  state: e,
  player: t,
  human: n,
  buildMode: r,
  onBuildMode: i,
  onRoll: a,
  onEnd: o,
  onBuyDev: s,
  onPlayDev: c,
  onTrade: l,
  onSkipRoad: u,
}) {
  let d = R(),
    f = e.phase === `main` && n,
    p = f && t.roadsLeft > 0 && Yr(e, t.id).length > 0,
    m = f && t.settlementsLeft > 0 && Jr(e, t.id).length > 0,
    h = f && t.citiesLeft > 0 && Xr(e, t.id).length > 0;
  return (0, I.jsxs)(`aside`, {
    className: `flex max-h-[30dvh] shrink-0 flex-col gap-1.5 overflow-y-auto border-t border-border bg-surface/95 px-2 py-1.5 pb-[max(6px,env(safe-area-inset-bottom))] lg:h-full lg:max-h-none lg:w-80 lg:gap-3 lg:overflow-y-auto lg:border-t-0 lg:border-l lg:p-3`,
    children: [
      (0, I.jsx)(`p`, {
        className: `text-xs leading-snug text-muted lg:text-sm`,
        children: mi(e, r, t.id),
      }),
      e.lastRoll &&
        (0, I.jsxs)(`div`, {
          className: `hidden items-center justify-between rounded-[var(--radius-md)] bg-surface-2 px-3 py-2 lg:flex`,
          children: [
            (0, I.jsx)(Ma, { d1: e.lastRoll.d1, d2: e.lastRoll.d2 }),
            (0, I.jsxs)(`span`, {
              className: `text-right`,
              children: [
                (0, I.jsx)(`span`, {
                  className: `block font-display text-2xl tabular-nums leading-none`,
                  children: e.lastRoll.total,
                }),
                (0, I.jsx)(`span`, {
                  className: `mt-1 block text-xs text-fg`,
                  children: yi(e, t.id),
                }),
              ],
            }),
          ],
        }),
      (0, I.jsx)(`div`, {
        className: `grid grid-cols-5 gap-1`,
        children: V.map((n) => {
          let r = e.lastPayout?.[t.id]?.[n] ?? 0;
          return (0, I.jsxs)(
            `div`,
            {
              className: `flex flex-col items-center gap-0.5 rounded-[var(--radius-sm)] bg-surface-2 py-1.5 lg:gap-1 lg:py-2 ${r ? `ring-2 ring-accent` : ``}`,
              title: q[n],
              children: [
                (0, I.jsx)(Wa, { resource: n, size: `sm` }),
                (0, I.jsx)(`span`, {
                  className: `text-sm font-medium tabular-nums`,
                  children: t.isAi ? `·` : t.resources[n],
                }),
                r > 0 &&
                  (0, I.jsx)(`span`, {
                    className: `text-[10px] font-medium text-accent`,
                    children: `+${r}`,
                  }),
              ],
            },
            n,
          );
        }),
      }),
      !t.isAi &&
        (t.hand.length > 0 || t.newHand.length > 0) &&
        (0, I.jsxs)(`div`, {
          className: `flex flex-wrap gap-1`,
          children: [
            t.hand.map((t, r) =>
              (0, I.jsx)(
                `button`,
                {
                  type: `button`,
                  className: `h-9 rounded-[var(--radius-sm)] border border-border px-2 text-xs hover:border-border-strong disabled:opacity-40`,
                  disabled:
                    !n ||
                    e.playedDevThisTurn ||
                    (e.phase !== `main` && (e.phase !== `roll` || t !== `knight`)),
                  onClick: () => c(t),
                  children: pi[t],
                },
                `h-${t}-${r}`,
              ),
            ),
            t.newHand.map((e, t) =>
              (0, I.jsx)(
                `span`,
                {
                  className: `inline-flex h-9 items-center rounded-[var(--radius-sm)] border border-dashed border-border px-2 text-xs text-muted`,
                  children: pi[e],
                },
                `n-${e}-${t}`,
              ),
            ),
          ],
        }),
      (0, I.jsxs)(`div`, {
        className: `grid grid-cols-3 gap-1.5 lg:grid-cols-2 lg:gap-2`,
        children: [
          e.phase === `roll` &&
            n &&
            (0, I.jsxs)(B, {
              type: `button`,
              className: `col-span-3 lg:col-span-2`,
              onClick: a,
              children: [(0, I.jsx)($n, { className: `size-4` }), d(`ui.rollHint`)],
            }),
          e.phase === `roadBuilding` &&
            n &&
            z(e) &&
            (0, I.jsxs)(B, {
              type: `button`,
              variant: r === `ship` ? `default` : `secondary`,
              className: `col-span-3 lg:col-span-2`,
              "aria-pressed": r === `ship`,
              disabled: Pn(e, t.id).length === 0,
              onClick: () => i(r === `ship` ? null : `ship`),
              children: [(0, I.jsx)(w, { className: `size-4` }), d(`ui.preferShip`)],
            }),
          e.phase === `roadBuilding` &&
            n &&
            (0, I.jsx)(B, {
              type: `button`,
              variant: `secondary`,
              className: `col-span-3 lg:col-span-2`,
              onClick: u,
              children: d(`ui.skipRoads`),
            }),
          f &&
            (0, I.jsxs)(I.Fragment, {
              children: [
                (0, I.jsxs)(B, {
                  type: `button`,
                  size: `sm`,
                  className: `h-auto min-h-9 whitespace-normal px-2 py-1 text-left lg:h-auto lg:min-h-11 lg:px-3 lg:text-sm`,
                  variant: r === `road` ? `default` : `secondary`,
                  disabled: !p || !G(t.resources, K(`road`)),
                  onClick: () => i(r === `road` ? null : `road`),
                  children: [
                    (0, I.jsx)(or, { className: `size-4 shrink-0` }),
                    _i(d(`ui.road`), p, t.resources, K(`road`), d(`ui.noEdge`)),
                  ],
                }),
                (0, I.jsxs)(B, {
                  type: `button`,
                  size: `sm`,
                  className: `h-auto min-h-9 whitespace-normal px-2 py-1 text-left lg:h-auto lg:min-h-11 lg:px-3 lg:text-sm`,
                  variant: r === `settlement` ? `default` : `secondary`,
                  disabled: !m || !G(t.resources, K(`settlement`)),
                  onClick: () => i(r === `settlement` ? null : `settlement`),
                  children: [
                    (0, I.jsx)(nr, { className: `size-4 shrink-0` }),
                    _i(d(`ui.settle`), m, t.resources, K(`settlement`), d(`ui.noSpot`)),
                  ],
                }),
                (0, I.jsxs)(B, {
                  type: `button`,
                  size: `sm`,
                  className: `h-auto min-h-9 whitespace-normal px-2 py-1 text-left lg:h-auto lg:min-h-11 lg:px-3 lg:text-sm`,
                  variant: r === `city` ? `default` : `secondary`,
                  disabled: !h || !G(t.resources, K(`city`)),
                  onClick: () => i(r === `city` ? null : `city`),
                  children: [
                    (0, I.jsx)(Qn, { className: `size-4 shrink-0` }),
                    _i(d(`ui.city`), h, t.resources, K(`city`), d(`ui.noSpot`)),
                  ],
                }),
                z(e) &&
                  (0, I.jsxs)(B, {
                    type: `button`,
                    size: `sm`,
                    className: `h-auto min-h-9 whitespace-normal px-2 py-1 text-left lg:h-auto lg:min-h-11 lg:px-3 lg:text-sm`,
                    variant: r === `ship` ? `default` : `secondary`,
                    disabled: Pn(e, t.id).length === 0 || !G(t.resources, K(`ship`)),
                    onClick: () => i(r === `ship` ? null : `ship`),
                    children: [
                      (0, I.jsx)(w, { className: `size-4 shrink-0` }),
                      _i(
                        d(`ui.ship`),
                        Pn(e, t.id).length > 0,
                        t.resources,
                        K(`ship`),
                        d(`ui.noEdge`),
                      ),
                    ],
                  }),
                z(e) &&
                  (0, I.jsxs)(B, {
                    type: `button`,
                    size: `sm`,
                    className: `h-auto min-h-9 whitespace-normal px-2 py-1 text-left lg:h-auto lg:min-h-11 lg:px-3 lg:text-sm`,
                    variant:
                      typeof r == `string` && r.startsWith(`moveShip`) ? `default` : `secondary`,
                    disabled: Fn(e, t.id).length === 0,
                    onClick: () =>
                      i(typeof r == `string` && r.startsWith(`moveShip`) ? null : `moveShip`),
                    children: [
                      (0, I.jsx)(re, { className: `size-4 shrink-0` }),
                      _i(d(`ui.moveShip`), Fn(e, t.id).length > 0, t.resources, {}, vi(e, t.id)),
                    ],
                  }),
                (0, I.jsxs)(B, {
                  type: `button`,
                  size: `sm`,
                  className: `lg:h-11 lg:px-4 lg:text-sm`,
                  variant: `secondary`,
                  disabled: !G(t.resources, K(`dev`)) || e.deck.length === 0,
                  onClick: s,
                  children: [(0, I.jsx)(er, { className: `size-4` }), d(`ui.card`)],
                }),
                (0, I.jsxs)(B, {
                  type: `button`,
                  size: `sm`,
                  className: `lg:h-11 lg:px-4 lg:text-sm`,
                  variant: `secondary`,
                  onClick: l,
                  children: [(0, I.jsx)(tr, { className: `size-4` }), d(`ui.trade`)],
                }),
                (0, I.jsxs)(B, {
                  type: `button`,
                  size: `sm`,
                  className: `lg:h-11 lg:px-4 lg:text-sm`,
                  onClick: o,
                  children: [(0, I.jsx)(sr, { className: `size-4` }), d(`ui.endTurn`)],
                }),
              ],
            }),
        ],
      }),
      (0, I.jsx)(`div`, {
        className: `hidden max-h-32 flex-col-reverse gap-0.5 overflow-auto text-xs text-muted lg:flex`,
        children: e.log
          .slice(-12)
          .reverse()
          .map((e) => (0, I.jsx)(`p`, { children: e.text }, e.id)),
      }),
    ],
  });
}
function Ka({ state: e, viewer: t }) {
  let n = R();
  return (0, I.jsx)(`ul`, {
    className: `flex gap-1 overflow-x-auto px-2 py-1 lg:gap-2 lg:px-3 lg:py-2`,
    children: e.players.map((r) => {
      let i = r.id === e.currentPlayer;
      return (0, I.jsxs)(
        `li`,
        {
          className: pr(
            `flex min-w-[5.5rem] flex-1 items-center gap-1.5 rounded-[var(--radius-md)] border px-1.5 py-1 lg:min-w-[7.5rem] lg:gap-2 lg:px-3 lg:py-2`,
            i ? `border-accent bg-surface` : `border-border bg-surface/70`,
          ),
          children: [
            (0, I.jsx)(`span`, {
              className: `size-3 shrink-0 rounded-full`,
              style: { background: (H[r.colorIndex] ?? H[0]).fill },
            }),
            (0, I.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [
                (0, I.jsx)(`p`, { className: `truncate text-sm font-medium`, children: r.name }),
                (0, I.jsx)(`p`, {
                  className: `text-xs tabular-nums text-muted`,
                  children:
                    r.id === t
                      ? (0, I.jsxs)(I.Fragment, {
                          children: [
                            $r(e, r.id),
                            ` `,
                            n(`ui.vp`),
                            r.vpCards > 0 ? ` · ${n(`ui.hidden`, { n: r.vpCards })}` : ``,
                          ],
                        })
                      : (0, I.jsxs)(I.Fragment, {
                          children: [
                            Qr(e, r.id),
                            ` `,
                            n(`ui.vp`),
                            ` · `,
                            n(`ui.cards`, { n: W(r.resources) }),
                          ],
                        }),
                }),
              ],
            }),
            (0, I.jsxs)(`div`, {
              className: `flex flex-col items-end text-xs uppercase tracking-wide text-subtle`,
              children: [
                r.hasLongestRoad && (0, I.jsx)(`span`, { children: n(`ui.longest`) }),
                r.hasLargestArmy && (0, I.jsx)(`span`, { children: n(`ui.army`) }),
                i && (0, I.jsx)(`span`, { className: `text-accent`, children: n(`ui.turn`) }),
              ],
            }),
          ],
        },
        r.id,
      );
    }),
  });
}
function qa(e) {
  return [0, 1, 2, 3, 4, 5]
    .map((t) => {
      let n = (Math.PI / 180) * (60 * t - 30);
      return `${(e * Math.cos(n)).toFixed(1)},${(e * Math.sin(n)).toFixed(1)}`;
    })
    .join(` `);
}
function Ja(e) {
  let t =
      e === 6 || e === 8
        ? 5
        : e === 5 || e === 9
          ? 4
          : e === 4 || e === 10
            ? 3
            : e === 3 || e === 11
              ? 2
              : 1,
    n = -((t - 1) * 5) / 2;
  return Array.from({ length: t }, (e, t) => ({ x: n + t * 5, y: 16 }));
}
function Ya({ x: e, y: t, fill: n, stroke: r, city: i }) {
  let a = i ? 18 : 14;
  return (0, I.jsxs)(`g`, {
    transform: `translate(${e} ${t})`,
    children: [
      (0, I.jsx)(`ellipse`, {
        cx: 0,
        cy: a - 1,
        rx: a + 2,
        ry: 3.5,
        fill: `#0b0907`,
        opacity: 0.35,
      }),
      i
        ? (0, I.jsxs)(I.Fragment, {
            children: [
              (0, I.jsx)(`rect`, {
                x: -a,
                y: -4,
                width: a * 2,
                height: a + 4,
                fill: n,
                stroke: r,
                strokeWidth: 2.5,
              }),
              (0, I.jsx)(`rect`, {
                x: -a - 2,
                y: -a - 4,
                width: 12,
                height: a + 6,
                fill: n,
                stroke: r,
                strokeWidth: 2.5,
              }),
              (0, I.jsx)(`polygon`, {
                points: `${-a - 2},${-a - 4} ${-a + 4},${-a - 14} ${-a + 10},${-a - 4}`,
                fill: n,
                stroke: r,
                strokeWidth: 2.5,
                strokeLinejoin: `round`,
              }),
              (0, I.jsx)(`polygon`, {
                points: `${-a},-4 0,${-a - 2} ${a},-4`,
                fill: n,
                stroke: r,
                strokeWidth: 2.5,
                strokeLinejoin: `round`,
              }),
            ],
          })
        : (0, I.jsx)(`polygon`, {
            points: `0,${-a - 2} ${a},-2 ${a},${a} ${-a},${a} ${-a},-2`,
            fill: n,
            stroke: r,
            strokeWidth: 2.6,
            strokeLinejoin: `round`,
          }),
    ],
  });
}
function Xa({ x: e, y: t }) {
  return (0, I.jsxs)(`g`, {
    transform: `translate(${e} ${t + 4})`,
    children: [
      (0, I.jsx)(`ellipse`, { cx: 0, cy: 16, rx: 10, ry: 4, fill: `#0b0907`, opacity: 0.4 }),
      (0, I.jsx)(`path`, {
        d: `M0,-16 C8,-16 12,-8 11,-2 C14,4 10,14 6,16 L-6,16 C-10,14 -14,4 -11,-2 C-12,-8 -8,-16 0,-16 Z`,
        fill: `#1a1512`,
        stroke: `#0b0907`,
        strokeWidth: `2`,
      }),
      (0, I.jsx)(`path`, {
        d: `M-5,-4 C-2,0 2,0 5,-4`,
        fill: `none`,
        stroke: `#c8c2b6`,
        strokeWidth: `1.4`,
        opacity: 0.7,
      }),
    ],
  });
}
function Za({ state: e, buildMode: t, disabled: n, onVertex: r, onEdge: i, onHex: a }) {
  let o = t,
    [s, c] = (0, D.useState)(null),
    l = (0, D.useMemo)(() => {
      let n = e.currentPlayer;
      return (e.phase === `setup` && e.setupNeed === `settlement`) ||
        (e.phase === `main` && t === `settlement`)
        ? new Set(Jr(e, n))
        : e.phase === `main` && t === `city`
          ? new Set(Xr(e, n))
          : new Set();
    }, [e, t]),
    u = (0, D.useMemo)(() => {
      let n = e.currentPlayer;
      return (e.phase === `setup` && e.setupNeed === `road`) ||
        e.phase === `roadBuilding` ||
        (e.phase === `main` && t === `road`)
        ? new Set(Yr(e, n))
        : new Set();
    }, [e, t]),
    d = (0, D.useMemo)(() => {
      if (!z(e)) return new Set();
      let n = e.currentPlayer;
      return typeof t == `string` && t.startsWith(`moveShip:`)
        ? new Set(In(e, n, t.slice(9)))
        : t === `moveShip`
          ? e.phase === `main`
            ? new Set(Fn(e, n))
            : new Set()
          : (e.phase === `setup` && e.setupNeed === `road`) ||
              e.phase === `roadBuilding` ||
              (e.phase === `main` && t === `ship`)
            ? new Set(Pn(e, n))
            : new Set();
    }, [e, t]),
    f = z(e),
    p = e.phase === `robber` && !n,
    m = e.lastRoll && e.lastRoll.total !== 7 ? e.lastRoll.total : null,
    h = (0, D.useMemo)(() => new Map(e.board.vertices.map((e) => [e.id, e])), [e.board.vertices]),
    g = (0, D.useMemo)(
      () =>
        f
          ? [...e.board.hexes].sort((e, t) => Number(!cn(e.terrain)) - Number(!cn(t.terrain)))
          : e.board.hexes,
      [e.board.hexes, f],
    ),
    _ = (0, D.useMemo)(() => {
      if (!f && e.board.hexes.length <= 19) return `-500 -460 1000 930`;
      let t = e.board.vertices.map((e) => e.x),
        n = e.board.vertices.map((e) => e.y),
        r = Math.min(...t) - 16,
        i = Math.min(...n) - 16;
      return `${r} ${i} ${Math.max(...t) + 16 - r} ${Math.max(...n) + 16 - i}`;
    }, [e.board.vertices, f]),
    ee = (0, D.useMemo)(() => {
      if (!f || n || e.phase !== `main`) return null;
      let t = Gn(e, e.currentPlayer, (t) => ai(e, t, e.currentPlayer));
      return t && t.dist >= 1 && t.dist <= 3 ? t : null;
    }, [e, f, n]);
  return (0, I.jsxs)(`div`, {
    className: `relative h-full w-full`,
    children: [
      (0, I.jsxs)(`svg`, {
        viewBox: _,
        preserveAspectRatio: `xMidYMid meet`,
        width: `100%`,
        height: `100%`,
        className: `block h-full w-full select-none`,
        role: `img`,
        "data-map": e.mode ?? `island`,
        "aria-label": `Spelbräde`,
        children: [
          (0, I.jsxs)(`defs`, {
            children: [
              (0, I.jsx)(`filter`, {
                id: `hex-shadow`,
                x: `-20%`,
                y: `-20%`,
                width: `140%`,
                height: `140%`,
                children: (0, I.jsx)(`feDropShadow`, {
                  dx: `0`,
                  dy: `2`,
                  stdDeviation: `3`,
                  floodColor: `#000`,
                  floodOpacity: `0.45`,
                }),
              }),
              (0, I.jsx)(Ua, {}),
              f && (0, I.jsx)(qn, {}),
            ],
          }),
          !f && (0, I.jsx)(`polygon`, { points: qa(440), fill: `url(#terrain-water)` }),
          !f &&
            (0, I.jsx)(`polygon`, {
              points: qa(440),
              fill: `none`,
              stroke: `#0c1c24`,
              strokeWidth: `18`,
              opacity: 0.35,
            }),
          g.map((t) => {
            let n = br(t.q, t.r),
              r = cn(t.terrain),
              i = m != null && t.number === m && t.id !== e.robberHexId,
              o = p && (r ? f && t.id !== e.pirateHexId : t.id !== e.robberHexId);
            return (0, I.jsxs)(
              `g`,
              {
                children: [
                  (0, I.jsx)(`polygon`, {
                    points: wr(t.q, t.r),
                    fill: `url(#terrain-${t.terrain})`,
                    stroke: r ? `#1d4554` : i ? `#f3efe6` : `#1a1510`,
                    strokeWidth: r ? 1.5 : i ? 5 : 3,
                    filter: r ? void 0 : `url(#hex-shadow)`,
                    className: o ? `cursor-pointer` : void 0,
                    onClick: o ? () => a(t.id) : void 0,
                  }),
                  o &&
                    (0, I.jsx)(`polygon`, {
                      points: wr(t.q, t.r),
                      fill: `rgba(243,239,230,0.08)`,
                      stroke: `#c8c2b6`,
                      strokeWidth: `2`,
                      strokeDasharray: `6 5`,
                      className: `cursor-pointer`,
                      onClick: () => a(t.id),
                    }),
                  t.number != null &&
                    t.id !== e.robberHexId &&
                    (0, I.jsxs)(`g`, {
                      transform: `translate(${n.x} ${n.y})`,
                      pointerEvents: `none`,
                      children: [
                        (0, I.jsx)(`circle`, {
                          r: `27`,
                          fill: `#efe6d2`,
                          stroke: `#4a3f32`,
                          strokeWidth: `2.2`,
                        }),
                        (0, I.jsx)(`text`, {
                          textAnchor: `middle`,
                          y: `7`,
                          fontFamily: `Fraunces, Georgia, serif`,
                          fontSize: `22`,
                          fontWeight: `650`,
                          fill: t.number === 6 || t.number === 8 ? `#c4544a` : `#2a2218`,
                          children: t.number,
                        }),
                        Ja(t.number).map((e, n) =>
                          (0, I.jsx)(
                            `circle`,
                            {
                              cx: e.x,
                              cy: e.y,
                              r: `1.6`,
                              fill: t.number === 6 || t.number === 8 ? `#c4544a` : `#2a2218`,
                            },
                            n,
                          ),
                        ),
                      ],
                    }),
                  t.name &&
                    (0, I.jsx)(`text`, {
                      x: n.x,
                      y: r ? n.y + 5 : n.y + 46,
                      textAnchor: `middle`,
                      fontFamily: `Figtree, sans-serif`,
                      fontSize: r ? `14` : `12`,
                      fontWeight: `650`,
                      fill: r ? `#e7f3f7` : `#f6f1e6`,
                      stroke: `#142028`,
                      strokeWidth: `3`,
                      paintOrder: `stroke`,
                      pointerEvents: `none`,
                      children: t.name,
                    }),
                  (0, I.jsxs)(`title`, {
                    children: [
                      t.name ? `${t.name} · ` : ``,
                      fi[t.terrain],
                      t.number ? ` · ${t.number}` : ``,
                    ],
                  }),
                ],
              },
              t.id,
            );
          }),
          e.board.edges
            .filter((e) => e.port)
            .map((e) => {
              let t = e.midX + e.ox * 36,
                n = e.midY + e.oy * 36,
                r = e.port;
              return (0, I.jsxs)(
                `g`,
                {
                  children: [
                    (0, I.jsx)(`line`, {
                      x1: e.midX,
                      y1: e.midY,
                      x2: t,
                      y2: n,
                      stroke: `#c8c2b6`,
                      strokeWidth: `8`,
                      strokeLinecap: `round`,
                      opacity: 0.85,
                    }),
                    (0, I.jsx)(`circle`, {
                      cx: t,
                      cy: n,
                      r: `28`,
                      fill: `#efe6d2`,
                      stroke: `#3d3428`,
                      strokeWidth: `2.6`,
                    }),
                    r.kind === `generic`
                      ? (0, I.jsx)(`text`, {
                          x: t,
                          y: n + 6,
                          textAnchor: `middle`,
                          fontSize: `16`,
                          fontWeight: `700`,
                          fill: `#2a2218`,
                          fontFamily: `Figtree, sans-serif`,
                          children: `3:1`,
                        })
                      : (0, I.jsx)(Ha, { resource: r.kind, x: t, y: n, size: 40 }),
                  ],
                },
                `port-${e.id}`,
              );
            }),
          e.board.edges
            .filter((e) => e.road)
            .map((t) => {
              let n = h.get(t.a),
                r = h.get(t.b);
              if (!n || !r) return null;
              let i = H[e.players[t.road.player]?.colorIndex ?? 0] ?? H[0];
              return (0, I.jsxs)(
                `g`,
                {
                  children: [
                    (0, I.jsx)(`line`, {
                      x1: n.x,
                      y1: n.y,
                      x2: r.x,
                      y2: r.y,
                      stroke: i.stroke,
                      strokeWidth: `16`,
                      strokeLinecap: `round`,
                    }),
                    (0, I.jsx)(`line`, {
                      x1: n.x,
                      y1: n.y,
                      x2: r.x,
                      y2: r.y,
                      stroke: i.fill,
                      strokeWidth: `10`,
                      strokeLinecap: `round`,
                    }),
                  ],
                },
                `road-${t.id}`,
              );
            }),
          f &&
            e.board.edges
              .filter((e) => e.ship)
              .map((t) => {
                let n = h.get(t.a),
                  r = h.get(t.b);
                if (!n || !r) return null;
                let i = H[e.players[t.ship.player]?.colorIndex ?? 0] ?? H[0];
                return (0, I.jsx)(
                  Jn,
                  {
                    x1: n.x,
                    y1: n.y,
                    x2: r.x,
                    y2: r.y,
                    fill: i.fill,
                    stroke: i.stroke,
                    selected: o === `moveShip:${t.id}`,
                  },
                  `ship-${t.id}`,
                );
              }),
          !n &&
            [...u].map((t) => {
              let n = e.board.edges.find((e) => e.id === t);
              if (!n) return null;
              let r = h.get(n.a),
                a = h.get(n.b);
              return !r || !a
                ? null
                : (0, I.jsxs)(
                    `g`,
                    {
                      className: `cursor-pointer`,
                      onClick: () => i(t),
                      children: [
                        (0, I.jsx)(`line`, {
                          x1: r.x,
                          y1: r.y,
                          x2: a.x,
                          y2: a.y,
                          stroke: `#1a1510`,
                          strokeWidth: `16`,
                          strokeLinecap: `round`,
                          opacity: 0.55,
                        }),
                        (0, I.jsx)(`line`, {
                          x1: r.x,
                          y1: r.y,
                          x2: a.x,
                          y2: a.y,
                          stroke: `#f3efe6`,
                          strokeWidth: `8`,
                          strokeDasharray: `14 8`,
                          strokeLinecap: `round`,
                        }),
                      ],
                    },
                    `legal-${t}`,
                  );
            }),
          !n &&
            [...d]
              .filter((e) => !u.has(e))
              .map((t) => {
                let n = e.board.edges.find((e) => e.id === t);
                if (!n) return null;
                let r = h.get(n.a),
                  a = h.get(n.b);
                return !r || !a
                  ? null
                  : (0, I.jsx)(
                      `line`,
                      {
                        x1: r.x,
                        y1: r.y,
                        x2: a.x,
                        y2: a.y,
                        stroke: `#9ed2dc`,
                        strokeWidth: `14`,
                        strokeLinecap: `round`,
                        strokeDasharray: `10 9`,
                        opacity: 0.8,
                        className: `cursor-pointer`,
                        onClick: () => i(t),
                      },
                      `legal-ship-${t}`,
                    );
              }),
          f &&
            e.pirateHexId &&
            e.board.edges
              .filter(
                (t) =>
                  t.water && !t.ship && !t.road && t.hexIds.includes(e.pirateHexId) && !d.has(t.id),
              )
              .map((e) => {
                let t = h.get(e.a),
                  n = h.get(e.b);
                return !t || !n
                  ? null
                  : (0, I.jsx)(
                      `line`,
                      {
                        x1: t.x,
                        y1: t.y,
                        x2: n.x,
                        y2: n.y,
                        stroke: `#b42318`,
                        strokeWidth: `8`,
                        strokeDasharray: `6 8`,
                        strokeLinecap: `round`,
                        opacity: 0.85,
                        pointerEvents: `none`,
                        children: (0, I.jsx)(`title`, { children: i(`ui.pirateBlocks`) }),
                      },
                      `pirate-block-${e.id}`,
                    );
              }),
          ee &&
            (() => {
              let t = h.get(ee.target);
              return t
                ? (0, I.jsxs)(
                    `g`,
                    {
                      pointerEvents: `none`,
                      children: [
                        (0, I.jsx)(`circle`, {
                          cx: t.x,
                          cy: t.y,
                          r: `22`,
                          fill: `none`,
                          stroke: `#e6c27a`,
                          strokeWidth: `3`,
                          strokeDasharray: `5 4`,
                        }),
                        (0, I.jsx)(`title`, { children: xi(e, e.currentPlayer) }),
                      ],
                    },
                    `plan-${ee.target}`,
                  )
                : null;
            })(),
          e.board.hexes
            .filter((t) => t.id === e.robberHexId)
            .map((e) => {
              let t = br(e.q, e.r);
              return (0, I.jsx)(Xa, { x: t.x, y: t.y }, `robber`);
            }),
          f &&
            e.board.hexes
              .filter((t) => t.id === e.pirateHexId)
              .map((e) => {
                let t = br(e.q, e.r);
                return (0, I.jsx)(Yn, { x: t.x, y: t.y, pulse: p }, `pirate`);
              }),
          e.board.vertices.map((t) => {
            let i = l.has(t.id);
            if (t.building) {
              let a = H[e.players[t.building.player]?.colorIndex ?? 0] ?? H[0];
              return (0, I.jsx)(
                `g`,
                {
                  className: i ? `cursor-pointer` : void 0,
                  onClick: () => i && !n && r(t.id),
                  children: (0, I.jsx)(Ya, {
                    x: t.x,
                    y: t.y,
                    fill: a.fill,
                    stroke: a.stroke,
                    city: t.building.type === `city`,
                  }),
                },
                t.id,
              );
            }
            return !i || n
              ? null
              : (0, I.jsxs)(
                  `g`,
                  {
                    className: `cursor-pointer`,
                    onClick: () => r(t.id),
                    onPointerEnter: () => c(t.id),
                    onPointerLeave: () => c((e) => (e === t.id ? null : e)),
                    children: [
                      (0, I.jsx)(`title`, { children: bi(e, t.id) }),
                      (0, I.jsx)(`circle`, {
                        cx: t.x,
                        cy: t.y,
                        r: `16`,
                        fill: `#f3efe6`,
                        opacity: 0.2,
                      }),
                      (0, I.jsx)(`circle`, {
                        cx: t.x,
                        cy: t.y,
                        r: `9`,
                        fill: `#f3efe6`,
                        stroke: `#14110e`,
                        strokeWidth: `2.5`,
                        className: `origin-center`,
                        children: (0, I.jsx)(`animate`, {
                          attributeName: `opacity`,
                          values: `0.7;1;0.7`,
                          dur: `1.6s`,
                          repeatCount: `indefinite`,
                        }),
                      }),
                    ],
                  },
                  t.id,
                );
          }),
          e.board.vertices
            .filter((e) => e.port)
            .map((e) =>
              (0, I.jsx)(
                `circle`,
                {
                  cx: e.x,
                  cy: e.y,
                  r: `11`,
                  fill: `none`,
                  stroke: `#e6c27a`,
                  strokeWidth: `2`,
                  pointerEvents: `none`,
                  children: (0, I.jsx)(`title`, {
                    children: `${i(`ui.portNote`)} ${e.port.kind === `generic` ? `3:1` : `2:1`}`,
                  }),
                },
                `port-node-${e.id}`,
              ),
            ),
        ],
      }),
      s &&
        (0, I.jsx)(`div`, {
          className: `pointer-events-none absolute bottom-2 left-1/2 z-10 max-w-[min(28rem,calc(100%-1rem))] -translate-x-1/2 rounded-[var(--radius-md)] border border-border bg-surface/95 px-3 py-1.5 text-center text-xs shadow-panel`,
          children: bi(e, s),
        }),
    ],
  });
}
function Qa({ compact: e = !1 }) {
  return (0, I.jsx)(an, { compact: e });
}
function $a({ title: e, children: t, onClose: n, dock: r, footer: i }) {
  let a = R(),
    o = (0, I.jsxs)(`div`, {
      className: r
        ? `pointer-events-auto flex max-h-[48dvh] w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface/95 p-4 shadow-panel sm:max-h-[calc(100dvh-5rem)] sm:w-[22rem]`
        : `relative flex max-h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[var(--radius-xl)] border border-border bg-surface p-5 shadow-panel sm:rounded-[var(--radius-xl)]`,
      children: [
        (0, I.jsxs)(`div`, {
          className: `mb-3 flex shrink-0 items-start justify-between gap-3`,
          children: [
            (0, I.jsx)(`h2`, {
              className: `font-display text-xl font-semibold tracking-tight`,
              children: e,
            }),
            n &&
              (0, I.jsx)(`button`, {
                type: `button`,
                className: `grid size-10 place-items-center rounded-[var(--radius-sm)] text-muted hover:text-fg`,
                onClick: n,
                "aria-label": a(`ui.close`),
                children: (0, I.jsx)(fr, { className: `size-5` }),
              }),
          ],
        }),
        (0, I.jsx)(`div`, { className: `min-h-0 flex-1 overflow-y-auto`, children: t }),
        i &&
          (0, I.jsx)(`div`, {
            className: `mt-3 shrink-0 border-t border-border pt-3`,
            children: i,
          }),
      ],
    });
  return r
    ? (0, I.jsx)(`div`, {
        className: `pointer-events-none fixed inset-x-0 bottom-0 z-40 p-3 sm:inset-y-0 sm:left-auto sm:flex sm:items-start sm:p-4 sm:pt-16 lg:right-80`,
        children: o,
      })
    : (0, I.jsxs)(`div`, {
        className: `fixed inset-0 z-50 flex items-end justify-center sm:items-center`,
        children: [
          (0, I.jsx)(`button`, {
            type: `button`,
            className: `absolute inset-0 bg-bg/70`,
            "aria-label": a(`ui.close`),
            onClick: n,
          }),
          o,
        ],
      });
}
function eo({ onClose: e, sea: t }) {
  let n = R();
  return (0, I.jsxs)($a, {
    title: n(`rules.title`),
    onClose: e,
    children: [
      (0, I.jsxs)(`div`, {
        className: `max-h-[60dvh] space-y-3 overflow-auto text-sm leading-relaxed text-muted`,
        children: [
          (0, I.jsxs)(`div`, {
            className: `rounded-[var(--radius-md)] bg-surface-2 px-3 py-2 text-sm`,
            children: [
              (0, I.jsx)(`p`, {
                className: `text-xs font-medium tracking-[0.14em] text-fg uppercase`,
                children: n(`ui.costs`),
              }),
              (0, I.jsx)(`ul`, {
                className: `mt-2 space-y-1`,
                children: [
                  [`road`, `ui.road`],
                  [`settlement`, `ui.settle`],
                  [`city`, `ui.city`],
                  [`dev`, `ui.card`],
                  ...(t ? [[`ship`, `ui.ship`]] : []),
                ].map(([e, t]) =>
                  (0, I.jsxs)(
                    `li`,
                    {
                      className: `flex justify-between gap-3`,
                      children: [
                        (0, I.jsx)(`span`, { className: `text-fg`, children: n(t) }),
                        (0, I.jsx)(`span`, {
                          children: V.filter((t) => U[e]?.[t])
                            .map((t) => `${U[e][t]} ${q[t].toLowerCase()}`)
                            .join(`, `),
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              (0, I.jsx)(`p`, { className: `mt-2`, children: n(`ui.odds`) }),
              (0, I.jsx)(`p`, { children: n(`ui.portNote`) }),
            ],
          }),
          (0, I.jsx)(`p`, { children: n(`rules.p1`) }),
          (0, I.jsx)(`p`, { children: n(`rules.p2`) }),
          (0, I.jsx)(`p`, { children: n(`rules.p3`) }),
          (0, I.jsx)(`p`, { children: n(`rules.p4`) }),
          (0, I.jsx)(`p`, { children: n(`rules.p5`) }),
          (0, I.jsxs)(`div`, {
            className: `space-y-2 rounded-[var(--radius-md)] border border-border px-3 py-2`,
            children: [
              (0, I.jsx)(`p`, {
                className: `text-xs font-medium tracking-[0.14em] text-fg uppercase`,
                children: n(`rules.seaTitle`),
              }),
              (0, I.jsx)(`p`, { children: n(`rules.sea1`) }),
              (0, I.jsx)(`p`, { children: n(`rules.sea2`) }),
              (0, I.jsx)(`p`, { children: n(`rules.sea3`) }),
              (0, I.jsx)(`p`, { children: n(`rules.sea4`) }),
            ],
          }),
          (0, I.jsxs)(`div`, {
            className: `space-y-2 rounded-[var(--radius-md)] border border-border px-3 py-2`,
            children: [
              (0, I.jsx)(`p`, {
                className: `text-xs font-medium tracking-[0.14em] text-fg uppercase`,
                children: n(`rules.nordicTitle`),
              }),
              (0, I.jsx)(`p`, { children: n(`rules.nordic1`) }),
              (0, I.jsx)(`p`, { children: n(`rules.nordic2`) }),
              (0, I.jsx)(`p`, { children: n(`rules.nordic3`) }),
            ],
          }),
          (0, I.jsxs)(`p`, {
            children: [
              n(`rules.api`),
              ` `,
              (0, I.jsx)(`a`, { href: `/api/docs`, className: `underline`, children: `/api/docs` }),
            ],
          }),
        ],
      }),
      (0, I.jsxs)(`div`, {
        className: `mt-4 flex items-center justify-between gap-3 border-t border-border pt-3`,
        children: [
          (0, I.jsx)(`span`, { className: `text-xs text-muted`, children: n(`start.language`) }),
          (0, I.jsx)(Qa, { compact: !0 }),
        ],
      }),
    ],
  });
}
function to({ state: e, playerId: t, onConfirm: n }) {
  let r = R(),
    i = e.players[t],
    a = Math.floor(W(i.resources) / 2),
    [o, s] = (0, D.useState)(Fr),
    c = W(o);
  return (0, I.jsxs)($a, {
    title: r(`ui.discardTitle`, { name: i.name, n: a }),
    children: [
      (0, I.jsx)(`p`, {
        className: `mb-4 text-sm text-muted`,
        children: r(`ui.discardHint`, { n: a }),
      }),
      (0, I.jsx)(`div`, {
        className: `space-y-2`,
        children: V.map((e) =>
          (0, I.jsxs)(
            `div`,
            {
              className: `flex items-center gap-3`,
              children: [
                (0, I.jsx)(Wa, { resource: e }),
                (0, I.jsx)(`span`, { className: `flex-1 text-sm`, children: q[e] }),
                (0, I.jsx)(`span`, {
                  className: `w-8 text-right text-sm tabular-nums text-muted`,
                  children: i.resources[e],
                }),
                (0, I.jsxs)(`div`, {
                  className: `flex items-center gap-1`,
                  children: [
                    (0, I.jsx)(B, {
                      type: `button`,
                      size: `icon`,
                      variant: `secondary`,
                      className: `size-10`,
                      disabled: o[e] <= 0,
                      onClick: () => s((t) => ({ ...t, [e]: t[e] - 1 })),
                      children: `−`,
                    }),
                    (0, I.jsx)(`span`, {
                      className: `w-6 text-center text-sm tabular-nums`,
                      children: o[e],
                    }),
                    (0, I.jsx)(B, {
                      type: `button`,
                      size: `icon`,
                      variant: `secondary`,
                      className: `size-10`,
                      disabled: o[e] >= i.resources[e] || c >= a,
                      onClick: () => s((t) => ({ ...t, [e]: t[e] + 1 })),
                      children: `+`,
                    }),
                  ],
                }),
              ],
            },
            e,
          ),
        ),
      }),
      (0, I.jsx)(B, {
        type: `button`,
        className: `mt-5 w-full`,
        disabled: c !== a,
        onClick: () => n(o),
        children: r(`ui.discardBtn`, { chosen: c, need: a }),
      }),
    ],
  });
}
function no({ state: e, playerId: t, onConfirm: n }) {
  let r = R(),
    i = e.players[t],
    a = Un(e),
    [o, s] = (0, D.useState)(Fr),
    c = W(o);
  return (0, I.jsxs)($a, {
    title: r(`ui.goldTitle`, { name: i.name, n: a }),
    children: [
      (0, I.jsx)(`p`, {
        className: `mb-4 text-sm text-muted`,
        children: r(`ui.goldHint`, { n: a }),
      }),
      (0, I.jsx)(`div`, {
        className: `space-y-2`,
        children: V.map((t) =>
          (0, I.jsxs)(
            `div`,
            {
              className: `flex items-center gap-3`,
              children: [
                (0, I.jsx)(Wa, { resource: t }),
                (0, I.jsx)(`span`, { className: `flex-1 text-sm`, children: q[t] }),
                (0, I.jsx)(`span`, {
                  className: `w-8 text-right text-sm tabular-nums text-muted`,
                  children: i.resources[t],
                }),
                (0, I.jsxs)(`div`, {
                  className: `flex items-center gap-1`,
                  children: [
                    (0, I.jsx)(B, {
                      type: `button`,
                      size: `icon`,
                      variant: `secondary`,
                      className: `size-10`,
                      disabled: o[t] <= 0,
                      onClick: () => s((e) => ({ ...e, [t]: e[t] - 1 })),
                      children: `−`,
                    }),
                    (0, I.jsx)(`span`, {
                      className: `w-6 text-center text-sm tabular-nums`,
                      children: o[t],
                    }),
                    (0, I.jsx)(B, {
                      type: `button`,
                      size: `icon`,
                      variant: `secondary`,
                      className: `size-10`,
                      disabled: o[t] >= e.bank[t] || c >= a,
                      onClick: () => s((e) => ({ ...e, [t]: e[t] + 1 })),
                      children: `+`,
                    }),
                  ],
                }),
              ],
            },
            t,
          ),
        ),
      }),
      (0, I.jsx)(B, {
        type: `button`,
        className: `mt-5 w-full`,
        disabled: c !== a,
        onClick: () => n(o),
        children: r(`ui.goldBtn`, { chosen: c, need: a }),
      }),
    ],
  });
}
function ro({ label: e, resources: t, next: n, total: r }) {
  let i = R();
  return (0, I.jsxs)(`div`, {
    children: [
      (0, I.jsxs)(`div`, {
        className: `mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1`,
        children: [
          (0, I.jsx)(`p`, {
            className: `text-xs font-medium tracking-wide text-muted uppercase`,
            children: e,
          }),
          (0, I.jsx)(`p`, {
            className: `text-xs tabular-nums text-muted`,
            children: n
              ? (0, I.jsxs)(I.Fragment, {
                  children: [
                    (0, I.jsx)(`span`, {
                      className: `mr-2 tracking-wide uppercase`,
                      children: i(`ui.nowThen`),
                    }),
                    r,
                  ],
                })
              : r,
          }),
        ],
      }),
      (0, I.jsx)(`div`, {
        className: `grid grid-cols-5 gap-1`,
        children: V.map((e) => {
          let r = t[e] ?? 0,
            i = n ? (n[e] ?? 0) : r,
            a = !!n && i !== r;
          return (0, I.jsxs)(
            `div`,
            {
              className: `flex flex-col items-center gap-0.5 rounded-[var(--radius-sm)] bg-surface-2 py-1.5`,
              title: q[e],
              children: [
                (0, I.jsx)(Wa, { resource: e, size: `sm` }),
                (0, I.jsx)(`span`, {
                  className: pr(
                    `font-medium tabular-nums`,
                    a ? `text-xs` : `text-sm`,
                    a && i < 0 && `text-danger`,
                  ),
                  children: a ? `${r}→${i}` : `${r}`,
                }),
              ],
            },
            e,
          );
        }),
      }),
    ],
  });
}
function io({ state: e, playerId: t, onBank: n, onOffer: r, onClose: i }) {
  let a = R(),
    o = e.players[t],
    [s, c] = (0, D.useState)(`bank`),
    [l, u] = (0, D.useState)(`wood`),
    [d, f] = (0, D.useState)(`brick`),
    [p, m] = (0, D.useState)(
      e.players.filter((e) => e.id !== t).length > 1
        ? -1
        : (e.players.find((e) => e.id !== t)?.id ?? 0),
    ),
    [h, g] = (0, D.useState)(Fr),
    [_, ee] = (0, D.useState)(Fr),
    v = Zr(e, t, l);
  return (0, I.jsxs)($a, {
    title: a(`ui.tradeTitle`),
    onClose: i,
    dock: !0,
    children: [
      (0, I.jsx)(ro, {
        label: a(`ui.youHave`),
        resources: o.resources,
        total: String(W(o.resources)),
      }),
      (0, I.jsx)(`div`, {
        className: `mt-4 mb-4 grid grid-cols-2 gap-1 rounded-[var(--radius-md)] bg-surface-2 p-1`,
        children: [`bank`, `player`].map((e) =>
          (0, I.jsx)(
            `button`,
            {
              type: `button`,
              className: pr(
                `h-10 rounded-[var(--radius-sm)] text-sm font-medium`,
                s === e ? `bg-surface text-fg` : `text-muted`,
              ),
              onClick: () => c(e),
              children: a(e === `bank` ? `ui.bank` : `ui.players`),
            },
            e,
          ),
        ),
      }),
      s === `bank`
        ? (0, I.jsxs)(`div`, {
            className: `space-y-4`,
            children: [
              (0, I.jsx)(`p`, {
                className: `text-sm text-muted`,
                children: a(`ui.rate`, { resource: q[l].toLowerCase(), rate: v }),
              }),
              (0, I.jsx)(ao, { label: a(`ui.give`), value: l, onChange: u }),
              (0, I.jsx)(ao, { label: a(`ui.get`), value: d, onChange: f }),
            ],
          })
        : (0, I.jsxs)(`div`, {
            className: `space-y-3`,
            children: [
              (0, I.jsxs)(`label`, {
                className: `block text-sm text-muted`,
                children: [
                  a(`ui.to`),
                  (0, I.jsx)(`select`, {
                    className: `mt-1 h-11 w-full rounded-[var(--radius-sm)] border border-border bg-surface-2 px-3 text-fg`,
                    value: String(p),
                    onChange: (e) => m(Number(e.target.value)),
                    children: [
                      e.players.filter((e) => e.id !== t).length > 1 &&
                        (0, I.jsx)(`option`, { value: `-1`, children: a(`ui.toAll`) }, `all`),
                      ...e.players
                        .filter((e) => e.id !== t)
                        .map((e) =>
                          (0, I.jsx)(`option`, { value: String(e.id), children: e.name }, e.id),
                        ),
                    ],
                  }),
                ],
              }),
              (0, I.jsx)(`p`, { className: `text-xs text-muted`, children: a(`ui.youGive`) }),
              (0, I.jsx)(oo, { bank: h, max: o.resources, onChange: g }),
              (0, I.jsx)(`p`, { className: `text-xs text-muted`, children: a(`ui.youWant`) }),
              (0, I.jsx)(oo, { bank: _, onChange: ee }),
            ],
          }),
    ],
    footer:
      s === `bank`
        ? (0, I.jsxs)(`div`, {
            className: `space-y-2`,
            children: [
              (0, I.jsx)(`p`, {
                className: `text-sm`,
                children: a(`ui.haveOf`, {
                  have: o.resources[l],
                  need: v,
                  resource: q[l].toLowerCase(),
                }),
              }),
              (0, I.jsx)(B, {
                type: `button`,
                className: `w-full`,
                disabled: l === d || o.resources[l] < v,
                onClick: () => n(l, d),
                children: a(`ui.swap`, {
                  rate: v,
                  give: q[l].toLowerCase(),
                  get: q[d].toLowerCase(),
                }),
              }),
            ],
          })
        : (0, I.jsx)(B, {
            type: `button`,
            className: `w-full`,
            disabled: W(h) === 0 || W(_) === 0,
            onClick: () => r(p, h, _),
            children: a(`ui.send`),
          }),
  });
}
function ao({ label: e, value: t, onChange: n }) {
  return (0, I.jsxs)(`div`, {
    children: [
      (0, I.jsx)(`p`, { className: `mb-2 text-xs text-muted`, children: e }),
      (0, I.jsx)(`div`, {
        className: `grid grid-cols-5 gap-1`,
        children: V.map((e) =>
          (0, I.jsx)(
            `button`,
            {
              type: `button`,
              onClick: () => n(e),
              className: pr(
                `grid place-items-center rounded-[var(--radius-sm)] p-1 ring-1`,
                t === e ? `ring-accent` : `ring-border`,
              ),
              "aria-label": q[e],
              children: (0, I.jsx)(Wa, { resource: e, size: `sm` }),
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function oo({ bank: e, max: t, onChange: n }) {
  return (0, I.jsx)(`div`, {
    className: `space-y-1`,
    children: V.map((r) =>
      (0, I.jsxs)(
        `div`,
        {
          className: `flex items-center gap-2`,
          children: [
            (0, I.jsx)(Wa, { resource: r, size: `sm` }),
            (0, I.jsx)(`span`, {
              className: `flex-1 text-xs`,
              children: t ? `${q[r]} (${t[r]})` : q[r],
            }),
            (0, I.jsx)(B, {
              type: `button`,
              size: `icon`,
              variant: `secondary`,
              className: `size-9`,
              disabled: e[r] <= 0,
              onClick: () => n({ ...e, [r]: e[r] - 1 }),
              children: `−`,
            }),
            (0, I.jsx)(`span`, {
              className: `w-5 text-center text-sm tabular-nums`,
              children: e[r],
            }),
            (0, I.jsx)(B, {
              type: `button`,
              size: `icon`,
              variant: `secondary`,
              className: `size-9`,
              disabled: t ? e[r] >= t[r] : !1,
              onClick: () => n({ ...e, [r]: e[r] + 1 }),
              children: `+`,
            }),
          ],
        },
        r,
      ),
    ),
  });
}
function so({ state: e, viewerId: t, onRespond: n, onCancel: r }) {
  let i = R(),
    a = e.tradeOffer;
  if (!a) return null;
  let o = wi(e),
    s = e.players[a.from],
    c = o
      .map((t) => e.players[t]?.name)
      .filter(Boolean)
      .join(`, `),
    l = V.filter((e) => a.give[e] > 0)
      .map((e) => `${a.give[e]} ${q[e].toLowerCase()}`)
      .join(`, `),
    u = V.filter((e) => a.want[e] > 0)
      .map((e) => `${a.want[e]} ${q[e].toLowerCase()}`)
      .join(`, `),
    d = o.length > 1;
  return (0, I.jsxs)(`div`, {
    className: `mx-3 mt-1 rounded-[var(--radius-md)] border border-accent/50 bg-surface px-3 py-2 text-sm shadow-panel`,
    "data-testid": `trade-banner`,
    children: [
      (0, I.jsx)(`p`, {
        children: i(d ? `ui.tradeBannerAll` : `ui.tradeBanner`, {
          from: s?.name ?? ``,
          to: c,
          give: l || `—`,
          want: u || `—`,
        }),
      }),
      t === a.from &&
        (0, I.jsx)(`p`, {
          className: `mt-1 text-xs text-muted`,
          children: i(`ui.tradeWaiting`, { name: c }),
        }),
      o.includes(t) &&
        (0, I.jsxs)(`div`, {
          className: `mt-2 flex gap-2`,
          children: [
            (0, I.jsx)(B, {
              type: `button`,
              size: `sm`,
              variant: `secondary`,
              onClick: () => n(!1),
              children: i(`ui.decline`),
            }),
            (0, I.jsx)(B, {
              type: `button`,
              size: `sm`,
              onClick: () => n(!0),
              children: i(`ui.accept`),
            }),
          ],
        }),
      t === a.from &&
        (0, I.jsx)(B, {
          type: `button`,
          size: `sm`,
          variant: `secondary`,
          className: `mt-2`,
          onClick: r,
          children: i(`ui.retract`),
        }),
    ],
  });
}
function co({ state: e, viewerId: t, onRespond: n }) {
  let r = R(),
    i = e.tradeOffer,
    a = e.players[i.from],
    o = e.players[t],
    s = o?.resources ?? Fr(),
    c = Fr();
  for (let e of V) c[e] = (s[e] ?? 0) - (i.want[e] ?? 0) + (i.give[e] ?? 0);
  let l = o ? G(o.resources, i.want) : !1,
    u = W(s),
    d = W(c);
  return (0, I.jsxs)($a, {
    title: r(`ui.wantsTrade`, { name: a.name }),
    dock: !0,
    children: [
      (0, I.jsxs)(`p`, {
        className: `mb-3 flex items-center gap-2 text-sm text-muted`,
        children: [
          (0, I.jsx)(`span`, {
            className: `size-3 shrink-0 rounded-full`,
            style: { background: (H[a.colorIndex] ?? H[0]).fill },
          }),
          r(`ui.theirCards`, { name: a.name, n: W(a.resources) }),
        ],
      }),
      (0, I.jsx)(ro, {
        label: r(`ui.youHave`),
        resources: s,
        next: c,
        total: u === d ? String(u) : `${u} → ${d}`,
      }),
      (0, I.jsx)(`p`, {
        className: `mt-3 mb-2 text-xs font-medium tracking-wide text-muted uppercase`,
        children: r(`ui.youGet`),
      }),
      (0, I.jsx)(lo, { bank: i.give }),
      (0, I.jsx)(`p`, {
        className: `mt-3 mb-2 text-xs font-medium tracking-wide text-muted uppercase`,
        children: r(`ui.youGive`),
      }),
      (0, I.jsx)(lo, { bank: i.want, have: s }),
      !l && (0, I.jsx)(`p`, { className: `mt-3 text-sm text-muted`, children: r(`ui.cantAfford`) }),
      (0, I.jsxs)(`div`, {
        className: `mt-5 grid grid-cols-2 gap-2`,
        children: [
          (0, I.jsx)(B, {
            type: `button`,
            variant: `secondary`,
            onClick: () => n(!1),
            children: r(`ui.decline`),
          }),
          (0, I.jsx)(B, {
            type: `button`,
            disabled: !l,
            onClick: () => n(!0),
            children: r(`ui.accept`),
          }),
        ],
      }),
    ],
  });
}
function lo({ bank: e, have: t }) {
  let n = R(),
    r = V.filter((t) => e[t] > 0);
  return r.length === 0
    ? (0, I.jsx)(`p`, { className: `text-sm text-muted`, children: n(`ui.nothing`) })
    : (0, I.jsx)(`ul`, {
        className: `flex flex-wrap gap-2`,
        children: r.map((r) => {
          let i = t ? (t[r] ?? 0) : null,
            a = i != null && i < e[r];
          return (0, I.jsxs)(
            `li`,
            {
              className: pr(
                `inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-surface-2 px-2 py-1.5`,
                a && `ring-1 ring-danger`,
              ),
              children: [
                (0, I.jsx)(Wa, { resource: r, size: `sm` }),
                (0, I.jsxs)(`span`, {
                  className: `text-sm`,
                  children: [
                    e[r],
                    ` `,
                    q[r].toLowerCase(),
                    i != null &&
                      (0, I.jsx)(`span`, {
                        className: pr(`ml-1.5 text-xs`, a ? `text-danger` : `text-muted`),
                        children: n(`ui.youHold`, { n: i }),
                      }),
                  ],
                }),
              ],
            },
            r,
          );
        }),
      });
}
function uo({ title: e, count: t, onPick: n, onClose: r }) {
  let i = R(),
    [a, o] = (0, D.useState)([]);
  return (0, I.jsxs)($a, {
    title: e,
    onClose: r,
    children: [
      (0, I.jsx)(`p`, {
        className: `mb-3 text-sm text-muted`,
        children: t === 2 ? i(`ui.pickTwo`, { n: a.length }) : i(`ui.pickOne`),
      }),
      (0, I.jsx)(`div`, {
        className: `grid grid-cols-5 gap-2`,
        children: V.map((e) =>
          (0, I.jsxs)(
            `button`,
            {
              type: `button`,
              className: pr(
                `grid place-items-center rounded-[var(--radius-md)] p-2 ring-1 ring-border hover:ring-accent`,
              ),
              onClick: () => {
                let r = [...a, e];
                r.length >= t ? n(r[0], r[t - 1] ?? r[0]) : o(r);
              },
              children: [
                (0, I.jsx)(Wa, { resource: e }),
                (0, I.jsx)(`span`, { className: `mt-1 text-xs text-muted`, children: q[e] }),
              ],
            },
            e,
          ),
        ),
      }),
    ],
  });
}
function fo({ state: e, victims: t, onPick: n }) {
  let r = R();
  return (0, I.jsx)($a, {
    title: r(`ui.stealTitle`),
    children: (0, I.jsx)(`div`, {
      className: `space-y-2`,
      children: t.map((t) => {
        let i = e.players[t];
        return i
          ? (0, I.jsxs)(
              B,
              {
                type: `button`,
                variant: `secondary`,
                className: `w-full justify-start`,
                onClick: () => n(t),
                children: [
                  (0, I.jsx)(`span`, {
                    className: `size-3 rounded-full`,
                    style: { background: (H[i.colorIndex] ?? H[0]).fill },
                  }),
                  i.name,
                  (0, I.jsx)(`span`, {
                    className: `ml-auto text-muted`,
                    children: r(`ui.stealCards`, { n: W(i.resources) }),
                  }),
                ],
              },
              t,
            )
          : null;
      }),
    }),
  });
}
function po({ state: e, onMenu: t }) {
  let n = R(),
    r = e.players[e.winnerId ?? 0] ?? e.players[0],
    i = (0, D.useMemo)(() => e.players.slice().sort((t, n) => $r(e, n.id) - $r(e, t.id)), [e]);
  return r
    ? (0, I.jsxs)($a, {
        title: n(`ui.winTitle`, { name: r.name }),
        children: [
          (0, I.jsx)(`p`, {
            className: `mb-4 text-sm text-muted`,
            children: n(`ui.winBody`, { name: r.name, n: $r(e, r.id) }),
          }),
          (0, I.jsx)(`ol`, {
            className: `mb-5 space-y-2`,
            children: i.map((t) =>
              (0, I.jsxs)(
                `li`,
                {
                  className: `flex items-center gap-3 text-sm`,
                  children: [
                    (0, I.jsx)(`span`, {
                      className: `size-3 rounded-full`,
                      style: { background: (H[t.colorIndex] ?? H[0]).fill },
                    }),
                    (0, I.jsx)(`span`, { className: `flex-1`, children: t.name }),
                    (0, I.jsxs)(`span`, {
                      className: `tabular-nums text-muted`,
                      children: [$r(e, t.id), ` `, n(`ui.vp`)],
                    }),
                  ],
                },
                t.id,
              ),
            ),
          }),
          (0, I.jsx)(B, {
            type: `button`,
            className: `w-full`,
            onClick: t,
            children: n(`ui.backMenu`),
          }),
        ],
      })
    : null;
}
function mo({ onCancel: e, onConfirm: t }) {
  let n = R();
  return (0, I.jsxs)($a, {
    title: n(`exit.title`),
    onClose: e,
    children: [
      (0, I.jsx)(`p`, { className: `mb-5 text-sm text-muted`, children: n(`exit.body`) }),
      (0, I.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-2`,
        children: [
          (0, I.jsx)(B, {
            type: `button`,
            variant: `secondary`,
            onClick: e,
            children: n(`exit.cancel`),
          }),
          (0, I.jsx)(B, { type: `button`, onClick: t, children: n(`exit.confirm`) }),
        ],
      }),
    ],
  });
}
function ho({ onStart: e, onContinue: t, onRules: n, onInvite: r, musicOff: i, onMusic: a }) {
  let o = R(),
    s = $t((e) => e.locale),
    [c, l] = (0, D.useState)(() => {
      let e = en();
      return [
        { name: ``, isAi: !1, colorIndex: 0 },
        { name: e[0], isAi: !0, colorIndex: 1 },
        { name: e[1], isAi: !0, colorIndex: 2 },
      ];
    }),
    [u, d] = (0, D.useState)(!1),
    [f, p] = (0, D.useState)(!1),
    [m, h] = (0, D.useState)(`island`);
  (0, D.useEffect)(() => {
    d(ka());
  }, []),
    (0, D.useEffect)(() => {
      let e = en(s),
        t = tn(),
        n = nn(),
        r = rn();
      l((i) => {
        let a = 0;
        return i.map((i, s) => {
          if (!i.isAi && (i.name === `` || t.has(i.name) || n.has(i.name)))
            return { ...i, name: o(`start.playerN`, { n: s + 1 }) };
          if (i.isAi && (r.has(i.name) || i.name === ``)) {
            let t = e[a] ?? o(`start.computer`);
            return (a += 1), { ...i, name: t };
          }
          return i.isAi && (a += 1), i;
        });
      });
    }, [s, o]);
  let g = new Set(c.map((e) => e.colorIndex));
  function _(e, t) {
    l((n) => n.map((n, r) => (r === e ? { ...n, ...t } : n)));
  }
  return (0, I.jsxs)(`div`, {
    className: `relative flex min-h-dvh flex-col overflow-y-auto bg-bg text-fg`,
    children: [
      (0, I.jsx)(`img`, {
        src: `/assets/hero-island.jpg`,
        alt: ``,
        className: `absolute inset-0 h-full w-full object-cover`,
      }),
      (0, I.jsx)(`div`, {
        className: `absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/70 to-bg`,
      }),
      (0, I.jsxs)(`div`, {
        className: `relative mx-auto my-auto flex w-full max-w-lg flex-col gap-6 px-5 py-8`,
        children: [
          (0, I.jsxs)(`header`, {
            className: `space-y-2`,
            children: [
              (0, I.jsxs)(`div`, {
                className: `flex items-center justify-between gap-3`,
                children: [
                  (0, I.jsx)(`p`, {
                    className: `text-xs font-medium tracking-[0.22em] text-accent uppercase`,
                    children: o(`start.kicker`),
                  }),
                  (0, I.jsxs)(`div`, {
                    className: `flex items-center gap-1`,
                    children: [
                      (0, I.jsx)(bo, {
                        off: i,
                        onClick: a,
                        label: o(i ? `ui.musicOn` : `ui.musicOff`),
                      }),
                      (0, I.jsx)(Qa, { compact: !0 }),
                    ],
                  }),
                ],
              }),
              (0, I.jsx)(`h1`, {
                className: `font-display text-5xl font-semibold tracking-[-0.03em] text-fg sm:text-6xl`,
                children: `Havn`,
              }),
              (0, I.jsx)(`p`, {
                className: `max-w-sm text-base leading-relaxed text-muted`,
                children: o(`start.blurb`),
              }),
            ],
          }),
          (0, I.jsxs)(`section`, {
            className: `rounded-[var(--radius-xl)] border border-border bg-surface/90 p-4 shadow-panel`,
            children: [
              (0, I.jsxs)(`div`, {
                className: `mb-3 flex items-center justify-between`,
                children: [
                  (0, I.jsx)(`h2`, {
                    className: `text-sm font-medium text-muted`,
                    children: o(`start.players`),
                  }),
                  (0, I.jsx)(`div`, {
                    className: `flex gap-2`,
                    children: (0, I.jsxs)(B, {
                      type: `button`,
                      size: `sm`,
                      variant: `secondary`,
                      "data-testid": `add-player`,
                      disabled: c.length >= 5,
                      onClick: () => {
                        let e = H.findIndex((e, t) => !g.has(t)),
                          t = en(s);
                        l((n) => [
                          ...n,
                          {
                            name:
                              t[n.filter((e) => e.isAi).length] ??
                              o(`start.playerN`, { n: n.length + 1 }),
                            isAi: !0,
                            colorIndex: e < 0 ? n.length : e,
                          },
                        ]);
                      },
                      children: [(0, I.jsx)(ar, { className: `size-3.5` }), o(`start.add`)],
                    }),
                  }),
                ],
              }),
              (0, I.jsx)(`ul`, {
                className: `space-y-2`,
                children: c.map((e, t) =>
                  (0, I.jsxs)(
                    `li`,
                    {
                      className: `flex items-center gap-2 rounded-[var(--radius-md)] bg-surface-2 p-2`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `size-7 shrink-0 rounded-full ring-2 ring-bg`,
                          style: { background: H[e.colorIndex].fill },
                          "aria-hidden": !0,
                        }),
                        (0, I.jsx)(`input`, {
                          value: e.name,
                          onChange: (e) => _(t, { name: e.target.value }),
                          className: `h-10 min-w-0 flex-1 rounded-[var(--radius-sm)] border border-border bg-surface px-3 text-sm text-fg outline-none focus:ring-2 focus:ring-accent/40`,
                          "aria-label": o(`start.nameAria`, { n: t + 1 }),
                        }),
                        (0, I.jsxs)(`button`, {
                          type: `button`,
                          className: pr(
                            `inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-xs font-medium`,
                            e.isAi
                              ? `border-border text-muted`
                              : `border-border-strong bg-surface text-fg`,
                          ),
                          onClick: () => {
                            let n = !e.isAi,
                              r = en(s),
                              i = c.filter((e) => e.isAi).length;
                            _(t, {
                              isAi: n,
                              name: n
                                ? (r[i] ?? o(`start.computer`))
                                : o(`start.playerN`, { n: t + 1 }),
                            });
                          },
                          children: [
                            e.isAi
                              ? (0, I.jsx)(Zn, { className: `size-3.5` })
                              : (0, I.jsx)(lr, { className: `size-3.5` }),
                            e.isAi ? o(`start.computer`) : o(t === 0 ? `start.you` : `mp.friend`),
                          ],
                        }),
                        c.length > 2 &&
                          (0, I.jsx)(`button`, {
                            type: `button`,
                            className: `grid size-10 place-items-center text-muted hover:text-fg`,
                            onClick: () => l((e) => e.filter((e, n) => n !== t)),
                            "aria-label": o(`start.removeAria`),
                            children: (0, I.jsx)(cr, { className: `size-4` }),
                          }),
                      ],
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
          (0, I.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              (0, I.jsxs)(`button`, {
                type: `button`,
                onClick: () => p((e) => !e),
                "aria-pressed": f,
                className: pr(
                  `flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border px-3 py-2 text-left`,
                  f ? `border-accent bg-surface` : `border-border bg-surface/80`,
                ),
                children: [
                  (0, I.jsxs)(`span`, {
                    children: [
                      (0, I.jsx)(`span`, {
                        className: `block text-sm font-medium text-fg`,
                        children: o(`start.pro`),
                      }),
                      (0, I.jsx)(`span`, {
                        className: `block text-xs text-muted`,
                        children: o(`start.proHint`),
                      }),
                    ],
                  }),
                  (0, I.jsx)(`span`, {
                    className: `shrink-0 text-xs font-medium`,
                    children: o(f ? `start.proOn` : `start.proOff`),
                  }),
                ],
              }),
              (0, I.jsxs)(`div`, {
                className: `rounded-[var(--radius-md)] border border-border bg-surface/80 px-3 py-2`,
                children: [
                  (0, I.jsx)(`p`, {
                    className: `text-sm font-medium text-fg`,
                    children: o(`start.map`),
                  }),
                  (0, I.jsx)(`div`, {
                    className: `mt-2 grid grid-cols-3 gap-1`,
                    role: `group`,
                    "aria-label": o(`start.map`),
                    children: [
                      [`island`, `start.island`, `island-map`],
                      [`sea`, `start.sea`, `sea-mode`],
                      [`nordic`, `start.nordic`, `nordic-map`],
                    ].map(([id, key, testId]) =>
                      (0, I.jsx)(
                        `button`,
                        {
                          type: `button`,
                          "data-testid": testId,
                          "aria-pressed": m === id,
                          onClick: () => h(id),
                          className: pr(
                            `h-10 rounded-[var(--radius-sm)] px-1 text-xs font-medium`,
                            m === id ? `bg-accent text-accent-fg` : `bg-surface-2 text-muted hover:text-fg`,
                          ),
                          children: o(key),
                        },
                        id,
                      ),
                    ),
                  }),
                  (0, I.jsx)(`p`, {
                    className: `mt-2 text-xs leading-relaxed text-muted`,
                    children: o(
                      m === `nordic`
                        ? `start.nordicHint`
                        : m === `sea`
                          ? `start.seaHint`
                          : `start.islandHint`,
                    ),
                  }),
                ],
              }),
(0, I.jsx)(B, {
                type: `button`,
                size: `lg`,
                className: `w-full`,
                "data-testid": `start-game`,
                onClick: () => e(c, f, m),
                children: o(`start.startGame`),
              }),
              r &&
                (0, I.jsxs)(I.Fragment, {
                  children: [
                    (0, I.jsx)(B, {
                      type: `button`,
                      size: `lg`,
                      variant: `secondary`,
                      className: `w-full`,
                      "data-testid": `invite-friend`,
                      onClick: () => r(c, f, m),
                      children: o(`mp.invite`),
                    }),
                    (0, I.jsx)(`p`, {
                      className: `px-1 text-center text-xs leading-relaxed text-muted`,
                      children: o(`mp.inviteHint`),
                    }),
                  ],
                }),
              u &&
                (0, I.jsx)(B, {
                  type: `button`,
                  size: `lg`,
                  variant: `secondary`,
                  className: `w-full`,
                  onClick: t,
                  children: o(`start.continueGame`),
                }),
              (0, I.jsxs)(B, {
                type: `button`,
                variant: `ghost`,
                className: `w-full`,
                onClick: n,
                children: [(0, I.jsx)(ir, { className: `size-4` }), o(`start.how`)],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var go = class extends D.Component {
  state = { err: null };
  static getDerivedStateFromError(e) {
    return { err: e };
  }
  render() {
    return this.state.err
      ? (0, I.jsxs)(`div`, {
          className: `flex min-h-dvh flex-col items-center justify-center gap-4 bg-bg px-6 text-center text-fg`,
          children: [
            (0, I.jsx)(`h1`, {
              className: `font-display text-2xl font-semibold`,
              children: L(`ui.crashedTitle`),
            }),
            (0, I.jsx)(`p`, {
              className: `max-w-sm text-sm text-muted`,
              children: L(`ui.crashedBody`),
            }),
            (0, I.jsx)(B, {
              type: `button`,
              onClick: () => {
                this.setState({ err: null }), this.props.onReset();
              },
              children: L(`ui.continueBtn`),
            }),
          ],
        })
      : this.props.children;
  }
};
function _o() {
  try {
    return localStorage.getItem(`havn-music`) === `0`;
  } catch {
    return !1;
  }
}
function vo(e) {
  try {
    localStorage.setItem(`havn-music`, e ? `0` : `1`);
  } catch {}
}
function yo() {
  let e = (0, D.useRef)(null),
    [t, n] = (0, D.useState)(_o);
  return (
    (0, D.useEffect)(() => {
      let t = new Audio(`/assets/havn-theme.mp3`);
      (t.loop = !0), (t.volume = 0.24), (e.current = t);
      let n = () => {
        window.removeEventListener(`pointerdown`, n),
          window.removeEventListener(`keydown`, n),
          _o() || t.play().catch(() => {});
      };
      return (
        _o() ||
          t.play().catch(() => {
            window.addEventListener(`pointerdown`, n), window.addEventListener(`keydown`, n);
          }),
        () => {
          window.removeEventListener(`pointerdown`, n),
            window.removeEventListener(`keydown`, n),
            t.pause(),
            (e.current = null);
        }
      );
    }, []),
    [
      t,
      (0, D.useCallback)(() => {
        n((t) => {
          let n = !t;
          vo(n);
          let r = e.current;
          return r && (n ? r.pause() : r.play().catch(() => {})), n;
        });
      }, []),
    ]
  );
}
function bo({ off: e, onClick: t, label: n }) {
  return (0, I.jsx)(B, {
    type: `button`,
    size: `icon`,
    variant: `ghost`,
    onClick: t,
    "aria-label": n,
    "aria-pressed": !e,
    children: (0, I.jsxs)(`span`, {
      className: `relative grid place-items-center`,
      children: [
        (0, I.jsx)(ie, { className: e ? `opacity-40` : void 0 }),
        e &&
          (0, I.jsx)(`span`, {
            className: `pointer-events-none absolute h-px w-4 rotate-45 bg-current`,
          }),
      ],
    }),
  });
}
function xo({ onLeaveMatch: e } = {}) {
  let t = Z((e) => e.state),
    n = Z((e) => e.hydrate),
    i = Z((e) => e.start),
    a = Z((e) => e.continueSave),
    o = Z((e) => e.toMenu),
    s = Z((e) => e.dispatch),
    c = Z((e) => e.buildMode),
    l = Z((e) => e.setBuildMode),
    u = Z((e) => e.muted),
    d = Z((e) => e.toggleMute),
    f = Z((e) => e.tickAi),
    p = Z((e) => e.error),
    m = Z((e) => e.matchRole),
    h = Z((e) => e.viewerId),
    g = Z((e) => e.startInvite),
    _ = Z((e) => e.setMatch),
    ee = Z((e) => e.resetMatch),
    v = useNavigate({ from: `/` }),
    y = $t((e) => e.hydrateLocale),
    b = $t((e) => e.ready),
    x = R(),
    [te, C] = (0, D.useState)(null),
    [ne, re] = (0, D.useState)(!1),
    [ie, ae] = (0, D.useState)(null),
    oe = (0, D.useRef)({ key: ``, until: 0 }),
    [w, T] = yo();
  if (
    ((0, D.useEffect)(() => {
      y(), n();
    }, [n, y]),
    (0, D.useEffect)(() => {
      if (!t || t.phase === `gameOver` || !t.players[zr(t)]?.isAi) return;
      let e = t.tradeOffer ? 800 : t.phase === `setup` ? 450 : t.phase === `roll` ? 1400 : 700;
      if (t.lastRoll && t.phase !== `roll`) {
        let n = `${t.currentPlayer}:${t.turnNumber}:${t.lastRoll.d1}:${t.lastRoll.d2}`;
        oe.current.key !== n && (oe.current = { key: n, until: Date.now() + 1800 }),
          (e = Math.max(e, oe.current.until - Date.now()));
      }
      let n = window.setTimeout(() => f(), Math.max(200, e));
      return () => window.clearTimeout(n);
    }, [
      t?.revision,
      t?.phase,
      t?.currentPlayer,
      t?.discardQueue?.join(`,`),
      t?.tradeOffer?.to,
      f,
      t,
    ]),
    (0, D.useEffect)(() => {
      if (!p) return;
      let e = window.setTimeout(() => Z.setState({ error: null }), 2400);
      return () => window.clearTimeout(e);
    }, [p]),
    (0, D.useEffect)(() => {
      function e(e) {
        let t = e.target?.tagName;
        if (t === `INPUT` || t === `TEXTAREA` || t === `SELECT`) return;
        if (e.key === ` ` || e.key === `Spacebar`) {
          let t = Z.getState().state;
          if (!t || t.phase !== `roll`) return;
          let n = t.players[t.currentPlayer];
          if (!n || n.isAi || n.id !== Z.getState().viewerId) return;
          e.preventDefault(), s({ type: `roll` });
          return;
        }
        if (e.key !== `Escape`) return;
        l(null), C(null);
        let n = Z.getState().state;
        n?.tradeOffer &&
          n.tradeOffer.from === n.currentPlayer &&
          !n.players[n.currentPlayer]?.isAi &&
          s({ type: `cancelTrade` });
      }
      return window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e);
    }, [l, s]),
    (0, D.useEffect)(() => {
      let e = t?.log?.[t.log.length - 1];
      if (!e) return;
      ae(e);
      let n = e.id,
        r = window.setTimeout(() => ae((e) => (e?.id === n ? null : e)), 2600);
      return () => window.clearTimeout(r);
    }, [t?.logSeq]),
    !b)
  )
    return (0, I.jsx)(`div`, { className: `min-h-dvh bg-bg` });
  let se = () => {
    e ? e() : (o(), v({ search: {} }));
  };
  if (!t)
    return m === `guest`
      ? (0, I.jsx)(`div`, { className: `relative min-h-dvh bg-bg` })
      : (0, I.jsxs)(I.Fragment, {
          children: [
            (0, I.jsx)(ho, {
              onStart: (e, t, n) => {
                ee(), i({ seats: e, pro: t, mode: n && n !== `island` ? n : void 0 }), v({ search: {} });
              },
              onContinue: () => {
                ee(), a(), v({ search: {} });
              },
              onRules: () => re(!0),
              onInvite: (e, t, n) => {
                let r = g(e, t, n);
                r && v({ search: { match: r } });
              },
              musicOff: w,
              onMusic: T,
            }),
            p &&
              (0, I.jsx)(`div`, {
                className: `pointer-events-none absolute top-16 left-1/2 z-40 -translate-x-1/2 rounded-[var(--radius-md)] border border-border bg-surface px-4 py-2 text-sm shadow-panel`,
                children: p,
              }),
            ne && (0, I.jsx)(eo, { onClose: () => re(!1) }),
          ],
        });
  let ce = zr(t),
    le = t.players[ce] ?? t.players[t.currentPlayer];
  if (!le)
    return (0, I.jsx)(ho, {
      onStart: (e, t, n) => {
        ee(), i({ seats: e, pro: t, mode: n && n !== `island` ? n : void 0 }), v({ search: {} });
      },
      onContinue: () => {
        ee(), a(), v({ search: {} });
      },
      onRules: () => re(!0),
      onInvite: (e, t, n) => {
        let r = g(e, t, n);
        r && v({ search: { match: r } });
      },
      musicOff: w,
      onMusic: T,
    });
  let E, ue, de, O;
  m === `solo`
    ? ((E = le.isAi ? (t.players.find((e) => !e.isAi)?.id ?? le.id) : ce), (ue = !le.isAi))
    : ((E = h), (ue = ce === h && !le.isAi)),
    (de = t.players[E] ?? le),
    (O = t);
  function k(e) {
    if (ue) {
      if (O.phase === `setup` && O.setupNeed === `settlement`) {
        s({ type: `placeSettlement`, vertexId: e });
        return;
      }
      O.phase === `main` && c === `settlement` && s({ type: `placeSettlement`, vertexId: e }),
        O.phase === `main` && c === `city` && s({ type: `placeCity`, vertexId: e });
    }
  }
  function A(e) {
    if (!ue) return;
    if (typeof c == `string` && c.startsWith(`moveShip`)) {
      if (O.phase !== `main`) return;
      if (Fn(O, O.currentPlayer).includes(e)) {
        Z.setState({ error: null }), l(c === `moveShip:${e}` ? `moveShip` : `moveShip:${e}`);
        return;
      }
      if (c === `moveShip`) return;
      let t = c.slice(9);
      if (In(O, O.currentPlayer, t).includes(e)) {
        s({ type: `moveShip`, from: t, to: e });
        return;
      }
      Z.setState({ error: x(`engine.badMove`) });
      return;
    }
    let t = (O.phase === `setup` && O.setupNeed === `road`) || O.phase === `roadBuilding`,
      n = (t || (O.phase === `main` && c === `road`)) && Yr(O, O.currentPlayer).includes(e);
    z(O) &&
    (t || (O.phase === `main` && c === `ship`)) &&
    Pn(O, O.currentPlayer).includes(e) &&
    (!n || c === `ship`)
      ? s({ type: `placeShip`, edgeId: e })
      : n && s({ type: `placeRoad`, edgeId: e });
  }
  function fe(e) {
    if (!ue || O.phase !== `robber`) return;
    let t = ui(O, e, O.currentPlayer);
    if (t.length > 1) {
      C({ kind: `steal`, hexId: e, victims: t });
      return;
    }
    s({ type: `moveRobber`, hexId: e, stealFrom: t[0] ?? null });
  }
  function pe(e) {
    e === `knight`
      ? s({ type: `playKnight` })
      : e === `roads`
        ? s({ type: `playRoads` })
        : e === `plenty`
          ? C({ kind: `plenty` })
          : e === `monopoly` && C({ kind: `monopoly` });
  }
  return (0, I.jsx)(go, {
    onReset: a,
    children: (0, I.jsxs)(`div`, {
      className: `relative flex h-dvh flex-col overflow-hidden bg-bg text-fg`,
      children: [
        (0, I.jsx)(`div`, { className: `pointer-events-none absolute inset-0 havn-felt` }),
        (0, I.jsxs)(`div`, {
          className: `relative flex min-h-0 flex-1 flex-col`,
          children: [
            (0, I.jsxs)(`header`, {
              className: `flex items-center gap-1 px-3 pt-[max(8px,env(safe-area-inset-top))] lg:gap-2 lg:pt-3`,
              children: [
                (0, I.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, I.jsx)(`p`, {
                      className: `font-display text-base font-semibold leading-none lg:text-lg`,
                      children: `Havn`,
                    }),
                    (0, I.jsx)(`p`, {
                      className: `text-[11px] text-muted lg:text-xs`,
                      children:
                        (t.turnNumber > 0 ? x(`ui.round`, { n: t.turnNumber }) : x(`ui.setup`)) +
                        (t.pro ? ` · Pro` : ``) +
                        (t.mode === `nordic`
                          ? ` · ${x(`start.nordic`)}`
                          : z(t)
                            ? ` · ${x(`start.sea`)}`
                            : ``),
                    }),
                  ],
                }),
                (0, I.jsx)(`span`, { id: `havn-ai-slot`, className: `contents` }),
                (0, I.jsx)(bo, { off: w, onClick: T, label: x(w ? `ui.musicOn` : `ui.musicOff`) }),
                (0, I.jsx)(B, {
                  type: `button`,
                  size: `icon`,
                  variant: `ghost`,
                  onClick: d,
                  "aria-label": x(`ui.sound`),
                  children: u ? (0, I.jsx)(dr, {}) : (0, I.jsx)(ur, {}),
                }),
                (0, I.jsx)(B, {
                  type: `button`,
                  size: `icon`,
                  variant: `ghost`,
                  onClick: () => C({ kind: `rules` }),
                  "aria-label": x(`ui.rules`),
                  children: (0, I.jsx)(Xn, {}),
                }),
                (0, I.jsx)(B, {
                  type: `button`,
                  size: `icon`,
                  variant: `ghost`,
                  onClick: () => C({ kind: `exit` }),
                  "aria-label": x(`ui.quit`),
                  children: (0, I.jsx)(rr, {}),
                }),
                m === `host` &&
                  (0, I.jsx)(B, {
                    type: `button`,
                    size: `icon`,
                    variant: `ghost`,
                    onClick: () => _({ inviteOpen: !0 }),
                    "aria-label": x(`mp.invite`),
                    children: (0, I.jsx)(S, {}),
                  }),
              ],
            }),
            (0, I.jsx)(Ka, { state: t, viewer: E }),
            (0, I.jsxs)(`div`, {
              className: `flex min-h-0 flex-1 flex-col lg:flex-row`,
              children: [
                (0, I.jsxs)(`div`, {
                  className: `relative min-h-0 min-w-0 flex-1`,
                  children: [
                    (0, I.jsx)(Za, {
                      state: t,
                      buildMode: c,
                      disabled: !ue,
                      onVertex: k,
                      onEdge: A,
                      onHex: fe,
                    }),
                    t.undoBank?.player === E &&
                      (0, I.jsxs)(`div`, {
                        className: `absolute top-2 left-2 z-20 flex max-w-[min(20rem,calc(100%-5rem))] items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm shadow-panel`,
                        children: [
                          (0, I.jsx)(`span`, { children: x(`ui.undoHint`) }),
                          (0, I.jsx)(B, {
                            type: `button`,
                            size: `sm`,
                            variant: `secondary`,
                            onClick: () => s({ type: `undoBank` }),
                            children: x(`ui.undo`),
                          }),
                        ],
                      }),
                    t.tradeOffer &&
                      (0, I.jsx)(`div`, {
                        className: `absolute top-2 right-2 left-2 z-20 lg:left-auto lg:max-w-md`,
                        children: (0, I.jsx)(so, {
                          state: t,
                          viewerId: E,
                          onRespond: (e) => s({ type: `respondTrade`, accept: e, playerId: E }),
                          onCancel: () => s({ type: `cancelTrade` }),
                        }),
                      }),
                    ie &&
                      (0, I.jsx)(`div`, {
                        className: `pointer-events-none absolute bottom-2 left-1/2 z-10 max-w-[min(24rem,calc(100%-1rem))] -translate-x-1/2 rounded-[var(--radius-md)] border border-border bg-surface/95 px-3 py-1.5 text-center text-sm shadow-panel`,
                        children: ie.text,
                      }),
                    t.lastRoll &&
                      (0, I.jsxs)(`div`, {
                        className: `pointer-events-none absolute top-1 right-2 z-10 flex items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface/90 px-2 py-1 shadow-panel lg:hidden`,
                        children: [
                          (0, I.jsx)(Ma, { d1: t.lastRoll.d1, d2: t.lastRoll.d2, compact: !0 }),
                          (0, I.jsxs)(`span`, {
                            className: `text-right`,
                            children: [
                              (0, I.jsx)(`span`, {
                                className: `block font-display text-xl tabular-nums leading-none`,
                                children: t.lastRoll.total,
                              }),
                              (0, I.jsx)(`span`, {
                                className: `block max-w-28 text-[10px] leading-tight text-fg`,
                                children: yi(t, E),
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
                (0, I.jsx)(Ga, {
                  state: t,
                  player: de,
                  human: ue,
                  buildMode: c,
                  onBuildMode: l,
                  onRoll: () => s({ type: `roll` }),
                  onEnd: () => s({ type: `endTurn` }),
                  onBuyDev: () => s({ type: `buyDev` }),
                  onPlayDev: pe,
                  onTrade: () => C({ kind: `trade` }),
                  onSkipRoad: () => s({ type: `skipFreeRoad` }),
                }),
              ],
            }),
          ],
        }),
        p &&
          (0, I.jsx)(`div`, {
            className: `pointer-events-none absolute top-16 left-1/2 z-40 -translate-x-1/2 rounded-[var(--radius-md)] border border-border bg-surface px-4 py-2 text-sm shadow-panel`,
            children: p,
          }),
        t.phase === `gold` &&
          ue &&
          (0, I.jsx)(
            no,
            { state: t, playerId: ce, onConfirm: (e) => s({ type: `pickGold`, resources: e }) },
            `gold-${t.revision}`,
          ),
        t.phase === `discard` &&
          ue &&
          (0, I.jsx)(
            to,
            { state: t, playerId: ce, onConfirm: (e) => s({ type: `discard`, resources: e }) },
            ce,
          ),
        t.tradeOffer &&
          wi(t).includes(E) &&
          !t.players[E]?.isAi &&
          (0, I.jsx)(co, {
            state: t,
            viewerId: E,
            onRespond: (e) => s({ type: `respondTrade`, accept: e, playerId: E }),
          }),
        t.phase === `gameOver` && (0, I.jsx)(po, { state: t, onMenu: se }),
        te?.kind === `rules` && (0, I.jsx)(eo, { onClose: () => C(null), sea: z(t) }),
        te?.kind === `exit` &&
          (0, I.jsx)(mo, {
            onCancel: () => C(null),
            onConfirm: () => {
              C(null), se();
            },
          }),
        te?.kind === `trade` &&
          ue &&
          (0, I.jsx)(io, {
            state: t,
            playerId: ce,
            onBank: (e, t) => {
              s({ type: `bankTrade`, give: e, get: t }), C(null);
            },
            onOffer: (e, t, n) => {
              s({ type: `offerTrade`, to: e, give: t, want: n }), C(null);
            },
            onClose: () => C(null),
          }),
        te?.kind === `plenty` &&
          (0, I.jsx)(uo, {
            title: x(`ui.plentyTitle`),
            count: 2,
            onPick: (e, t) => {
              s({ type: `playPlenty`, a: e, b: t }), C(null);
            },
            onClose: () => C(null),
          }),
        te?.kind === `monopoly` &&
          (0, I.jsx)(uo, {
            title: x(`ui.monopolyTitle`),
            count: 1,
            onPick: (e) => {
              s({ type: `playMonopoly`, resource: e }), C(null);
            },
            onClose: () => C(null),
          }),
        te?.kind === `steal` &&
          (0, I.jsx)(fo, {
            state: t,
            victims: te.victims,
            onPick: (e) => {
              s({ type: `moveRobber`, hexId: te.hexId, stealFrom: e }), C(null);
            },
          }),
      ],
    }),
  });
}
function So({ onLeaveMatch: e } = {}) {
  return (0, I.jsx)(xo, { onLeaveMatch: e });
}

export const useGame = Z;
export const onPublish = Ca;
export const onGuestAction = wa;
export function HavnTable(props) {
  return So(props);
}
export function tryAction(state, action) {
  return Bi(state, action);
}
