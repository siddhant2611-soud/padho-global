import { Stethoscope, HeartPulse, Syringe, Brain, Activity, UserPlus, FileHeart, BriefcaseMedical } from 'lucide-react';

const courses = [
  {
    title: 'MBBS',
    fullTitle: 'Bachelor of Medicine and Bachelor of Surgery',
    duration: '5.5 Years (including Internship)',
    eligibility: 'NEET Qualified',
    career: 'Doctor, Medical Officer, Hospital Practice, Higher Studies',
    icon: <Stethoscope className="w-8 h-8" />
  },
  {
    title: 'MD',
    fullTitle: 'Doctor of Medicine',
    description: 'Postgraduate degree after MBBS.',
    duration: '3 Years',
    specializations: 'Medicine, Pediatrics, Dermatology, Radiology, Psychiatry etc.',
    icon: <HeartPulse className="w-8 h-8" />
  },
  {
    title: 'MS',
    fullTitle: 'Master of Surgery',
    description: 'Postgraduate surgical specialization.',
    duration: '3 Years',
    specializations: 'General Surgery, Orthopedics, ENT, Ophthalmology etc.',
    icon: <Syringe className="w-8 h-8" />
  },
  {
    title: 'MDS',
    fullTitle: 'Master of Dental Surgery',
    description: 'Postgraduate Dental Program.',
    duration: '3 Years',
    icon: <Activity className="w-8 h-8" />
  },
  {
    title: 'DM / MCh',
    fullTitle: 'Super Specialty Medical Courses',
    description: 'Advanced specialization after MD/MS.',
    duration: '3 Years',
    icon: <Brain className="w-8 h-8" />
  },
  {
    title: 'BDS',
    fullTitle: 'Bachelor of Dental Surgery',
    career: 'Career in Dentistry',
    duration: '5 Years',
    icon: <UserPlus className="w-8 h-8" />
  },
  {
    title: 'Nursing',
    fullTitle: 'Professional Healthcare Education',
    description: 'Various UG and PG courses in Nursing.',
    icon: <FileHeart className="w-8 h-8" />
  },
  {
    title: 'Medical PG Courses',
    fullTitle: 'Postgraduate Programs',
    description: 'All postgraduate medical courses after MBBS including MD, MS, Diploma, DNB and Super Speciality guidance.',
    icon: <BriefcaseMedical className="w-8 h-8" />
  }
];

export default function Courses() {
  return (
    <section id="courses" className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-8 lg:p-10 shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="font-poppins text-sm font-bold text-slate-400 uppercase tracking-tighter mb-2 block">Top Courses</span>
            <h2 className="text-3xl font-bold font-heading text-slate-900">
              Explore Medical Programs
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md md:text-right">
            We offer comprehensive admission guidance for a wide range of undergraduate and postgraduate medical courses in top institutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {courses.map((course, idx) => (
            <div key={idx} className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 hover:border-primary/30 transition-colors group flex flex-col h-full">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {course.icon}
              </div>
              <h3 className="text-lg font-bold font-poppins text-slate-900 mb-1">{course.title}</h3>
              <p className="text-xs font-medium text-slate-500 mb-4 h-8 line-clamp-2">{course.fullTitle}</p>
              
              <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                {course.duration && (
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-slate-700">Duration: </span>
                    <span className="text-slate-500">{course.duration}</span>
                  </div>
                )}
                {course.eligibility && (
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-slate-700">Eligibility: </span>
                    <span className="text-slate-500">{course.eligibility}</span>
                  </div>
                )}
                {course.specializations && (
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-slate-700">Specializations: </span>
                    <span className="text-slate-500 line-clamp-2" title={course.specializations}>{course.specializations}</span>
                  </div>
                )}
                {course.career && (
                  <div className="text-[11px] leading-tight">
                    <span className="font-bold text-slate-700">Career: </span>
                    <span className="text-slate-500 line-clamp-2" title={course.career}>{course.career}</span>
                  </div>
                )}
                {course.description && !course.specializations && !course.career && (
                  <div className="text-[11px] leading-tight text-slate-500">
                    {course.description}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
