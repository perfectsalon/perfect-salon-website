import { useEffect, useRef, useState } from 'react'
import { groomingPackages, serviceCategories } from '../data/services'
import { Modal } from './Modal'

const PACKAGES_TAB = 'packages'

const tabs = [
  ...serviceCategories.map((c) => ({ id: c.id, label: c.title })),
  { id: PACKAGES_TAB, label: 'Grooming Packages' },
]

export function PriceListModal({
  categoryId,
  onClose,
}: {
  categoryId: string | null
  onClose: () => void
}) {
  return (
    <Modal
      open={categoryId !== null}
      onClose={onClose}
      title="Full Price List"
      subtitle="All prices in BDT"
    >
      {categoryId !== null ? (
        <PriceListContent key={categoryId} initialTab={categoryId} />
      ) : null}
    </Modal>
  )
}

function PriceListContent({ initialTab }: { initialTab: string }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const category = serviceCategories.find((c) => c.id === activeTab)

  useEffect(() => {
    tabRefs.current[activeTab]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeTab])

  return (
    <>
      <div className="sticky top-0 z-10 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div
          role="tablist"
          aria-label="Price categories"
          className="no-scrollbar flex gap-2 overflow-x-auto px-5 py-3 sm:px-7"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-ink text-white'
                    : 'border border-ink/15 text-ink/70 hover:border-gold hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-5 py-5 sm:px-7 sm:py-6">
        {category ? (
          <ul className="divide-y divide-ink/10">
            {category.items.map((item) => (
              <li key={item.name} className="py-3.5">
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-medium text-ink sm:text-[0.95rem]">
                    {item.name}
                  </span>
                  <span
                    className="hidden min-w-6 flex-1 border-b border-dotted border-ink/25 sm:block"
                    aria-hidden
                  />
                  <span className="ml-auto shrink-0 text-sm font-semibold tabular-nums text-gold-dark sm:ml-0 sm:text-[0.95rem]">
                    {item.price}
                  </span>
                </div>
                {item.note ? (
                  <p className="mt-1 text-xs text-ink/50">{item.note}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {groomingPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="flex flex-col rounded-lg border border-ink/10 bg-white p-5"
              >
                <h4 className="whitespace-nowrap font-heading text-[0.95rem] font-semibold text-ink">
                  {pkg.title}
                </h4>
                <ul className="mt-3 flex-1 space-y-2">
                  {pkg.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-3 text-xs text-ink/75"
                    >
                      <span>{item.name}</span>
                      <span className="shrink-0 tabular-nums text-ink/50">{item.price}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-end justify-between border-t border-ink/10 pt-4">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wider text-ink/45">Total</p>
                    <p className="text-sm text-ink/50 line-through">{pkg.total}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[0.65rem] uppercase tracking-wider text-gold-dark">
                      Offer Price
                    </p>
                    <p className="font-heading text-xl font-bold text-ink">{pkg.offer}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
