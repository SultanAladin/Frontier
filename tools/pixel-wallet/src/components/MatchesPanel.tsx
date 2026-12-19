import React, { useEffect, useState } from 'react';
import { Check, Flame, Lock, Play, Server, Sparkles, Swords, Ticket, Trophy, Users } from 'lucide-react';
import { CARDS, firstCardWithTier, type CardId } from '../data/cards';
import {
  BASE_DAILY_FREE_MATCHES,
  DAILY_STREAK_LABELS,
  MATCH_MODES,
  computeTieredMatchTerms,
} from '../data/catalog';
import { formatFiat, pxcToFiat } from '../data/regions';
import { SOURCE_IMAGE_BY_FILENAME } from '../data/sourceImages';
import { formatRecipe, recipeToPxc, useWallet } from '../state/walletStore';

interface MatchesPanelProps {
  onNotify: (ok: boolean, msg: string) => void;
  onOpenCards?: () => void;
}

export const MatchesPanel: React.FC<MatchesPanelProps> = ({ onNotify, onOpenCards }) => {
  const {
    state,
    region,
    canClaimDaily,
    bonusDailyMatches,
    claimDailyLogin,
    playMatch,
    clearMatchOutcome,
    setActiveCard,
  } = useWallet();

  const [payCardId, setPayCardId] = useState<CardId>(
    state.cards[state.activeCardId]?.subscribed ? state.activeCardId : 'stealth-core'
  );
  const [preferFree, setPreferFree] = useState(false);

  const lobbyImg = SOURCE_IMAGE_BY_FILENAME['14b05571285d1d1c313539d829603cfc.jpg'];
  const queueImg = SOURCE_IMAGE_BY_FILENAME['4392086016909800c9e59c3b5b0b792d.jpg'];
  const bracketsImg = SOURCE_IMAGE_BY_FILENAME['c5ceea2d95713a7df700435c06e59bfa.jpg'];

  useEffect(() => {
    if (state.cards[state.activeCardId]?.subscribed) {
      setPayCardId(state.activeCardId);
    }
  }, [state.activeCardId, state.cards]);

  const subscribedCards = CARDS.filter((c) => state.cards[c.id].subscribed);
  const selectedDef = CARDS.find((c) => c.id === payCardId) || CARDS[0];
  const winRate = state.matchesPlayed > 0 ? Math.round((state.matchesWon / state.matchesPlayed) * 100) : 0;

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <h2 className="panel-heading">Matches &amp; Servers</h2>
          <div style={{ fontSize: 11.5, color: 'var(--text-dim)', marginTop: 1 }}>
            {state.matchesWon}W – {state.matchesPlayed - state.matchesWon}L ({winRate}%) · Day {state.simDay}
          </div>
        </div>
        <span className="tag ok" style={{ fontSize: 11.5, padding: '5px 10px' }}>
          <Ticket size={12} /> {state.freeMatchTickets} Free Passes
        </span>
      </div>

      {/* Active card server & tiered match-pricing selector */}
      <div className="panel-card" style={{ padding: 12, gap: 9 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
          <select
            className="swap-select"
            value={payCardId}
            onChange={(e) => {
              const cid = e.target.value as CardId;
              setPayCardId(cid);
              setActiveCard(cid);
            }}
          >
            {subscribedCards.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.serverTier} ({c.matchPriceMultiplier.toFixed(2).replace(/\.00$/, '.0')}×)
              </option>
            ))}
          </select>
          <span className={`tag ${selectedDef.dedicatedServers ? 'ok' : ''}`}>
            <Server size={10} /> {selectedDef.dedicatedServers ? 'DEDICATED' : 'P2P / RELAY'}
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11 }}>
          <span style={{ color: 'var(--text-dim)' }}>
            Entry discount: <strong style={{ color: '#fff' }}>{Math.round((1 - selectedDef.matchPriceMultiplier) * 100)}% off</strong>
          </span>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={preferFree}
              onChange={(e) => setPreferFree(e.target.checked)}
              style={{ accentColor: 'var(--jade)' }}
            />
            <span>Redeem Free Match Pass ({state.freeMatchTickets})</span>
          </label>
        </div>
      </div>

      {/* Daily Login Reward Banner (3 free matches only) */}
      <div
        className={`panel-card ${canClaimDaily ? 'is-selected' : ''}`}
        style={{
          padding: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderColor: canClaimDaily ? 'var(--jade)' : undefined,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: canClaimDaily ? 'rgba(28,224,140,0.2)' : 'rgba(255,255,255,0.05)',
              color: canClaimDaily ? 'var(--jade)' : 'var(--text-dim)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            {canClaimDaily ? <Sparkles size={16} /> : <Flame size={16} />}
          </div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700 }}>
              {canClaimDaily ? 'Daily Login Reward Ready' : `Day ${state.streakDays} Streak Active`}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>
              {canClaimDaily
                ? `${BASE_DAILY_FREE_MATCHES} free matches only (+${bonusDailyMatches} card bonus)`
                : `${state.freeMatchTickets} free match tickets available in wallet`}
            </div>
          </div>
        </div>

        {canClaimDaily && (
          <button
            type="button"
            className="pill-btn-white"
            style={{ background: 'var(--jade)', color: '#000', borderColor: 'transparent', height: 28, fontSize: 11.5 }}
            onClick={() => {
              const res = claimDailyLogin();
              onNotify(res.ok, res.message);
            }}
          >
            Claim +{BASE_DAILY_FREE_MATCHES + bonusDailyMatches} Passes
          </button>
        )}
      </div>

      {/* Live Online Matchmaking Lobby Previews from SourceImages/Online UI */}
      {lobbyImg && (
        <div
          style={{
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 12,
            padding: 10,
            overflow: 'hidden',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Users size={13} style={{ color: 'var(--gold-bright)' }} />
              <span style={{ fontSize: 11.5, fontWeight: 700, color: '#f5f6f8' }}>
                Competitive Tournament Lobby &amp; Draft Roster
              </span>
            </div>
            <span className="tag ok" style={{ fontSize: 9.5 }}>ONLINE LOBBY</span>
          </div>

          <div
            style={{
              height: 110,
              borderRadius: 8,
              overflow: 'hidden',
              background: '#040507',
              border: '1px solid rgba(255,255,255,0.08)',
              position: 'relative',
            }}
          >
            <img
              src={lobbyImg.path}
              alt={lobbyImg.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '4px 8px',
                background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 100%)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 9.5,
                color: 'var(--text-dim)',
              }}
            >
              <span style={{ color: '#fff' }}>FFWS Ultra Series Tournament Draft</span>
              <span style={{ color: 'var(--gold-bright)' }}>Entry: 1 Free Match or PXC</span>
            </div>
          </div>
        </div>
      )}

      {/* Match Modes Row List */}
      <div className="row-list" style={{ gap: 10 }}>
        {MATCH_MODES.map((mode) => {
          const terms = computeTieredMatchTerms(mode, selectedDef);
          const hasTickets = state.freeMatchTickets > 0;
          const entryPxc = recipeToPxc(terms.entryCost);
          const cardBal = state.cards[payCardId]?.balancePxc ?? 0;
          const canPayPxc = cardBal + 1e-6 >= entryPxc;
          const canEnter = (preferFree && hasTickets) || canPayPxc || (hasTickets && !canPayPxc);

          const activeCardMeetsTier = selectedDef.tierRank >= mode.minTierRank;
          const minCardForServer = CARDS.find((c) => c.tierRank >= mode.minTierRank);

          return (
            <div
              key={mode.id}
              className="panel-card"
              style={{
                padding: 12,
                gap: 8,
                opacity: activeCardMeetsTier ? 1 : 0.65,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Swords size={13} style={{ color: 'var(--gold-bright)' }} />
                    <h3 style={{ margin: 0, fontSize: 14, fontWeight: 800 }}>{mode.name}</h3>
                    <span className="tag">{mode.badge}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{mode.subtitle}</div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: 'var(--gold-bright)' }}>
                    {formatRecipe(terms.entryCost)}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-dim)' }}>
                    Entry Fee ({formatFiat(pxcToFiat(entryPxc, region, state.pricingMode), region, state.privacyMasked)})
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
                  <Trophy size={11} style={{ color: 'var(--jade)' }} />
                  <span style={{ color: 'var(--text-dim)' }}>Prize:</span>
                  <strong style={{ color: 'var(--jade)' }}>{formatRecipe(terms.winReward)}</strong>
                </div>

                <button
                  type="button"
                  className="pill-btn-white"
                  style={{ height: 28, padding: '0 12px', fontSize: 11.5 }}
                  disabled={!activeCardMeetsTier || !canEnter}
                  onClick={() => {
                    const res = playMatch({ modeId: mode.id, cardId: payCardId, useFreeTickets: preferFree && hasTickets });
                    onNotify(res.ok, res.message);
                  }}
                >
                  {!activeCardMeetsTier ? (
                    <>
                      <Lock size={11} style={{ marginRight: 3 }} /> Requires {minCardForServer?.name || `Tier ${mode.minTierRank}`}
                    </>
                  ) : (
                    <>
                      <Play size={11} style={{ marginRight: 4 }} fill="currentColor" />
                      {preferFree && hasTickets ? 'Play Free Ticket' : 'Enter Match'}
                    </>
                  )}
                </button>
              </div>

              {!activeCardMeetsTier && minCardForServer && (
                <div style={{ fontSize: 10.5, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Lock size={11} /> Requires {minCardForServer.name} ({minCardForServer.serverTier}) to play this mode.
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Match outcome banner if any */}
      {state.lastMatchOutcome && (
        <div
          className={`panel-card ${state.lastMatchOutcome.won ? 'is-selected' : ''}`}
          style={{
            padding: 12,
            background: state.lastMatchOutcome.won ? 'rgba(28,224,140,0.1)' : 'rgba(244,63,94,0.1)',
            borderColor: state.lastMatchOutcome.won ? 'var(--jade)' : 'var(--danger)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 13, color: state.lastMatchOutcome.won ? 'var(--jade)' : 'var(--danger)' }}>
              {state.lastMatchOutcome.won ? '🏆 Victory!' : 'Match Defeat'}
            </strong>
            <button type="button" className="section-link" onClick={clearMatchOutcome}>
              Dismiss
            </button>
          </div>
          <div style={{ fontSize: 11.5, color: '#f5f6f8', marginTop: 4 }}>
            {state.lastMatchOutcome.won ? 'Victory in' : 'Completed'} {state.lastMatchOutcome.modeName} ({state.lastMatchOutcome.serverTier}). Entry: {state.lastMatchOutcome.entryLabel}. Payout: +{state.lastMatchOutcome.rewardPxc} PXC.
          </div>
        </div>
      )}
    </>
  );
};
