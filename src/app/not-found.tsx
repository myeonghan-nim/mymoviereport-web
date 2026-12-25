import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="font-display text-4xl font-normal">찾는 화면이 없습니다</h1>
      <p className="mt-2 text-ink-soft">주소가 바뀌었거나 지워진 글일 수 있습니다.</p>
      <Link href="/" className="btn mt-6">
        홈으로 가기
      </Link>
    </div>
  );
}
