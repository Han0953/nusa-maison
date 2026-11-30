import { SkeletonCardGrid } from '@/components/ui/Feedback';

export default function StorefrontLoading() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 flex flex-col gap-8">
      <div className="h-10 w-64 bg-surface animate-pulse" />
      <SkeletonCardGrid count={6} />
    </div>
  );
}
