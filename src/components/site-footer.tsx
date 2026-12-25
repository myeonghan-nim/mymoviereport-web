const LINKS = [
  ["원본 백엔드", "https://github.com/MYMOVIEREPORT/mymoviereport-backend"],
  ["원본 프런트엔드", "https://github.com/MYMOVIEREPORT/mymoviereport-frontend"],
  ["API 코드", "https://github.com/myeonghan-nim/mymoviereport-api"],
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line py-8 text-sm text-ink-soft">
      <div className="shell flex flex-col gap-2">
        <p>
          영화 정보는 2019년에 영화진흥위원회와 네이버에서 받은 자료이고, 포스터는 네이버 이미지 서버의 주소를
          가리킵니다.
        </p>
        <p>2019년 팀 프로젝트를 Rust와 Next.js로 다시 만들었습니다.</p>
        <ul className="flex flex-wrap gap-x-4">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="underline underline-offset-4 hover:text-seat">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
