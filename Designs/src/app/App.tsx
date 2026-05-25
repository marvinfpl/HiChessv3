import { useState } from "react";
import {
  Home,
  Gamepad2,
  User,
  ChevronFirst,
  ChevronLast,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Flag,
} from "lucide-react";

type Page = "home" | "play" | "account";
type PieceType = "K" | "Q" | "R" | "B" | "N" | "P" | "";
type PieceColor = "w" | "b";

interface Piece {
  type: PieceType;
  color: PieceColor;
}

type Board = (Piece | null)[][];

const INITIAL_BOARD: Board = [
  [
    { type: "R", color: "b" }, { type: "N", color: "b" }, { type: "B", color: "b" },
    { type: "Q", color: "b" }, { type: "K", color: "b" }, { type: "B", color: "b" },
    { type: "N", color: "b" }, { type: "R", color: "b" },
  ],
  Array(8).fill(null).map(() => ({ type: "P" as PieceType, color: "b" as PieceColor })),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null),
  Array(8).fill(null).map(() => ({ type: "P" as PieceType, color: "w" as PieceColor })),
  [
    { type: "R", color: "w" }, { type: "N", color: "w" }, { type: "B", color: "w" },
    { type: "Q", color: "w" }, { type: "K", color: "w" }, { type: "B", color: "w" },
    { type: "N", color: "w" }, { type: "R", color: "w" },
  ],
];

