function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-live="polite">
      <span className="route-fallback-dot" aria-hidden="true" />
      <span>Loading…</span>
    </div>
  );
}

export default RouteFallback;
