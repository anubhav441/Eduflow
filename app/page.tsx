import { supabase } from '@/lib/supabase';
import Sidebar from '@/components/Sidebar';
import CourseCard from '@/components/CourseCard';
import { HeroTile, PerformanceTile } from '@/components/BentoTiles';

export default async function Page() {
  const { data: courses } = await supabase.from('courses').select('*').order('created_at');

  return (
    <div className="min-h-screen bg-[#fcfcfd] flex flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 md:ml-20 lg:ml-72 p-4 md:p-8 lg:p-12 pb-32 md:pb-12">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <HeroTile />
            <PerformanceTile />
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-zinc-900 tracking-tighter uppercase">Active Courses</h2>
            <div className="h-px flex-1 bg-zinc-100 mx-6 hidden sm:block" />
            <button className="text-xs font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition-colors">Explore All</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses?.map((course, idx) => (
              <CourseCard key={course.id} course={course} index={idx} />
            ))}
          </div>
          
        </div>
      </main>
    </div>
  );
}