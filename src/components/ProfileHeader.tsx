type ProfileHeaderProps = {
  name: string;
  bio: string;
};

export default function ProfileHeader({ name, bio }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 더미 프로필 사진: 나중에 실제 이미지로 교체 */}
      <div
        aria-hidden="true"
        className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-5xl font-bold text-white"
      >
        {name.charAt(0)}
      </div>
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">{bio}</p>
    </header>
  );
}
