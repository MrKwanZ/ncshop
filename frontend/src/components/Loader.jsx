const Loader = () => {
  return (
    <div className="loader-wrap" role="status" aria-live="polite" aria-label="Loading">
      {[0, 1, 2, 3].map((item) => (
        <div key={item}>
          <div className="skeleton-card" />
          <div className="skeleton-block skeleton-line" />
          <div className="skeleton-block skeleton-line" style={{ width: "60%" }} />
        </div>
      ))}
    </div>
  );
};

export default Loader;
