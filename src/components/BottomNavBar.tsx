import React from 'react';
import { Newspaper, Calendar, Ticket, ShoppingBag } from 'lucide-react';

export type TabId = 'news' | 'schedule' | 'tickets' | 'store';

interface BottomNavBarProps {
  activeTab: TabId;
  setActiveTab: (tabId: TabId) => void;
  cartCount: number;
}

interface TabItem {
  id: TabId;
  label: string;
  icon: React.ComponentType<any>;
  badge?: number;
}

export default function BottomNavBar({ activeTab, setActiveTab, cartCount }: BottomNavBarProps) {
  const tabs: TabItem[] = [
    { id: 'news', label: 'News', icon: Newspaper },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'tickets', label: 'Tickets', icon: Ticket },
    { id: 'store', label: 'Store', icon: ShoppingBag, badge: cartCount }
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center bg-white px-3 pb-3 pt-2.5 border-t-2 border-csk-blue z-50 shadow-[0px_-4px_10px_rgba(0,0,0,0.1)]">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`btn-nav-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center rounded-full px-5 py-1.5 transition-all duration-150 active:scale-90 relative ${
              isActive
                ? 'bg-csk-yellow text-csk-blue font-bold shadow-sm border border-csk-blue'
                : 'text-csk-gray-text hover:bg-csk-bg'
            }`}
          >
            <div className="relative">
              <IconComponent className={`w-5.5 h-5.5 ${isActive ? 'animate-pulse' : ''}`} />
              
              {/* Conditional badge tag (e.g., shopping cart total items count) */}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-red-600 text-white font-sans text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {tab.badge}
                </span>
              )}
            </div>
            
            <span className="font-headline text-[11px] uppercase tracking-wider mt-0.5 leading-none">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
