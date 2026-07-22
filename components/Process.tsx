const steps = [
  { id: 1, title: 'Free Counselling' },
  { id: 2, title: 'Profile Evaluation' },
  { id: 3, title: 'College Selection' },
  { id: 4, title: 'Documentation' },
  { id: 5, title: 'Application Submission' },
  { id: 6, title: 'Admission Letter' },
  { id: 7, title: 'Fee Guidance' },
  { id: 8, title: 'Visa Process' },
  { id: 9, title: 'Travel Assistance' },
  { id: 10, title: 'University Joining' },
];

export default function Process() {
  return (
    <section id="process" className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[24px] p-8 lg:p-12 text-white relative overflow-hidden shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <span className="font-poppins text-xs font-bold uppercase tracking-tighter mb-2 block text-slate-400">
              How It Works
            </span>
            <h2 className="text-3xl font-bold font-heading mb-4">
              Transparent Admission Process
            </h2>
            <p className="text-sm text-slate-400">
              A step-by-step seamless journey from your first consultation to your first day at the university.
            </p>
          </div>

          <div className="relative z-10">
            {/* Horizontal Line for Desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 z-0"></div>

            <div className="flex flex-col lg:flex-row flex-nowrap overflow-x-auto pb-4 pt-2 gap-4 lg:gap-0 lg:justify-between hide-scrollbar relative z-10 snap-x">
              {steps.map((step, idx) => (
                <div key={idx} className="flex-shrink-0 w-full sm:w-1/2 lg:w-auto flex flex-row lg:flex-col items-center gap-4 snap-center relative">
                  {/* Vertical Line for Mobile */}
                  {idx !== steps.length - 1 && (
                    <div className="lg:hidden absolute left-5 top-10 w-px h-full bg-white/10 z-0"></div>
                  )}
                  
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-white shadow-lg shrink-0 relative z-10 outline outline-4 outline-slate-900">
                    {step.id}
                  </div>
                  <div className="bg-white/5 border border-white/10 p-3 rounded-xl backdrop-blur-sm lg:w-32 text-left lg:text-center shrink-0 w-full lg:-mt-2 transition-transform hover:-translate-y-1">
                    <h3 className="font-semibold text-xs text-slate-300">{step.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
