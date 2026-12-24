import { useEffect, useState } from "react";
import {
  fetchMambaFundingAddresses,
  saveMambaFundingAddresses,
  type MambaFundingAddresses,
  type MambaFundingCoin,
} from "@/lib/mamba-api";

export const MAMBA_FUNDING_COINS: { id: MambaFundingCoin; name: string; symbol: string }[] = [
  { id: "btc", name: "Bitcoin", symbol: "BTC" },
  { id: "eth", name: "Ethereum", symbol: "ETH" },
  { id: "sol", name: "Solana", symbol: "SOL" },
];

const EMPTY: MambaFundingAddresses = { btc: "", eth: "", sol: "" };

function useFundingAddresses() {
  const [addresses, setAddresses] = useState<MambaFundingAddresses>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    fetchMambaFundingAddresses()
      .then((data) => { if (!cancelled) setAddresses(data); })
      .catch(() => { if (!cancelled) setError("Could not load funding addresses. Please refresh and try again."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
  return { addresses, setAddresses, loading, error, setError };
}

/** User dashboard cards: coin name, address below it, Copy, select paid coin. */
export function MambaFundingCards({ selected, onSelect }: {
  selected: MambaFundingCoin;
  onSelect: (coin: MambaFundingCoin) => void;
}) {
  const { addresses, loading, error } = useFundingAddresses();
  const [copied, setCopied] = useState<MambaFundingCoin | null>(null);
  const copy = async (coin: MambaFundingCoin) => {
    const address = addresses[coin];
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(coin);
      window.setTimeout(() => setCopied((c) => (c === coin ? null : c)), 2000);
    } catch { setCopied(null); }
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-white/70">Send payment to one of these addresses, then select the coin you paid with below.</p>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="grid gap-3 sm:grid-cols-3">
        {MAMBA_FUNDING_COINS.map((coin) => {
          const address = addresses[coin.id];
          const isSelected = selected === coin.id;
          return (
            <div key={coin.id} className={`rounded-xl border p-4 ${isSelected ? "border-emerald-400 bg-emerald-400/10" : "border-white/10 bg-white/5"}`}>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50">Name of crypto</p>
              <p className="mt-1 text-lg font-bold text-white">{coin.name} ({coin.symbol})</p>
              <p className="mt-2 break-all font-mono text-xs text-white/80">{loading ? "Loading…" : address || "Not set yet"}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" disabled={!address} onClick={() => void copy(coin.id)} className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-40">
                  {copied === coin.id ? "Copied" : "Copy"}
                </button>
                <button type="button" aria-pressed={isSelected} onClick={() => onSelect(coin.id)} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${isSelected ? "bg-emerald-500 text-white" : "bg-white/10 text-white"}`}>
                  {isSelected ? "Selected — I paid with this" : `I paid with ${coin.symbol}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Admin editor used in Crypto Wallets (Super Admin / Company Panel) and the Mamba admin tab. */
export function MambaFundingAddressesEditor() {
  const { addresses, setAddresses, loading, error, setError } = useFundingAddresses();
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const save = async () => {
    setSaving(true); setStatus(""); setError("");
    try {
      const saved = await saveMambaFundingAddresses({
        btc: addresses.btc.trim(), eth: addresses.eth.trim(), sol: addresses.sol.trim(),
      });
      setAddresses(saved);
      setStatus("Saved. Users now see these Mamba funding addresses.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save funding addresses.");
    } finally { setSaving(false); }
  };
  return (
    <section className="mb-4 rounded-xl border border-white/10 bg-[#0f172a] p-4 text-white">
      <h3 className="text-lg font-bold text-white">Mamba Funding Addresses</h3>
      <p className="mt-1 text-sm text-white/70">These BTC, ETH and SOL addresses are shown on the user Mamba dashboard. Leave a field empty to show “Not set yet”.</p>
      <div className="mt-4 space-y-3">
        {MAMBA_FUNDING_COINS.map((coin) => (
          <label key={coin.id} className="block">
            <span className="mb-1 block text-sm font-medium text-white">{coin.name} ({coin.symbol}) address</span>
            <input
              value={addresses[coin.id]}
              disabled={loading || saving}
              onChange={(e) => setAddresses((prev) => ({ ...prev, [coin.id]: e.target.value }))}
              placeholder={loading ? "Loading…" : "Not set yet"}
              autoComplete="off" spellCheck={false}
              className="w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2 font-mono text-sm text-white placeholder:text-white/40"
            />
          </label>
        ))}
      </div>
      {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
      {status && <p className="mt-3 text-sm text-emerald-400">{status}</p>}
      <button type="button" disabled={loading || saving} onClick={() => void save()} className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-white disabled:opacity-50">
        {saving ? "Saving…" : "Save"}
      </button>
    </section>
  );
}
