export default function PageShimmer({ landing = false }: { landing?: boolean }) {
  return (
    <main aria-busy="true" className="min-h-[70svh] bg-[#f4f9ef] px-5 pb-16 pt-24 sm:px-8 lg:px-[8%]">
      <span className="sr-only" role="status">Loading page</span>
      <div aria-hidden="true" className="mx-auto max-w-[1200px]">
        <section className={`rounded-[24px] border border-[#e5ecdf] bg-white/50 p-5 sm:p-8 ${landing ? 'min-h-[360px] sm:min-h-[480px]' : ''}`}>
          <span className="workspace-skeleton-block mb-5 block h-5 w-36 rounded-full" />
          <span className="workspace-skeleton-block mb-3 block h-10 w-full max-w-2xl rounded-xl sm:h-14" />
          <span className="workspace-skeleton-block mb-2 block h-4 w-full max-w-lg rounded" />
          <span className="workspace-skeleton-block block h-4 w-4/5 max-w-md rounded" />
          {!landing && <span className="workspace-skeleton-block mt-7 block h-11 w-36 rounded-full" />}
        </section>
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div className="overflow-hidden rounded-[20px] border border-[#e5ecdf] bg-white/65 p-3" key={index}>
              <span className="workspace-skeleton-block block aspect-[1.45/1] rounded-2xl" />
              <span className="workspace-skeleton-block mt-4 block h-5 w-3/4 rounded" />
              <span className="workspace-skeleton-block mt-2 block h-4 w-1/2 rounded" />
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}
