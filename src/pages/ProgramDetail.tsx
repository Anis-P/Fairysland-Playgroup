import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Baby, GraduationCap, Home, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProgramDetail = () => {
  const { id } = useParams();

  const programData: Record<string, any> = {
    playgroup: {
      title: 'Playgroup',
      age: '1.5 - 2.5 Years',
      icon: <Baby size={40} className="text-primary" />,
      color: 'bg-soft-pink',
      description: 'Our playgroup program is designed to provide a smooth transition from home to school. We focus on sensory exploration and social development.',
      longDesc: 'At this age, children are naturally curious. Our playgroup curriculum is built around "Learning by Doing". We use a variety of sensory materials, music, and movement to engage their developing minds.',
      routine: [
        'Free Play & Exploration',
        'Circle Time & Songs',
        'Sensory Activities',
        'Outdoor Play',
        'Storytelling Session'
      ],
      benefits: [
        'Development of social skills',
        'Enhancement of gross and fine motor skills',
        'Language development through rhymes',
        'Building confidence in a group setting'
      ]
    },
    nursery: {
      title: 'Nursery',
      age: '2.5 - 3.5 Years',
      icon: <GraduationCap size={40} className="text-sky" />,
      color: 'bg-soft-blue',
      description: 'The nursery program introduces structured learning in a fun way, preparing children for formal schooling.',
      longDesc: 'In Nursery, we introduce basic concepts of literacy and numeracy through interactive games and creative projects. We encourage children to express themselves through art, speech, and movement.',
      routine: [
        'Phonics & Letter Recognition',
        'Number Games',
        'Creative Arts & Painting',
        'Concept Building (Colors, Shapes)',
        'Social Interaction Games'
      ],
      benefits: [
        'Foundation for reading and writing',
        'Logical thinking through puzzles',
        'Creative expression',
        'Emotional self-regulation'
      ]
    },
    daycare: {
      title: 'Daycare',
      age: '1.5 - 8 Years',
      icon: <Home size={40} className="text-accent" />,
      color: 'bg-soft-yellow',
      description: 'A safe, hygienic, and loving environment for your child while you are at work.',
      longDesc: 'Our daycare is more than just a supervision service. We provide a structured routine that includes nutritious meals, nap time, supervised play, and homework assistance for older children.',
      routine: [
        'Nutritious Lunch',
        'Rest & Nap Time',
        'Evening Snacks',
        'Supervised Outdoor Play',
        'Creative Activities / Homework Help'
      ],
      benefits: [
        'Safe and hygienic environment',
        'Balanced and nutritious meals',
        'Socializing with different age groups',
        'Peace of mind for working parents'
      ]
    }
  };

  const program = id ? programData[id] : null;

  if (!program) return <Navigate to="/programs" />;

  return (
    <div className="pt-24">
      <section className={`${program.color} py-20`}>
        <div className="container mx-auto px-4">
          <Link to="/programs" className="inline-flex items-center gap-2 text-gray-700 font-bold mb-8 hover:text-primary transition-colors">
            <ArrowLeft size={20} /> Back to Programs
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-xl shrink-0">
              {program.icon}
            </div>
            <div>
              <h1 className="text-5xl font-black text-gray-800 mb-2">{program.title}</h1>
              <p className="text-2xl font-bold text-gray-600">Age: {program.age}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Program Overview</h2>
                <p className="text-xl text-gray-600 leading-relaxed">{program.longDesc}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Daily Routine</h3>
                  <ul className="space-y-4">
                    {program.routine.map((item: string, i: number) => (
                      <li key={i} className="flex items-center gap-3 text-lg text-gray-700">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Benefits</h3>
                  <ul className="space-y-4">
                    {program.benefits.map((item: string, i: number) => (
                      <li key={i} className="flex items-center gap-3 text-lg text-gray-700">
                        <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-soft-pink p-8 rounded-[2.5rem] border border-primary/10">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Enroll Now</h3>
                <p className="text-gray-600 mb-8">Admissions are open for the current academic session. Contact us today for a campus tour.</p>
                <Link to="/contact" className="block w-full bg-primary text-white text-center py-4 rounded-2xl font-bold text-lg shadow-lg hover:bg-secondary transition-all">
                  Inquire Now
                </Link>
                <a href="tel:9870504780" className="block w-full mt-4 bg-white text-gray-800 text-center py-4 rounded-2xl font-bold text-lg shadow-md border border-gray-100">
                  Call Us: 9870504780
                </a>
              </div>
              
              <div className="rounded-[2.5rem] overflow-hidden shadow-xl">
                <img src={id === 'playgroup' ? '/images/kid-blocks.jpg' : id === 'nursery' ? '/images/kid-painting.jpg' : '/images/daycare-room.jpg'} alt={program.title} className="w-full h-64 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramDetail;
