import localFont from 'next/font/local';

export const timelessSans = localFont({
  src: './fonts/TimelessSansVF.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-timeless-sans',
  display: 'swap',
});

export const timelessSerif = localFont({
  src: [
    {
      path: './fonts/TimelessSerifVF.woff2',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: './fonts/TimelessSerifItalicVF.woff2',
      weight: '100 900',
      style: 'italic',
    },
  ],
  variable: '--font-timeless-serif',
  display: 'swap',
});

export const dmMono = localFont({
  src: [
    {
      path: './fonts/DMMono-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/DMMono-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
  variable: '--font-dm-mono',
  display: 'swap',
});
