type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-3xl border border-white/70 bg-white/45 px-6 py-5 text-center font-semibold shadow-[0_8px_24px_-12px_rgba(154,91,52,0.3)] backdrop-blur-xl transition duration-200 hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(154,91,52,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 motion-safe:hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      {title}
    </a>
  );
}
