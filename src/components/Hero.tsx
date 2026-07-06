import { HeroIllustration } from "./HeroIllustration";

interface HeroProps {
  onStartClick: () => void;
}

export function Hero({ onStartClick }: HeroProps) {
  return (
    <div className="flex flex-col items-center px-4 pb-4 pt-10 text-center sm:pt-16">
      <h2 className="text-2xl font-extrabold leading-snug text-slate-900 dark:text-slate-100 sm:text-3xl">
        운동, 독서, 물 마시기..
        <br />
        작심삼일로 끝나는 습관들이 있나요?
      </h2>
      <p className="mt-3 max-w-sm text-sm text-slate-500 dark:text-slate-400">
        만들고 싶은 습관을 등록하고 매일 체크만 하세요. 연속 기록이 쌓이는 걸
        보면 멈추기 아까워질 거예요.
      </p>

      <button
        onClick={onStartClick}
        className="mt-6 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-slate-900"
      >
        습관 스트릭 시작하기
      </button>

      <div className="mt-8 flex justify-center rounded-[2.5rem] bg-white px-6 py-8 shadow-sm dark:bg-slate-100">
        <HeroIllustration />
      </div>
    </div>
  );
}
