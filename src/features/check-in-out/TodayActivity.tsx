import { Spinner } from "@cassini-ui/react";
import TodayItem from "./TodayItem";
import { useTodayActivity } from "./useTodayActivity";

export default function TodayActivity() {
  const { activities = [], isPending } = useTodayActivity();

  return (
    <div className="col-span-2 col-start-1 flex min-h-0 flex-col gap-6 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-8 pt-6 pb-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-(--color-grey-700)">Today</h2>
      </div>

      {!isPending ? (
        activities.length > 0 ? (
          <ul className="overflow-x-hidden overflow-y-auto [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden">
            {activities.map((activity) => (
              <TodayItem activity={activity} key={activity.id} />
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-center text-lg font-medium text-(--color-grey-600)">
            No activity today...
          </p>
        )
      ) : (
        <Spinner className="mx-auto my-12 block" />
      )}
    </div>
  );
}
