import { useGameStore } from '../store/gameStore';

export default function Hand() {
  const { players, currentPlayerIndex, selectedCardId, setSelectedCard, isRoundFirstTurn } = useGameStore();
  const currentPlayer = players[currentPlayerIndex];

  if (!currentPlayer) return null;

  return (
    <div className="flex gap-4 overflow-x-auto no-scrollbar w-full max-w-4xl px-4 py-2 layout-center">
      {currentPlayer.hand.map(card => {
        const isSelected = selectedCardId === card.id;
        const isDisabled = currentPlayer.isAI || (isRoundFirstTurn && card.type === 'TOAST');

        return (
          <button
            key={card.id}
            disabled={isDisabled}
            onClick={() => setSelectedCard(isSelected ? null : card.id)}
            className={`
              w-28 h-36 shrink-0 rounded-xl flex flex-col items-center justify-center gap-2 p-2 relative
              border-2 transition-all duration-200
              ${isDisabled ? 'opacity-50 cursor-not-allowed grayscale border-white/20 bg-black/50' 
                : isSelected ? 'border-tiki-orange bg-tiki-orange/20 scale-110 shadow-[0_0_20px_#FFA032] z-10 -translate-y-4' 
                : 'border-white/20 bg-white/5 hover:border-white/50 hover:-translate-y-2'}
              ${card.type === 'TOAST' ? '!border-tiki-toast hover:shadow-[0_0_20px_#E24B4A]' : ''}
            `}
          >
            {/* Card Icon placeholder based on type */}
            <div className={`text-3xl font-bold ${card.type === 'TOAST' ? 'text-tiki-toast' : 'text-tiki-orange'}`}>
              {card.type === 'TOAST' ? '🔥' : 
               card.type === 'TOPPLE' ? '⏬' : 
               card.type === 'UP1' ? '⏫' : 
               card.type === 'UP2' ? '⏫²' : '⏫³'}
            </div>
            <div className="font-display font-bold text-center leading-tight">
              {card.name}
            </div>
            {isRoundFirstTurn && card.type === 'TOAST' && (
              <div className="absolute top-1 text-[10px] bg-red-500 px-1 rounded font-bold uppercase">No 1st Turn</div>
            )}
          </button>
        );
      })}
      {currentPlayer.hand.length === 0 && (
        <div className="text-white/50 italic my-auto">Waiting for others...</div>
      )}
    </div>
  );
}