const PIECE_UNICODE: Record<PieceColor, Record<string, string>> = {
  w: { K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙" },
  b: { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" },
};

const SAMPLE_MOVES = [
  { w: "e4", b: "e5" },
  { w: "Nf3", b: "Nc6" },
  { w: "Bb5", b: "a6" },
  { w: "Ba4", b: "Nf6" },
  { w: "O-O", b: "Be7" },
  { w: "Re1", b: "b5" },
  { w: "Bb3", b: "d6" },
  { w: "c3", b: "O-O" },
  { w: "h3", b: "Nb8" },
  { w: "d4", b: "Nbd7" },
];

function ChessBoard() {
  const [selected, setSelected] = useState<[number, number] | null>(null);

  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

  return (
    <div className="flex flex-col select-none">
      <div
        className="grid"
        style={{ gridTemplateColumns: "repeat(8, 1fr)", gridTemplateRows: "repeat(8, 1fr)" }}
      >
        {ranks.map((rank, ri) =>
          files.map((file, fi) => {
            const isLight = (ri + fi) % 2 === 0;
            const piece = INITIAL_BOARD[ri][fi];
            const isSel = selected?.[0] === ri && selected?.[1] === fi;
            const isLastMove = (ri === 6 && fi === 4) || (ri === 4 && fi === 4);

            return (
              <div
                key={`${ri}-${fi}`}
                onClick={() => setSelected(isSel ? null : [ri, fi])}
                className="relative flex items-center justify-center cursor-pointer transition-all duration-100"
                style={{
                  width: "clamp(44px, 7.5vw, 80px)",
                  height: "clamp(44px, 7.5vw, 80px)",
                  backgroundColor: isSel
                    ? "#c9a84c"
                    : isLastMove
                    ? isLight ? "#f0d98a" : "#c8a84c88"
                    : isLight
                    ? "#e8d5b0"
                    : "#8b6343",
                }}
              >
                {fi === 0 && (
                  <span
                    className="absolute top-0.5 left-1 text-[10px] font-mono leading-none"
                    style={{ color: isLight ? "#8b6343" : "#e8d5b0", opacity: 0.7 }}
                  >
                    {rank}
                  </span>
                )}
                {ri === 7 && (
                  <span
                    className="absolute bottom-0.5 right-1 text-[10px] font-mono leading-none"
                    style={{ color: isLight ? "#8b6343" : "#e8d5b0", opacity: 0.7 }}
                  >
                    {file}
                  </span>
                )}
                {piece && (
                  <span
                    className="leading-none"
                    style={{
                      fontSize: "clamp(22px, 4.2vw, 48px)",
                      color: piece.color === "w" ? "#f5f0e8" : "#1a1410",
                      textShadow:
                        piece.color === "w"
                          ? "0 1px 3px rgba(0,0,0,0.5)"
                          : "0 1px 2px rgba(0,0,0,0.3)",
                    }}
                  >
                    {PIECE_UNICODE[piece.color][piece.type]}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function MoveList({ currentMove, total }: { currentMove: number; total: number }) {
  return (
    <div className="flex-1 overflow-y-auto min-h-0 font-mono text-sm">
      {SAMPLE_MOVES.slice(0, Math.ceil(currentMove / 2)).map((move, i) => {
        const moveNum = i + 1;
        const wActive = currentMove === moveNum * 2 - 1;
        const bActive = currentMove === moveNum * 2;
        const wPlayed = currentMove >= moveNum * 2 - 1;
        const bPlayed = currentMove >= moveNum * 2;

        return (
          <div
            key={i}
            className="flex items-center gap-1 px-2 py-1 rounded transition-colors hover:bg-white/5"
          >
            <span className="w-7 text-right text-muted-foreground shrink-0">{moveNum}.</span>
            <span
              className={`flex-1 px-2 py-0.5 rounded cursor-pointer transition-colors ${
                wActive
                  ? "bg-primary text-primary-foreground"
                  : wPlayed
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {move.w}
            </span>
            <span
              className={`flex-1 px-2 py-0.5 rounded cursor-pointer transition-colors ${
                bActive
                  ? "bg-primary text-primary-foreground"
                  : bPlayed
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {move.b}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function NavItem({
  icon: Icon,
  label,
  active,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 px-3 py-3 rounded-lg transition-all duration-150 group ${
        active
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      <Icon
        size={20}
        strokeWidth={active ? 2 : 1.5}
        className="transition-all duration-150"
      />
      <span className="text-[10px] font-medium tracking-wide uppercase">{label}</span>
      {active && (
        <div className="w-1 h-1 rounded-full bg-primary" />
      )}
    </button>
  );
}

function HomePage({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 px-8">

      {/* Welcome hero */}
      <div className="w-full max-w-md">
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Welcome back</p>

        <h2 className="text-3xl font-semibold text-foreground tracking-tight">
          Aleksander Novak
        </h2>

        {/* Streak + rating row */}
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xl leading-none">🔥</span>
            <span className="text-sm font-semibold text-orange-400 font-mono">14</span>
            <span className="text-xs text-muted-foreground">day streak</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-primary font-mono">1847</span>
            <span className="text-xs text-muted-foreground">Elo</span>
            <span className="text-xs text-emerald-400 font-mono">▲ +23</span>
          </div>
        </div>

        {/* Play button */}
        <button
          onClick={onPlay}
          className="flex items-center justify-center gap-2 w-full mt-4 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 active:scale-95 transition-all duration-100 shadow-lg shadow-primary/20"
        >
          <Gamepad2 size={16} />
          Play
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
        {[
          { label: "Games Played", value: "1,284" },
          { label: "Win Rate", value: "58%" },
          { label: "Current Rating", value: "1847" },
          { label: "Puzzles Solved", value: "432" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card border border-border rounded-lg p-4">
            <div className="text-2xl font-semibold text-primary font-mono">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1 tracking-wide">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent games */}
      <div className="w-full max-w-md space-y-2">
        <h3 className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Recent Games</h3>
        {[
          { opp: "Magnus_Bot", result: "W", opening: "Ruy López", elo: "+12" },
          { opp: "DeepMind64", result: "L", opening: "Sicilian Defense", elo: "-8" },
          { opp: "PawnStar99", result: "W", opening: "Queen's Gambit", elo: "+10" },
        ].map((g, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-lg hover:border-border/80 transition-colors cursor-pointer">
            <span
              className={`text-xs font-mono font-bold w-5 h-5 rounded flex items-center justify-center ${
                g.result === "W" ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
              }`}
            >
              {g.result}
            </span>
            <span className="flex-1 text-sm font-medium text-foreground">{g.opp}</span>
            <span className="text-xs text-muted-foreground">{g.opening}</span>
            <span className={`text-xs font-mono ${g.result === "W" ? "text-emerald-400" : "text-red-400"}`}>
              {g.elo}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccountPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 px-8">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-card border border-border flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl text-primary">♕</span>
        </div>
        <h2 className="text-xl font-semibold text-foreground">Aleksander Novak</h2>
        <p className="text-muted-foreground text-sm mt-1">@alek_chess · Member since 2022</p>
      </div>

      <div className="w-full max-w-md space-y-1">
        {[
          { label: "Email", value: "aleksander@mail.com" },
          { label: "Rating", value: "1847 Elo" },
          { label: "Country", value: "Norway" },
          { label: "Preferred Opening", value: "Ruy López" },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between px-4 py-3 border-b border-border">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</span>
            <span className="text-sm text-foreground font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      <button className="px-8 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
        Edit Profile
      </button>
    </div>
  );
}

function PlayPage() {
  const totalMoves = SAMPLE_MOVES.length * 2;
  const [currentMove, setCurrentMove] = useState(totalMoves);

  return (
    <div className="flex items-center justify-center h-full gap-6 px-4">
      {/* Board area */}
      <div className="flex flex-col items-center gap-3">
        {/* Black player */}
        <div className="flex items-center gap-3 self-start">
          <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-sm">♚</div>
          <div>
            <div className="text-sm font-medium text-foreground">DeepMind64</div>
            <div className="text-xs text-muted-foreground font-mono">2103 Elo</div>
          </div>
          <div className="ml-auto flex items-center gap-1 px-2 py-1 rounded bg-card border border-border">
            <span className="text-xs font-mono text-foreground">08:42</span>
          </div>
        </div>

        <ChessBoard />

        {/* White player */}
        <div className="flex items-center gap-3 self-start w-full">
          <div className="w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-sm">♔</div>
          <div>
            <div className="text-sm font-medium text-foreground">Aleksander Novak</div>
            <div className="text-xs text-muted-foreground font-mono">1847 Elo</div>
          </div>
          <div className="ml-auto flex items-center gap-1 px-2 py-1 rounded bg-primary">
            <span className="text-xs font-mono text-primary-foreground font-bold">12:05</span>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div
        className="flex flex-col bg-card border border-border rounded-xl overflow-hidden shrink-0"
        style={{ width: "220px", height: "clamp(360px, 60vw, 640px)" }}
      >
        {/* Panel header */}
        <div className="px-4 py-3 border-b border-border">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Moves</span>
            <span className="text-xs font-mono text-primary">
              {Math.ceil(currentMove / 2)}/{SAMPLE_MOVES.length}
            </span>
          </div>
        </div>

        {/* Move list */}
        <MoveList currentMove={currentMove} total={totalMoves} />

        {/* Controls */}
        <div className="border-t border-border p-3">
          <div className="flex items-center justify-between gap-1">
            <button
              onClick={() => setCurrentMove(0)}
              disabled={currentMove === 0}
              className="flex-1 flex items-center justify-center p-2 rounded-lg hover:bg-secondary disabled:opacity-30 transition-colors text-muted-foreground hover:text-foreground"
            >
              <ChevronFirst size={16} />
            </button>
            <button
              onClick={() => setCurrentMove((m) => Math.max(0, m - 1))}
              disabled={currentMove === 0}
              className="flex-1 flex items-center justify-center p-2 rounded-lg hover:bg-secondary disabled:opacity-30 transition-colors text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentMove((m) => Math.min(totalMoves, m + 1))}
              disabled={currentMove === totalMoves}
              className="flex-1 flex items-center justify-center p-2 rounded-lg hover:bg-secondary disabled:opacity-30 transition-colors text-muted-foreground hover:text-foreground"
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => setCurrentMove(totalMoves)}
              disabled={currentMove === totalMoves}
              className="flex-1 flex items-center justify-center p-2 rounded-lg hover:bg-secondary disabled:opacity-30 transition-colors text-muted-foreground hover:text-foreground"
            >
              <ChevronLast size={16} />
            </button>
          </div>

          <div className="flex items-center gap-1 mt-2">
            <button className="flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg border border-border hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground text-xs">
              <RotateCcw size={12} />
              Flip
            </button>
            <button className="flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg border border-border hover:bg-destructive/20 hover:text-destructive transition-colors text-muted-foreground text-xs">
              <Flag size={12} />
              Resign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("play");

  return (
    <div
      className="flex h-screen w-screen overflow-hidden bg-background"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* Left vertical nav */}
      <nav className="flex flex-col items-center py-6 px-2 border-r border-border bg-card shrink-0" style={{ width: "72px" }}>
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-1">
          <span className="text-2xl text-primary leading-none">♔</span>
          <span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase">Hi</span>
        </div>

        <div className="flex flex-col gap-1 flex-1">
          <NavItem icon={Home} label="Home" active={page === "home"} onClick={() => setPage("home")} />
          <NavItem icon={Gamepad2} label="Play" active={page === "play"} onClick={() => setPage("play")} />
          <NavItem icon={User} label="Account" active={page === "account"} onClick={() => setPage("account")} />
        </div>

        <div className="mt-auto">
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">AN</span>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Top bar */}
        <header className="flex items-center px-8 py-4 border-b border-border sticky top-0 bg-background/90 backdrop-blur-sm z-10">
          <h1 className="text-lg font-light tracking-tight">
            Hi<span className="font-semibold text-primary">Chess</span>
          </h1>
          <div className="ml-auto flex items-center gap-2">
            {page === "play" && (
              <span className="flex items-center gap-2 text-xs text-muted-foreground font-mono px-3 py-1 rounded-full border border-border bg-card">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Game in progress
              </span>
            )}
          </div>
        </header>

        {/* Page content */}
        <div className="h-[calc(100vh-57px)]">
          {page === "home" && <HomePage onPlay={() => setPage("play")} />}
          {page === "play" && <PlayPage />}
          {page === "account" && <AccountPage />}
        </div>
      </main>
    </div>
  );
}
