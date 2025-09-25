import Image from 'next/image';
import { WorkerType } from '@/types/workers';

interface WorkerCardProps {
  worker: WorkerType;
}

export default function WorkerCard({ worker }: WorkerCardProps) {
  const finalPrice = Math.round(worker.pricePerDay * 1.18);

  return (
    <div className='group flex flex-col h-full bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'>
      <div className='w-full h-52 relative'>
        <Image
          src={worker.image}
          alt={worker.name}
          fill
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
        className='object-cover group-hover:scale-105 transition-transform duration-300'
          loading='lazy'
        />
      </div>
      <div className='p-5 flex flex-col flex-grow'>
        <h3 className='text-lg font-bold text-gray-800'>{worker.name}</h3>
        <p className='mt-1 text-blue-600 font-semibold'>{worker.service}</p>
        <div className='mt-auto pt-4'>
          <p className='text-xl font-extrabold text-gray-900'>
            ₹{finalPrice}{' '}
            <span className='text-sm font-normal text-gray-500'>/ day</span>
          </p>
        </div>
      </div>
    </div>
  );
}