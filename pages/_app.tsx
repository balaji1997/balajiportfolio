import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { Poppins, Lato, Oswald, Noto_Serif } from '@next/font/google'
var classNames = require('classnames');

const poppins = Poppins({ 
  weight: ['800', '100', '200', '400', '300', '500', '600', '700'],
  subsets: ['latin'],
 })

 
 
//  const poppins = Lato({ 
//   weight: ["100", "300", "400", "700", "900", "300", "400"],
//   subsets: ['latin'],
//  })

//  const poppins = Oswald({ 
//   weight: ["300", "400", "700", "300", "400", "700"],
//   subsets: ['latin'],
//  })

export default function App({ Component, pageProps }: AppProps) {
  return <div className={classNames(poppins.className)}>
    <Component {...pageProps} />
  </div>
}
