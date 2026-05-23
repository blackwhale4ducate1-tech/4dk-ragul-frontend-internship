'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface LifelinesProps {
  fiftyFiftyUsed: boolean;
  skipUsed: boolean;
  onFiftyFifty: () => void;
  onSkip: () => void;
  disabled: boolean;
}

export const Lifelines: React.FC<LifelinesProps> = ({
  fiftyFiftyUsed,
  skipUsed,
  onFiftyFifty,
  onSkip,
  disabled,
}) => {
  return (
    <div className="fixed bottom-4 left-4 z-40">
      <Card className="bg-slate-900/80 border-slate-700 p-4">
        <div className="flex gap-3">
          {/* 50/50 Button */}
          <Button
            onClick={onFiftyFifty}
            disabled={fiftyFiftyUsed || disabled}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              fiftyFiftyUsed
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            <span>50/50</span>
            {fiftyFiftyUsed && <span className="text-xs">Used</span>}
          </Button>

          {/* Skip Button */}
          <Button
            onClick={onSkip}
            disabled={skipUsed || disabled}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
              skipUsed
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            <span>Skip</span>
            {skipUsed && <span className="text-xs">Used</span>}
          </Button>
        </div>
      </Card>
    </div>
  );
};
