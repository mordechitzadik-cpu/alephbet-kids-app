import './globals.css';

export const metadata = {
  title: 'אלף-בית לילדים',
  description: 'למידת האותיות, צלילים וניקוד לילדים עם חוויית משחק',
  manifest: '/manifest.webmanifest',
  icons: [{ rel: 'icon', url: '/favicon.ico' }]
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        {/* החלת העדפות נגישות לפני ציור המסך (מונע "הבזק" עיצובי) */}
        <script dangerouslySetInnerHTML={{
          __html: `
          (function(){
            try {
              var doc = document.documentElement;
              var c = localStorage.getItem('pref-contrast');
              var f = localStorage.getItem('pref-font');
              if (c === 'high') doc.setAttribute('data-contrast','high');
              if (f === 'xl') doc.setAttribute('data-font','xl');
            } catch(e) {}
          })();`
        }} />
        {/* פונטים לכותרות וטקסט */}
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&family=Noto+Sans+Hebrew:wght@400;600;800&display=swap" rel="stylesheet"/>
      </head>
      <body className="font-sans bg-gradient-to-br from-[#fdf1f1] via-[#f5fbff] to-[#f7fff4] min-h-screen">
        {children}
      </body>
    </html>
  );
}
