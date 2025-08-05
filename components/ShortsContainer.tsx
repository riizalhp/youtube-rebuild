
import React, { useMemo } from 'react';
import { Short, Ad } from '../types';
import ShortsPlayer from './ShortsPlayer';
import ShortsAdPlayer from './ShortsAdPlayer';

interface ShortsContainerProps {
  shorts: Short[];
  ads: Ad[];
}

const ShortsContainer: React.FC<ShortsContainerProps> = ({ shorts, ads }) => {

  const shortsWithAds = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const activeAds = ads.filter(ad => {
        if (ad.placement !== 'short') return false;
        const hasStarted = !ad.startDate || ad.startDate <= todayStr;
        const hasNotEnded = !ad.endDate || ad.endDate >= todayStr;
        return hasStarted && hasNotEnded;
    });

    if (activeAds.length === 0) {
      return shorts.map(item => ({ type: 'short' as const, data: item }));
    }

    const interspersed: ({ type: 'short'; data: Short } | { type: 'ad'; data: Ad })[] = [];
    let adIndex = 0;

    shorts.forEach((short, index) => {
      interspersed.push({ type: 'short', data: short });
      if ((index + 1) % 3 === 0) {
        interspersed.push({ type: 'ad', data: activeAds[adIndex % activeAds.length] });
        adIndex++;
      }
    });

    return interspersed;
  }, [shorts, ads]);


  return (
    <div className="fixed inset-0 top-16 bg-dark-1 z-30">
        <div className="h-full w-full max-w-md mx-auto overflow-y-auto snap-y snap-mandatory scroll-smooth">
          {shortsWithAds.map((item, index) => {
            if (item.type === 'short') {
              return <ShortsPlayer key={`short-${item.data.id}-${index}`} short={item.data} />;
            } else {
              return <ShortsAdPlayer key={`ad-${item.data.id}-${index}`} ad={item.data} />;
            }
          })}
        </div>
    </div>
  );
};

export default ShortsContainer;
