export function TrackOrderStub() {
  return (
    <section id="track" className="ym-section">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div
          id="combos"
          className="rounded-xl border border-line bg-surface-soft px-5 py-7 sm:px-8"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="min-w-0 md:max-w-md">
              <h2 className="text-xl font-extrabold text-foreground">
                Track Your Order
              </h2>
              <p className="mt-1 text-sm text-muted">
                Enter your order ID to see shipping status (sample UI).
              </p>
            </div>
            <form className="ym-touch-row flex w-full max-w-md shrink-0 gap-2 md:ml-auto">
              <input
                type="text"
                placeholder="e.g. AIMIL-20481"
                className="ym-touch-target min-w-0 flex-1 rounded-md border border-line bg-white px-4 text-sm outline-none focus:border-brand"
                aria-label="Order ID"
              />
              <button
                type="button"
                className="ym-btn ym-touch-target rounded-md bg-cta px-5 text-sm font-bold text-white"
              >
                Track
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
