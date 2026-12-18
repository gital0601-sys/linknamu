import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

const profile = {
  name: "낙타",
  bio: "초보 개발자 : AI 학습 및 와인에 관심이 많아요",
};

const links = [
  { title: "😉 깃허브", url: "https://github.com/gital0601-sys" },
  { title: "😁 블로그", url: "https://blog.naver.com/gital0601" },
  {
    title: "🍷 Vivino",
    url: "https://www.vivino.com/users/taeug.ra",
  },
];

export default function Home() {
  return (
    <main className="relative isolate mx-auto flex min-h-[100dvh] w-full max-w-md flex-col items-center px-7 py-16 sm:py-24">
      {/* 유리 카드 뒤로 비치는 은은한 색 번짐 */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[38%] h-72 w-72 -translate-x-[85%] rounded-full bg-orange-300/30 blur-3xl dark:bg-orange-500/15" />
        <div className="absolute left-1/2 top-[55%] h-72 w-72 -translate-x-[10%] rounded-full bg-rose-300/30 blur-3xl dark:bg-rose-500/15" />
      </div>
      <ProfileHeader name={profile.name} bio={profile.bio} />
      <ul className="mt-12 flex w-full flex-col gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
