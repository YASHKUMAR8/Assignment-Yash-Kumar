export default function SkeletonCard() {
  return (
    <div className='bg-white border border-gray-200 shadow-sm rounded-xl p-5 animate-pulse h-full'>
      <div className='w-full h-52 bg-gray-200 rounded-md mb-4'></div>
      <div className='space-y-3'>
        <div className='h-6 bg-gray-200 rounded-md w-3/4'></div>
        <div className='h-4 bg-gray-200 rounded-md w-1/2'></div>
        <div className='h-8 bg-gray-200 rounded-md w-1/3 pt-4 mt-auto'></div>
      </div>
    </div>
  );
}