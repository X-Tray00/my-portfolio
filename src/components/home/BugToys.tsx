'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * One small toy per credited finding. The numbers are simplified, the mistakes
 * are the real ones from the published reports.
 */

type Tone = 'ok' | 'bad' | 'plain';
const TONE: Record<Tone, string> = {
  ok: 'text-emerald-300',
  bad: 'text-red-300',
  plain: 'text-slate-100',
};

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Controls on the left, what they cause on the right. Stacked on small screens. */
function Bench({
  controls,
  children,
}: {
  controls: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:gap-12">
      <div>{controls}</div>
      <div>{children}</div>
    </div>
  );
}

function Readouts({ children }: { children: React.ReactNode }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-12">
      {children}
    </dl>
  );
}

function Readout({
  label,
  value,
  tone = 'plain',
}: {
  label: string;
  value: string;
  tone?: Tone;
}) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className={`mt-1 text-lg font-semibold tabular-nums ${TONE[tone]}`}>
        <motion.span
          key={value}
          className="inline-block"
          initial={{ y: -5, opacity: 0.3 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          {value}
        </motion.span>
      </dd>
    </div>
  );
}

function Action({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="min-h-11 rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-slate-400 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Reset({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="min-h-11 px-3 text-sm text-slate-400 transition hover:text-slate-200"
    >
      Reset
    </button>
  );
}

function Verdict({
  lead,
  children,
}: {
  /** First thing in its column, so it needs no space above. */
  lead?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p
      aria-live="polite"
      className={`${lead ? '' : 'mt-5'} min-h-16 max-w-xl leading-relaxed text-slate-300`}
    >
      {children}
    </p>
  );
}

function Slider({
  label,
  shown,
  ...input
}: {
  label: string;
  shown: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <label className="block max-w-md">
      <span className="flex justify-between text-sm text-slate-400">
        {label}
        <span className="font-mono text-slate-100">{shown}</span>
      </span>
      <input
        type="range"
        {...input}
        aria-valuetext={shown}
        className="h-11 w-full cursor-pointer touch-pan-y accent-indigo-400"
      />
    </label>
  );
}

// ── Forte: ln() accepts zero and negative inputs ─────────────────────────────

const LOG = { w: 320, h: 120, x0: -3, x1: 10, y0: -2.6, y1: 2.6 };
const lx = (x: number) => ((x - LOG.x0) / (LOG.x1 - LOG.x0)) * LOG.w;
const ly = (y: number) => (1 - (y - LOG.y0) / (LOG.y1 - LOG.y0)) * LOG.h;
const curve = Array.from({ length: 80 }, (_, i) => 0.08 + (i / 79) * 9.92)
  .map((x) => `${lx(x).toFixed(1)},${ly(Math.log(x)).toFixed(1)}`)
  .join(' ');

function LogToy() {
  const [x, setX] = useState(6);
  const legal = x > 0;
  const truth = legal ? Math.log(x).toFixed(3) : 'undefined';
  return (
    <Bench
      controls={
        <>
          <svg
            viewBox={`0 0 ${LOG.w} ${LOG.h}`}
            className="mb-3 w-full max-w-md"
            role="img"
            aria-label={`The logarithm curve with x at ${x}`}
          >
            <line x1="0" x2={LOG.w} y1={ly(0)} y2={ly(0)} stroke="#334155" />
            <line
              x1={lx(0)}
              x2={lx(0)}
              y1="0"
              y2={LOG.h}
              stroke="#475569"
              strokeDasharray="3 4"
            />
            <polyline
              points={curve}
              fill="none"
              stroke="#818cf8"
              strokeWidth="2"
            />
            {legal ? (
              <circle cx={lx(x)} cy={ly(Math.log(x))} r="6" fill="#34d399" />
            ) : (
              <text
                x={lx(x)}
                y={ly(0) + 9}
                textAnchor="middle"
                fontSize="26"
                fontWeight="700"
                fill="#f87171"
              >
                ?
              </text>
            )}
          </svg>
          <Slider
            label="Take the logarithm of"
            shown={String(x)}
            min={-3}
            max={10}
            step={0.5}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
          />
        </>
      }
    >
      <Readouts>
        <Readout label="Mathematics says" value={truth} />
        <Readout
          label="The library says"
          value={legal ? truth : 'here you go, a number'}
          tone={legal ? 'ok' : 'bad'}
        />
      </Readouts>
      <Verdict>
        {x > 2 && 'Everybody agrees. Now drag it to zero.'}
        {x > 0 &&
          x <= 2 &&
          'Still fine. Keep going, nothing bad ever happens at zero.'}
        {x === 0 &&
          'The answer does not exist, so the library made one up and did not mention it. Whoever called it now has a price.'}
        {x < 0 &&
          'It takes negative numbers too. Very open-minded for a library.'}
      </Verdict>
    </Bench>
  );
}

// ── THORWallet: the transfer lock exempts the LayerZero endpoint ─────────────

