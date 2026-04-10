import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function TikiStack() {
  const { tikis, removedTikis, selectedCardId, players, currentPlayerIndex, playCard } = useGameStore();
  const currentPlayer = players[currentPlayerIndex];

  const selectedCard = currentPlayer?.hand.find(c => c.id === selectedCardId);

  const handleTikiClick = (tikiId: string, index: number) => {
    if (!selectedCard) return;
    if (currentPlayer.isAI) return; // Disallow manual click if AI

    // Validate target
    const isValid = isValidTarget(selectedCard.type, index, tikis.length);
    if (!isValid) return;

    playCard(currentPlayer.id, selectedCard.id, tikiId);
  };

  return (
    <div className="relative w-40 flex flex-col items-center">
      {/* Position labels */}
      <div className="absolute left-[-40px] top-0 bottom-0 flex flex-col pointer-events-none">
        {[1, 2, 3].map(pos => (
          <div key={pos} className="h-14 flex items-center justify-end pr-2 text-white/30 font-bold text-sm">
            {pos === 1 ? '1st' : pos === 2 ? '2nd' : '3rd'}
          </div>
        ))}
      </div>

      <div className="relative w-full flex-1 flex flex-col gap-2 p-2 rounded-2xl border-2 border-dashed border-white/20 bg-black/20">
        <AnimatePresence>
          {tikis.map((tiki, index) => {
            const isValid = selectedCard ? isValidTarget(selectedCard.type, index, tikis.length) : false;
            
            return (
              <motion.div
                key={tiki.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, y: 200 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                onClick={() => handleTikiClick(tiki.id, index)}
                style={{ backgroundColor: tiki.color }}
                className={`flex items-center justify-center h-12 w-full rounded-xl font-display font-bold shadow-lg shadow-black/50 border-2 border-white/20 relative group
                  ${selectedCard ? (isValid ? 'cursor-pointer hover:scale-105 ring-4 ring-white animate-pulse' : 'opacity-30 cursor-not-allowed') : 'cursor-default'}
                `}
              >
                <span className="drop-shadow-md tracking-wider flex items-center gap-2">
                  <span className="text-xl opacity-50">{tiki.symbol === 'Starfish' ? '⭐' : tiki.symbol === 'Shell' ? '🐚' : '🐟'}</span>
                  {tiki.name}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {removedTikis.length > 0 && (
        <div className="mt-8 flex gap-2 w-full justify-center opacity-50 flex-wrap">
          {removedTikis.map(t => (
            <div key={t.id} style={{ backgroundColor: t.color }} className="w-6 h-6 rounded-md shadow flex items-center justify-center text-[10px]">
              {t.symbol === 'Starfish' ? '⭐' : t.symbol === 'Shell' ? '🐚' : '🐟'}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function isValidTarget(action: string, index: number, total: number) {
  if (action === 'TOAST') return index === total - 1;
  if (action === 'TOPPLE') return index < total - 1; // Can't topple bottom
  if (action === 'UP1' || action === 'UP2' || action === 'UP3') return index > 0; // Can't move top up
  return false;
}
