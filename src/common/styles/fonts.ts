import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google';

export const jakartaSans = Plus_Jakarta_Sans({
  variable: '--jakartaSans-font',
  subsets: ['latin'],
  display: 'swap',
});

export const editorialSerif = Instrument_Serif({
  variable: '--editorial-serif',
  weight: '400',
  style: 'italic',
  subsets: ['latin'],
  display: 'swap',
});
