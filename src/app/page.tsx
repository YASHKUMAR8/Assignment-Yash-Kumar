'use client';

import { useState, useMemo } from 'react';
import { WorkerType } from '@/types/workers';

import Navbar from '@/components/Navbar';
import WorkerCard from '@/components/WorkerCard';
import SkeletonCard from '@/components/SkeletonCard';
import useWorkers from '@/hooks/useWorkers';

import ServiceFilters from '@/components/ServiceFilters';
import Pagination from '@/components/Pagination';

const ITEMS_PER_PAGE = 9;

export default function WorkersPage() {
  const { data: workersData, isLoading, error } = useWorkers();

   /*
  // This is the old data loading logic, commented out as required.
  const [workersData, setWorkersData] = useState<WorkerType[]>([])
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await import('../../workers.json')
        setWorkersData(response.default)
      } catch (error) {
        console.error('Failed to load workers:', error)
      }
    }
    loadData()
  }, [])
  */

  // State for filters and pagination
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<number>(5000);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredWorkers = useMemo(() => {
    if (!workersData) return [];
    return workersData
      .filter(worker => serviceFilter === 'all' || worker.service === serviceFilter)
      .filter(worker => worker.pricePerDay <= priceFilter)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [workersData, serviceFilter, priceFilter]);

  const paginatedWorkers = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredWorkers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredWorkers, currentPage]);

  return (
    <div className='min-h-screen bg-gray-50 text-gray-800'>
      <Navbar />
      <main className='container mx-auto px-4 py-8 pt-28'>
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl'>
            Find Your Skilled Professional
          </h1>
          <p className='mt-4 max-w-2xl mx-auto text-xl text-gray-500'>
            Browse our catalog of verified and experienced workers.
          </p>
        </div>

        <ServiceFilters
          serviceFilter={serviceFilter}
          setServiceFilter={setServiceFilter}
          priceFilter={priceFilter}
          setPriceFilter={setPriceFilter}
          resetPage={() => setCurrentPage(1)}
        />
        
        {error && (
          <div className='text-center text-red-600 bg-red-100 p-4 rounded-lg my-8'>
            <p><strong>Error:</strong> {error}</p>
            <p>Could not fetch worker data. Please try reloading the page.</p>
          </div>
        )}

        <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>
          {isLoading ? (
            Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          ) : (
            paginatedWorkers.map((worker: WorkerType) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))
          )}
        </div>
        
        {/* If there are no results after filtering, show a message */}
        {!isLoading && filteredWorkers.length === 0 && (
          <div className='text-center col-span-full py-12'>
              <h3 className='text-2xl font-semibold text-gray-500'>No workers found.</h3>
              <p className='text-gray-400 mt-2'>Try adjusting your filters.</p>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalItems={filteredWorkers.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
        />
      </main>
    </div>
  );
}