import Image from 'next/image';
import { MapPin } from 'lucide-react';

const destinations = [
  {
    country: 'India',
    description: 'Admission guidance in Government, Private and Deemed Medical Colleges across all states with comprehensive counselling support.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop',
    highlight: 'Top Ranked Colleges'
  },
  {
    country: 'Nepal',
    description: 'Affordable medical education with English-medium programs and recognized universities, close to home.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Changu_Narayan_%E2%80%93_Main_Temple_-_07.jpg',
    highlight: 'No Visa Required'
  },
  {
    country: 'Bangladesh',
    description: 'Quality medical education, cost-effective tuition, and a curriculum highly familiar to Indian medical standards.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/5.%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A6%AF%E0%A6%BC_%E0%A6%B8%E0%A7%8D%E0%A6%AE%E0%A7%83%E0%A6%A4%E0%A6%BF%E0%A6%B8%E0%A7%8C%E0%A6%A7.jpg/1280px-5.%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A6%AF%E0%A6%BC_%E0%A6%B8%E0%A7%8D%E0%A6%AE%E0%A7%83%E0%A6%A4%E0%A6%BF%E0%A6%B8%E0%A7%8C%E0%A6%A7.jpg',
    highlight: 'High FMGE Passing Rate'
  },
  {
    country: 'Russia',
    description: 'Globally recognized universities offering modern infrastructure and excellent English-medium medical programs.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Saint_Basil%27s_Cathedral_in_Moscow.jpg/1280px-Saint_Basil%27s_Cathedral_in_Moscow.jpg',
    highlight: 'Advanced Infrastructure'
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary rounded-[24px] p-8 lg:p-10 shadow-sm mb-4 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 opacity-50 z-0 pointer-events-none"></div>
          <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-poppins text-xs font-bold uppercase tracking-tighter mb-2 block opacity-80">Study Destinations</span>
              <h2 className="text-3xl font-bold font-heading">
                Global Opportunities Await
              </h2>
            </div>
            <p className="text-sm opacity-90 max-w-md md:text-right">
              We provide admission assistance in India and leading international destinations offering world-class medical education.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {destinations.map((dest, idx) => (
            <div key={idx} className="group relative rounded-[24px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 bg-white border border-slate-100 flex flex-col sm:flex-row">
              <div className="relative h-48 sm:h-auto w-full sm:w-2/5 overflow-hidden shrink-0">
                <Image
                  src={dest.image}
                  alt={dest.country}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent sm:hidden"></div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between sm:hidden">
                  <h3 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" /> {dest.country}
                  </h3>
                </div>
              </div>
              <div className="p-6 flex flex-col justify-center">
                <div className="hidden sm:flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <h3 className="text-2xl font-bold font-poppins text-slate-900">{dest.country}</h3>
                </div>
                <span className="inline-block px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-slate-200 mb-3 w-max">
                  {dest.highlight}
                </span>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {dest.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
           <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">More countries and universities will be added soon.</p>
        </div>
      </div>
    </section>
  );
}
