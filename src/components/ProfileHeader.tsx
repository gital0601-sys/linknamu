import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
};

export default function ProfileHeader({ name, bio }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 낙타 얼굴이 원의 중앙에 오도록 확대해서 위치를 맞춤 */}
      <div className="relative h-32 w-32 overflow-hidden rounded-full bg-[#dceef9] shadow-[0_12px_32px_-12px_rgba(154,91,52,0.45)] ring-4 ring-white/70 dark:ring-white/15">
        <Image
          src="/camel.png"
          alt={`${name} 프로필 사진`}
          width={384}
          height={384}
          priority
          className="absolute left-[-227px] top-[29px] max-w-none"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] font-bold leading-tight tracking-tight">{name}</h1>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-[#7a6558] dark:text-[#c3ada0]">{bio}</p>
    </header>
  );
}
