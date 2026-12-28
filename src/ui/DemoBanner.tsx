import { HiOutlineInformationCircle } from "react-icons/hi2";
import { DEMO_ERROR_MESSAGE } from "../utils/demoGuard";

export default function DemoBanner() {
  return (
    <div
      role="status"
      className="mt-auto flex items-start gap-2.5 rounded-(--border-radius-md) border border-yellow-700/20 bg-yellow-100 p-3 text-xs leading-relaxed font-medium text-yellow-700"
    >
      <HiOutlineInformationCircle className="mt-0.5 size-4 shrink-0" />
      <p>{DEMO_ERROR_MESSAGE}</p>
    </div>
  );
}
