import Image from 'next/image';
import { ShieldCheck, Users, Search, BookOpen, FileText, Send, Plane, GraduationCap, Banknote, Home, HelpCircle } from 'lucide-react';

const reasons = [
  { title: 'Complete Admission Assistance', icon: <GraduationCap className="w-6 h-6" /> },
  { title: 'Experienced Counsellors', icon: <Users className="w-6 h-6" /> },
  { title: 'Transparent Process', icon: <ShieldCheck className="w-6 h-6" /> },
  { title: 'College Selection', icon: <Search className="w-6 h-6" /> },
  { title: 'Documentation Support', icon: <FileText className="w-6 h-6" /> },
  { title: 'Application Guidance', icon: <Send className="w-6 h-6" /> },
  { title: 'NEET Counselling', icon: <BookOpen className="w-6 h-6" /> },
  { title: 'Visa Assistance', icon: <Plane className="w-6 h-6" /> },
  { title: 'Education Loan Guidance', icon: <Banknote className="w-6 h-6" /> },
  { title: 'Hostel Assistance', icon: <Home className="w-6 h-6" /> },
  { title: 'Travel Assistance', icon: <Plane className="w-6 h-6" /> },
  { title: 'Post Admission Support', icon: <HelpCircle className="w-6 h-6" /> },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-8 lg:p-10 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            <div className="lg:w-1/3">
              <h3 className="font-poppins text-2xl text-slate-900 mb-4 font-bold">Why Choose Us?</h3>
              <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                We offer end-to-end solutions to ensure a smooth transition from an aspiring student to a medical professional. Our ethical approach and extensive network set us apart.
              </p>
              <div className="hidden lg:block relative h-64 w-full rounded-[16px] overflow-hidden border border-slate-100">
                <Image
                   src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                   alt="Team Meeting"
                   fill
                   className="object-cover"
                />
              </div>
            </div>
            
            <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-3 w-full">
              {reasons.map((reason, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl flex flex-col gap-2 border border-slate-100 hover:border-primary/30 transition-colors group">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    {reason.icon}
                  </div>
                  <span className="text-sm font-bold text-slate-900 leading-tight">{reason.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