function LockToy() {
  const [tries, setTries] = useState(0);
  const [gone, setGone] = useState(false);
  return (
    <Bench
      controls={
        <>
          <Readouts>
            <Readout label="Transfer lock" value="ON" />
            <Readout label="Your locked TITN" value={gone ? '0' : '100'} />
            <Readout
              label="Free TITN on another chain"
              value={gone ? '100' : '0'}
              tone={gone ? 'bad' : 'plain'}
            />
          </Readouts>
          <div className="mt-6 flex flex-wrap gap-3">
            <Action onClick={() => setTries(tries + 1)} disabled={gone}>
              Send to a friend
            </Action>
            <Action onClick={() => setGone(true)} disabled={gone}>
              Send to the bridge
            </Action>
            {(gone || tries > 0) && (
              <Reset
                onClick={() => {
                  setTries(0);
                  setGone(false);
                }}
              />
            )}
          </div>
        </>
      }
    >
      <Verdict lead>
        {gone &&
          'The bridge was on the guest list. It carried your locked tokens to a fresh address on the other chain, where nobody has heard of the lock.'}
        {!gone &&
          tries === 0 &&
          'These tokens are locked. Try to move them anyway.'}
        {!gone && tries > 0 && (
          <>
            <code className="font-mono text-red-300">
              revert BridgedTokensTransferLocked()
            </code>
            <br />
            {tries < 3
              ? 'Security works. Good job, everyone.'
              : 'It will not change its mind. Have you tried the bridge?'}
          </>
        )}
      </Verdict>
    </Bench>
  );
}

// ── K2: self-liquidation keeps the collateral, the rest becomes a deficit ────

function LiquidationToy() {
  const [done, setDone] = useState(false);
  return (
    <Bench
      controls={
        <>
          <Readouts>
            <Readout
              label="Your collateral"
              value={usd(100)}
              tone={done ? 'bad' : 'plain'}
            />
            <Readout label="Your debt" value={usd(done ? 0 : 130)} />
            <Readout label="You paid" value={usd(done ? 95 : 0)} />
            <Readout
              label="Bill for the depositors"
              value={usd(done ? 35 : 0)}
              tone={done ? 'bad' : 'plain'}
            />
          </Readouts>
          <div className="mt-6 flex flex-wrap gap-3">
            <Action onClick={() => setDone(true)} disabled={done}>
              Liquidate myself
            </Action>
            {done && <Reset onClick={() => setDone(false)} />}
          </div>
        </>
      }
    >
      <Verdict lead>
        {done
          ? 'You seized the collateral from yourself and gave it to yourself. The protocol called that a successful liquidation and forgave the remaining $35.'
          : 'You owe more than you have. Somebody is supposed to come and take your collateral. Nobody said it can’t be you.'}
      </Verdict>
    </Bench>
  );
}

// ── Metric: the synthetic price is floored to 8 decimals ─────────────────────

function RoundingToy() {
  const [price, setPrice] = useState(0.00062);
  const fair = (price / 3000) * 1e8;
  const stored = Math.floor(fair + 1e-9);
  const off = 1 - stored / fair;
  const worth = Math.round((1000 * fair) / stored);
  return (
    <Bench
      controls={
        <>
          <Slider
            label="Price of a very cheap token"
            shown={`$${price.toFixed(5)}`}
            min={0.0002}
            max={0.005}
            step={0.00002}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </>
      }
    >
      <Readouts>
        <Readout label="Real price, in 1e-8" value={fair.toFixed(3)} />
        <Readout label="Price the pool uses" value={String(stored)} />
        <Readout
          label="Accidental discount"
          value={`${(off * 100).toFixed(1)}%`}
          tone={off > 0.01 ? 'bad' : 'ok'}
        />
      </Readouts>
      <Verdict>
        {worth > 1000
          ? `Pay ${usd(1000)}, receive ${usd(worth)} worth of tokens, before fees. The liquidity providers cover the difference without being asked.`
          : 'Almost no discount here. The bots are asleep. Keep dragging.'}
      </Verdict>
    </Bench>
  );
}

// ── Virtuals: burnFrom() never touches the total supply ──────────────────────

const SUPPLY = 1_000_000;

function BurnToy() {
  const [balance, setBalance] = useState(SUPPLY);
  const burned = SUPPLY - balance;
  return (
    <Bench
      controls={
        <>
          <Readouts>
            <Readout
              label="Tokens that exist"
              value={balance.toLocaleString('en-US')}
            />
            <Readout
              label="totalSupply() says"
              value={SUPPLY.toLocaleString('en-US')}
              tone={burned ? 'bad' : 'plain'}
            />
          </Readouts>
          <div className="mt-6 flex flex-wrap gap-3">
            <Action
              onClick={() => setBalance(Math.max(0, balance - 200_000))}
              disabled={balance === 0}
            >
              Burn 200,000
            </Action>
            {burned > 0 && <Reset onClick={() => setBalance(SUPPLY)} />}
          </div>
        </>
      }
    >
      <Verdict lead>
        {burned === 0 &&
          'One million tokens, and everybody agrees on it. Light a match.'}
        {burned > 0 &&
          balance > 0 &&
          `${burned.toLocaleString('en-US')} tokens are gone. The total supply has not been told.`}
        {balance === 0 &&
          'There is nothing left. The contract still reports one million tokens and seems happy.'}
      </Verdict>
    </Bench>
  );
}

/** Keyed by AuditEntry.protocol. */
export const TOYS: Record<string, () => React.ReactNode> = {
  'Forte: Float128 Solidity Library': LogToy,
  THORWallet: LockToy,
  K2: LiquidationToy,
  Metric: RoundingToy,
  'Virtuals Protocol': BurnToy,
};
