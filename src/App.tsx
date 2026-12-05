import { useCallback, useState } from 'react'
import { About } from './components/About'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { PriceListModal } from './components/PriceListModal'
import { Products } from './components/Products'
import { Services } from './components/Services'
import { Testimonials } from './components/Testimonials'
import { serviceCategories } from './data/services'

export default function App() {
  const [priceListTab, setPriceListTab] = useState<string | null>(null)
  const openPriceList = useCallback((categoryId?: string) => {
    setPriceListTab(categoryId ?? serviceCategories[0].id)
  }, [])
  const closePriceList = useCallback(() => setPriceListTab(null), [])
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services onSelect={openPriceList} />
        <Products />
        <About />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />

      <PriceListModal categoryId={priceListTab} onClose={closePriceList} />
    </>
  )
}
