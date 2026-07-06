import React from 'react';

interface FoodIllustrationProps {
  dishId: string;
  variant?: number; // 0, 1, 2 for the slides
  className?: string;
}

export const FoodIllustration: React.FC<FoodIllustrationProps> = ({ dishId, variant = 0, className = '' }) => {
  const getGradientId = (name: string) => `grad-${dishId}-${variant}-${name}`;

  // Global scale/rotation changes depending on the slide variant to create a slider effect
  const transformStyle = {
    transform: variant === 1 ? 'scale(1.2) rotate(15deg)' : variant === 2 ? 'scale(1.05) translate(5px, 5px)' : 'none',
    transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
    transformOrigin: 'center'
  };

  const renderDishSVG = () => {
    switch (dishId) {
      case 'avocado-toast':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5f5f0" />
                <stop offset="100%" stopColor="#e1e1d0" />
              </linearGradient>
              <linearGradient id={getGradientId('crust')} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5a2b" />
                <stop offset="100%" stopColor="#5c3a21" />
              </linearGradient>
              <linearGradient id={getGradientId('crumb')} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d2b48c" />
                <stop offset="100%" stopColor="#c5a073" />
              </linearGradient>
              <linearGradient id={getGradientId('avo')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a3d977" />
                <stop offset="100%" stopColor="#69a03b" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Plate outline */}
              <circle cx="150" cy="150" r="120" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="6" />
              
              {/* Bread Toast */}
              <rect x="70" y="80" width="160" height="130" rx="30" fill={`url(#${getGradientId('crumb')})`} stroke={`url(#${getGradientId('crust')})`} strokeWidth="8" />
              <rect x="80" y="90" width="140" height="110" rx="20" fill="rgba(255,255,255,0.15)" />

              {/* Avocado spread slices */}
              <path d="M 90,140 Q 110,100 160,110 Q 180,120 210,105" fill="none" stroke={`url(#${getGradientId('avo')})`} strokeWidth="20" strokeLinecap="round" />
              <path d="M 85,170 Q 130,140 180,165 Q 200,180 215,160" fill="none" stroke={`url(#${getGradientId('avo')})`} strokeWidth="18" strokeLinecap="round" />
              
              {/* Heirloom tomatoes */}
              <circle cx="120" cy="120" r="14" fill="#ef4444" />
              <circle cx="120" cy="120" r="8" fill="#f87171" />
              <circle cx="175" cy="155" r="12" fill="#f97316" />
              <circle cx="175" cy="155" r="6" fill="#fb923c" />

              {/* Watermelon radishes */}
              <circle cx="145" cy="180" r="15" fill="#f43f5e" stroke="#ffffff" strokeWidth="3" />
              <circle cx="145" cy="180" r="8" fill="#e11d48" />

              {/* Spices & Microgreens (Red chili flakes & green herbs) */}
              <circle cx="110" cy="150" r="2" fill="#ef4444" />
              <circle cx="130" cy="140" r="2" fill="#b91c1c" />
              <circle cx="190" cy="130" r="2" fill="#ef4444" />
              <circle cx="160" cy="105" r="2.5" fill="#22c55e" />
              <circle cx="100" cy="115" r="2" fill="#22c55e" />
              <circle cx="150" cy="150" r="2" fill="#15803d" />
            </g>
          </>
        );

      case 'brioche-toast':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="100%" stopColor="#fef3c7" />
              </linearGradient>
              <linearGradient id={getGradientId('toast')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ea580c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Gold Plate rim */}
              <circle cx="150" cy="150" r="115" fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="4" />

              {/* Toast Slice 1 */}
              <path d="M 80,170 L 170,80 C 190,70 210,90 200,110 L 130,200 Z" fill={`url(#${getGradientId('toast')})`} filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.15))" />
              
              {/* Toast Slice 2 (layered) */}
              <path d="M 100,190 L 190,100 C 210,90 230,110 220,130 L 150,220 Z" fill={`url(#${getGradientId('toast')})`} opacity="0.9" filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.15))" />

              {/* Mascarpone dollop */}
              <path d="M 130,130 Q 150,110 170,125 Q 190,140 160,160 Q 130,160 130,130 Z" fill="#ffffff" filter="drop-shadow(1px 2px 3px rgba(0,0,0,0.1))" />

              {/* Blueberries */}
              <circle cx="110" cy="120" r="8" fill="#1e3a8a" />
              <circle cx="112" cy="118" r="3" fill="#3b82f6" />
              <circle cx="180" cy="160" r="8" fill="#1e3a8a" />
              <circle cx="182" cy="158" r="3" fill="#3b82f6" />

              {/* Strawberries */}
              <path d="M 190,120 Q 200,105 210,120 Q 200,135 190,120 Z" fill="#ef4444" />
              <circle cx="200" cy="118" r="1" fill="#fff" />
              <circle cx="196" cy="123" r="1" fill="#fff" />

              {/* Maple syrup drizzle lines */}
              <path d="M 70,130 Q 120,110 170,150 Q 220,190 230,150" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
            </g>
          </>
        );

      case 'kale-salad':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f0fdf4" />
                <stop offset="100%" stopColor="#dcfce7" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              <circle cx="150" cy="150" r="115" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="6" />

              {/* Ruffled Kale Leafs */}
              <circle cx="120" cy="120" r="45" fill="#14532d" opacity="0.85" />
              <circle cx="170" cy="130" r="42" fill="#166534" opacity="0.9" />
              <circle cx="140" cy="170" r="48" fill="#15803d" opacity="0.8" />
              <circle cx="160" cy="170" r="40" fill="#166534" opacity="0.85" />

              {/* Apple Slices */}
              <path d="M 100,110 A 25 25 0 0 1 140,90 Z" fill="#fef08a" stroke="#f87171" strokeWidth="2" />
              <path d="M 180,160 A 25 25 0 0 1 220,140 Z" fill="#fef08a" stroke="#f87171" strokeWidth="2" transform="rotate(30, 200, 150)" />

              {/* Cranberries */}
              <circle cx="105" cy="150" r="6" fill="#991b1b" />
              <circle cx="135" cy="115" r="7" fill="#b91c1c" />
              <circle cx="175" cy="110" r="6" fill="#991b1b" />
              <circle cx="185" cy="150" r="7" fill="#b91c1c" />
              <circle cx="150" cy="145" r="5" fill="#991b1b" />

              {/* Pecorino Romano Shaves */}
              <rect x="110" y="130" width="22" height="6" rx="2" fill="#f5f5f4" transform="rotate(25, 120, 133)" />
              <rect x="150" y="100" width="28" height="7" rx="2" fill="#f5f5f4" transform="rotate(-40, 164, 103)" />
              <rect x="145" y="165" width="24" height="6" rx="2" fill="#f5f5f4" transform="rotate(15, 157, 168)" />

              {/* Pine nuts */}
              <ellipse cx="120" cy="165" rx="5" ry="3" fill="#fed7aa" />
              <ellipse cx="165" cy="135" rx="5" ry="3" fill="#fed7aa" />
            </g>
          </>
        );

      case 'turkey-club':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fafaf9" />
                <stop offset="100%" stopColor="#f5f5f4" />
              </linearGradient>
              <linearGradient id={getGradientId('bread')} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Plate */}
              <circle cx="150" cy="150" r="120" fill="rgba(0,0,0,0.02)" stroke="rgba(0,0,0,0.05)" strokeWidth="3" />

              {/* Layered Sandwich side perspective */}
              {/* Bottom bread */}
              <rect x="70" y="195" width="160" height="20" rx="6" fill="url(#grad-avocado-toast-0-crumb)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
              
              {/* Greens (Lettuce) */}
              <path d="M 65,195 Q 80,185 100,195 Q 120,180 140,195 Q 160,180 180,195 Q 200,185 220,195 Q 235,185 240,195 Z" fill="#22c55e" />

              {/* Smoked Turkey layer */}
              <rect x="75" y="165" width="150" height="22" rx="4" fill="#fed7aa" />
              <line x1="110" y1="176" x2="200" y2="176" stroke="#fdba74" strokeWidth="2" />

              {/* Crispy Bacon (dark red wavy pattern) */}
              <path d="M 70,165 Q 90,150 110,165 Q 130,150 150,165 Q 170,150 190,165 Q 210,150 230,165" fill="none" stroke="#7f1d1d" strokeWidth="8" strokeLinecap="round" />

              {/* Tomatoes */}
              <rect x="80" y="142" width="45" height="15" rx="3" fill="#ef4444" />
              <rect x="135" y="142" width="40" height="15" rx="3" fill="#ef4444" />
              <rect x="185" y="142" width="40" height="15" rx="3" fill="#ef4444" />

              {/* Avocado Slices */}
              <path d="M 90,135 Q 150,128 210,135" fill="none" stroke="#84cc16" strokeWidth="10" strokeLinecap="round" />

              {/* Top bread */}
              <rect x="70" y="110" width="160" height="20" rx="6" fill="url(#grad-avocado-toast-0-crumb)" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
              <path d="M 70,110 Q 150,90 230,110 Z" fill="url(#grad-brioche-toast-0-toast)" opacity="0.9" />

              {/* Toothpick holding sandwich */}
              <line x1="150" y1="70" x2="150" y2="210" stroke="#f59e0b" strokeWidth="3" />
              <circle cx="150" cy="65" r="7" fill="#ef4444" />
            </g>
          </>
        );

      case 'margherita-pizza':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff7ed" />
                <stop offset="100%" stopColor="#ffedd5" />
              </linearGradient>
              <linearGradient id={getGradientId('crust')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d97706" />
                <stop offset="100%" stopColor="#7c2d12" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Pizza Base Crust */}
              <circle cx="150" cy="150" r="105" fill={`url(#${getGradientId('crust')})`} filter="drop-shadow(2px 5px 8px rgba(0,0,0,0.2))" />
              
              {/* Pizza Sauce */}
              <circle cx="150" cy="150" r="90" fill="#dc2626" />
              
              {/* Cheese bubbles */}
              <circle cx="110" cy="120" r="16" fill="#fcfcfc" opacity="0.95" />
              <circle cx="190" cy="130" r="18" fill="#fcfcfc" opacity="0.95" />
              <circle cx="130" cy="180" r="15" fill="#fcfcfc" opacity="0.95" />
              <circle cx="170" cy="175" r="14" fill="#fcfcfc" opacity="0.95" />
              <circle cx="150" cy="110" r="12" fill="#fcfcfc" opacity="0.95" />

              {/* Basil Leaves */}
              <path d="M 120,140 Q 130,120 140,145 Q 125,155 120,140 Z" fill="#15803d" />
              <path d="M 170,120 Q 155,105 160,130 Q 180,135 170,120 Z" fill="#15803d" />
              <path d="M 160,190 Q 180,180 185,200 Q 165,205 160,190 Z" fill="#15803d" />
              <path d="M 110,170 Q 95,185 115,190 Q 120,170 110,170 Z" fill="#15803d" />

              {/* Oil drizzle */}
              <path d="M 100,150 Q 150,165 200,150" fill="none" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
            </g>
          </>
        );

      case 'truffle-pasta':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fafaf9" />
                <stop offset="100%" stopColor="#e7e5e4" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Premium dark ceramic bowl */}
              <circle cx="150" cy="150" r="115" fill="#1c1917" filter="drop-shadow(3px 6px 10px rgba(0,0,0,0.3))" />
              <circle cx="150" cy="150" r="95" fill="#292524" />

              {/* Swirled Pasta Loops */}
              <path d="M 100,140 Q 130,90 170,120 Q 200,145 160,180 Q 110,190 120,140" fill="none" stroke="#fde047" strokeWidth="8" strokeLinecap="round" />
              <path d="M 110,150 Q 150,110 180,140 Q 200,170 150,190 Q 110,170 130,130" fill="none" stroke="#fef08a" strokeWidth="7" strokeLinecap="round" />
              <path d="M 125,125 Q 160,135 155,160 Q 140,185 115,160" fill="none" stroke="#fef08a" strokeWidth="6" strokeLinecap="round" />

              {/* Tiger shrimp (pink curves) */}
              <path d="M 90,120 Q 80,95 105,100 Q 115,115 100,130" fill="none" stroke="#fca5a5" strokeWidth="12" strokeLinecap="round" />
              <path d="M 190,160 Q 210,145 200,125 Q 185,130 180,150" fill="none" stroke="#fca5a5" strokeWidth="11" strokeLinecap="round" />

              {/* Truffle flecks (dark polygons) */}
              <polygon points="120,110 130,105 125,120" fill="#0c0a09" />
              <polygon points="170,160 182,152 176,168" fill="#0c0a09" />
              <polygon points="150,135 158,128 156,142" fill="#0c0a09" />
              <polygon points="135,170 142,166 140,178" fill="#0c0a09" />

              {/* Chili bits */}
              <circle cx="115" cy="140" r="1.5" fill="#dc2626" />
              <circle cx="165" cy="145" r="2" fill="#dc2626" />
              <circle cx="145" cy="115" r="1.5" fill="#dc2626" />
            </g>
          </>
        );

      case 'steak':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#faf5ff" />
                <stop offset="100%" stopColor="#f3e8ff" />
              </linearGradient>
              <linearGradient id={getGradientId('steak')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#450a0a" />
                <stop offset="100%" stopColor="#180000" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* White luxury ceramic plate */}
              <circle cx="150" cy="150" r="120" fill="#ffffff" filter="drop-shadow(2px 5px 8px rgba(0,0,0,0.1))" />

              {/* Potato Purée (soft cream splash) */}
              <circle cx="115" cy="165" r="45" fill="#fef08a" opacity="0.6" />
              <circle cx="130" cy="175" r="35" fill="#fef08a" opacity="0.8" />

              {/* Asparagus stems */}
              <rect x="150" y="160" width="8" height="60" rx="3" fill="#166534" transform="rotate(-45, 150, 160)" />
              <rect x="162" y="155" width="8" height="60" rx="3" fill="#15803d" transform="rotate(-45, 162, 155)" />

              {/* Juicy Steak */}
              <path d="M 90,140 C 90,110 130,90 170,110 C 200,125 210,160 170,180 C 130,200 90,170 90,140 Z" fill={`url(#${getGradientId('steak')})`} filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.25))" />

              {/* Grill marks */}
              <line x1="110" y1="125" x2="135" y2="165" stroke="#ef4444" strokeWidth="2.5" opacity="0.75" />
              <line x1="130" y1="120" x2="155" y2="160" stroke="#ef4444" strokeWidth="2.5" opacity="0.75" />
              <line x1="150" y1="120" x2="175" y2="160" stroke="#ef4444" strokeWidth="2.5" opacity="0.75" />

              {/* Rosemary sprig on top */}
              <line x1="115" y1="130" x2="175" y2="150" stroke="#14532d" strokeWidth="3" />
              <line x1="125" y1="133" x2="120" y2="123" stroke="#166534" strokeWidth="2" />
              <line x1="140" y1="138" x2="138" y2="125" stroke="#166534" strokeWidth="2" />
              <line x1="155" y1="143" x2="152" y2="130" stroke="#166534" strokeWidth="2" />

              {/* Red Wine Reduction splash */}
              <path d="M 185,170 Q 210,180 200,200 Q 170,195 185,170 Z" fill="#7f1d1d" opacity="0.8" />
            </g>
          </>
        );

      case 'mango-smoothie':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="100%" stopColor="#fef3c7" />
              </linearGradient>
              <linearGradient id={getGradientId('smoothie')} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#e11d48" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Glass Silhouette */}
              <path d="M 110,80 L 125,230 Q 127,240 150,240 Q 173,240 175,230 L 190,80 Z" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.6)" strokeWidth="3" />
              
              {/* Liquid Content */}
              <path d="M 113,95 L 124,228 Q 126,236 150,236 Q 174,236 176,228 L 187,95 Z" fill={`url(#${getGradientId('smoothie')})`} />

              {/* Mango Slice on rim */}
              <path d="M 95,90 A 25 25 0 0 1 125,70 L 115,95 Z" fill="#facc15" stroke="#ea580c" strokeWidth="2.5" />

              {/* Straw */}
              <rect x="155" y="40" width="10" height="150" rx="3" fill="#ffffff" stroke="#ef4444" strokeWidth="1.5" transform="rotate(-15, 160, 100)" />

              {/* Coconut shreds / chia specs */}
              <circle cx="130" cy="120" r="1.5" fill="#ffffff" />
              <circle cx="140" cy="140" r="1.5" fill="#000000" />
              <circle cx="160" cy="110" r="1.5" fill="#ffffff" />
              <circle cx="170" cy="130" r="1.5" fill="#000000" />
              <circle cx="150" cy="165" r="1.5" fill="#ffffff" />
            </g>
          </>
        );

      case 'cold-brew-tonic':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#e2e8f0" />
              </linearGradient>
              <linearGradient id={getGradientId('coffee')} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#451a03" />
                <stop offset="40%" stopColor="#78350f" />
                <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Ice cubes inside glass */}
              <rect x="125" y="110" width="30" height="30" rx="4" fill="rgba(255,255,255,0.7)" transform="rotate(15, 140, 125)" />
              <rect x="145" y="160" width="30" height="30" rx="4" fill="rgba(255,255,255,0.6)" transform="rotate(-10, 160, 175)" />

              {/* Glass Body */}
              <path d="M 115,70 L 125,230 Q 127,240 150,240 Q 173,240 175,230 L 185,70 Z" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.7)" strokeWidth="3.5" />

              {/* Layered Espresso & Tonic Liquid */}
              <path d="M 117,85 L 127,228 Q 128,236 150,236 Q 172,236 173,228 L 183,85 Z" fill={`url(#${getGradientId('coffee')})`} />

              {/* Tonic bubbles */}
              <circle cx="135" cy="200" r="2.5" fill="#ffffff" opacity="0.8" />
              <circle cx="160" cy="180" r="2" fill="#ffffff" opacity="0.6" />
              <circle cx="145" cy="220" r="1.5" fill="#ffffff" opacity="0.7" />
              <circle cx="150" cy="160" r="3" fill="#ffffff" opacity="0.5" />

              {/* Blood Orange Wheel */}
              <circle cx="130" cy="100" r="20" fill="#f97316" opacity="0.9" />
              <circle cx="130" cy="100" r="16" fill="#ea580c" />
              <line x1="130" y1="84" x2="130" y2="116" stroke="#fdba74" strokeWidth="1.5" />
              <line x1="114" y1="100" x2="146" y2="100" stroke="#fdba74" strokeWidth="1.5" />

              {/* Rosemary Sprig */}
              <line x1="170" y1="50" x2="145" y2="150" stroke="#047857" strokeWidth="4.5" />
              <line x1="168" y1="60" x2="182" y2="55" stroke="#065f46" strokeWidth="3" />
              <line x1="163" y1="80" x2="178" y2="75" stroke="#065f46" strokeWidth="3" />
              <line x1="158" y1="100" x2="173" y2="95" stroke="#065f46" strokeWidth="3" />
            </g>
          </>
        );

      case 'chocolate-mousse':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fafaf9" />
                <stop offset="100%" stopColor="#d6d3d1" />
              </linearGradient>
              <linearGradient id={getGradientId('mousse')} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2e1509" />
                <stop offset="100%" stopColor="#170a04" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              {/* Premium small glass cup */}
              <path d="M 115,100 L 125,210 Q 127,220 150,220 Q 173,220 175,210 L 185,100 Z" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.7)" strokeWidth="3" />

              {/* Crumble base layer */}
              <path d="M 124,195 L 125,208 Q 127,218 150,218 Q 173,218 175,208 L 176,195 Z" fill="#451a03" />

              {/* Chocolate Mousse center filling */}
              <path d="M 118,110 L 123,195 L 177,195 L 182,110 Z" fill={`url(#${getGradientId('mousse')})`} />

              {/* Cream layer on top */}
              <path d="M 117,110 Q 150,95 183,110 Q 183,122 183,122 Q 150,110 117,122 Z" fill="#f5f5f4" />

              {/* Flakes of Gold Leaf (metallic golden shapes) */}
              <polygon points="140,135 152,130 148,145 138,140" fill="#eab308" filter="drop-shadow(1px 1px 2px rgba(0,0,0,0.15))" />
              <polygon points="160,120 166,116 168,124" fill="#ca8a04" />

              {/* Cocoa powder speckles */}
              <circle cx="130" cy="115" r="1.5" fill="#2e1509" />
              <circle cx="150" cy="112" r="1" fill="#2e1509" />
              <circle cx="170" cy="116" r="1.5" fill="#2e1509" />
            </g>
          </>
        );

      case 'lemon-tart':
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fffbeb" />
                <stop offset="100%" stopColor="#fef3c7" />
              </linearGradient>
              <linearGradient id={getGradientId('curd')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              <circle cx="150" cy="150" r="115" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="4" />

              {/* Crinkled golden pastry edge */}
              <circle cx="150" cy="150" r="100" fill="none" stroke="#d97706" strokeWidth="8" strokeDasharray="10, 5" />
              <circle cx="150" cy="150" r="95" fill="#d97706" />

              {/* Yellow Lemon Curd filling */}
              <circle cx="150" cy="150" r="90" fill={`url(#${getGradientId('curd')})`} />

              {/* Toasted Meringue peaks (white with bronze shade) */}
              {/* Peak 1 */}
              <circle cx="120" cy="120" r="16" fill="#fff" />
              <circle cx="123" cy="123" r="14" fill="#fed7aa" opacity="0.7" />
              {/* Peak 2 */}
              <circle cx="180" cy="130" r="18" fill="#fff" />
              <circle cx="183" cy="133" r="16" fill="#fed7aa" opacity="0.7" />
              {/* Peak 3 */}
              <circle cx="140" cy="180" r="20" fill="#fff" />
              <circle cx="144" cy="184" r="18" fill="#fed7aa" opacity="0.7" />

              {/* Micro-curls of lemon zest */}
              <path d="M 140,110 Q 148,105 142,100" fill="none" stroke="#ca8a04" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 160,150 Q 165,145 158,140" fill="none" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
              <path d="M 115,160 Q 120,152 114,148" fill="none" stroke="#ca8a04" strokeWidth="2" strokeLinecap="round" />
            </g>
          </>
        );

      default:
        // Elegant geometric default pattern for other dishes
        return (
          <>
            <defs>
              <linearGradient id={getGradientId('bg')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f5f5f4" />
                <stop offset="100%" stopColor="#e7e5e4" />
              </linearGradient>
              <linearGradient id={getGradientId('art')} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c2410c" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${getGradientId('bg')})`} />
            <g style={transformStyle}>
              <circle cx="150" cy="150" r="100" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="10" />
              <path d="M 80,150 A 70,70 0 1,1 220,150 Z" fill={`url(#${getGradientId('art')})`} opacity="0.85" filter="drop-shadow(2px 4px 6px rgba(0,0,0,0.1))" />
              <circle cx="150" cy="150" r="30" fill="#ffffff" opacity="0.9" />
              <path d="M 110,190 Q 150,150 190,190" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            </g>
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 300 300"
      className={`food-illustration-svg ${className}`}
      style={{ display: 'block', width: '100%', height: '100%', borderRadius: 'inherit' }}
      aria-label={`Illustration of ${dishId}`}
    >
      {renderDishSVG()}
    </svg>
  );
};
