import Head from 'next/head'
import HomePage from '../components/HomePage'

export default function Home() {
  return (
    <>
      <Head>
        <title>Balaji Balasubramaniam</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <HomePage/>
      </main>
    </>
  )
}
