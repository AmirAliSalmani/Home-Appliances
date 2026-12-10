"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap page page--narrow">
      <h1>مشکلی پیش آمد</h1>
      <p className="lead">لطفاً دوباره تلاش کنید.</p>
      <button type="button" className="btn btn--primary" onClick={reset}>
        تلاش دوباره
      </button>
    </div>
  );
}
