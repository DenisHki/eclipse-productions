import { useLanguage } from "../../i18n/LanguageContext";

export default function ClosedBanner({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const { t } = useLanguage();

  const styles =
    variant === "dark"
      ? "border-[#e1bd8f]/60 bg-black/60 backdrop-blur-sm"
      : "border-yellow-500/60 bg-yellow-500/10 mx-4 md:mx-0 mt-6 mb-6";
  const titleColor = variant === "dark" ? "text-[#e1bd8f]" : "text-yellow-800";
  const textColor = variant === "dark" ? "text-gray-200" : "text-gray-800";

  return (
    <div
      role="alert"
      className={`rounded-lg border p-3 sm:p-4 text-center ${styles}`}
    >
      <h2 className={`text-sm sm:text-lg font-semibold ${titleColor}`}>
        {t.closedNotice.title}
      </h2>
      <p className={`mt-1 text-xs sm:text-sm ${textColor}`}>
        {t.closedNotice.text}
      </p>
    </div>
  );
}