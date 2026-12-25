"use client";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="py-16 text-center">
      <h1 className="font-display text-4xl font-normal">화면을 그리지 못했습니다</h1>
      <p className="mt-2 text-ink-soft">서버가 답하지 않았습니다. 잠시 뒤 다시 시도해 주세요.</p>
      <button type="button" onClick={() => retry()} className="btn mt-6">
        다시 시도
      </button>
    </div>
  );
}
