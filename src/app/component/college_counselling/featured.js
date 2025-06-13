'use client';

export default function FeatureCard() {
  return (


    <section className="py-16 px-4 md:px-8 lg:px-24 bg-white text-gray-900">
      <div className="text-center mb-10">
        <p className="text-orange-500 font-semibold tracking-widest uppercase">Feature</p>
        <h2 className="text-2xl md:text-3xl font-bold mt-2 ">
          Advantages of choosing
          <span className="text-black"> Uni Discovery</span> over other college and career
          <br className="hidden md:block" />
          exploration consultancies:
        </h2>
      </div>

     
      <div className="space-y-4">

        
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 md:p-8 flex flex-col md:flex-row items-start gap-6 my-2">
          <div className="text-black">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25v-1.5A4.5 4.5 0 019 14.25h6a4.5 4.5 0 014.5 4.5v1.5" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-blue-500">Holistic Approach</h3>
            <p className="text-gray-600 leading-relaxed">
              We go beyond mere shortlisting, delving into personalised profile strategy development. Our holistic approach ensures that your academic journey is not just a checklist but a well-crafted narrative that stands out.
            </p>
          </div>
        </div>


        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 md:p-8 flex flex-col md:flex-row items-start gap-6 my-2">
          <div className="text-black">
           <img src='/images/counselling_section/brain.svg' alt="brain" className='w-20 h-20'/>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-blue-500">Precision with Psychometric Tests</h3>
            <p className="text-gray-600 leading-relaxed">
              Uni Discovery excels in leveraging psychometric tests to uncover your inherent strengths and preferences, guiding you towards academic and career paths that align seamlessly with your aptitudes.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 md:p-8 flex flex-col md:flex-row items-start gap-6 my-2">
          <div className="text-black">
           <img src="/images/counselling_section/writing.svg" alt="career" className='w-20 h-20'/>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-blue-500">Essay/LOR/ Resume Writing and Brainstorming Excellence</h3>
            <p className="text-gray-600 leading-relaxed">
              Crafting compelling essays is an art, and our counsellors are adept at guiding you through the brainstorming process and refining your writing skills. Uni Discovery ensures that your essays not only meet application requirements but also reflect your authentic voice, making a lasting impression on admissions committees.
            </p>
          </div>
        </div>

     
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 md:p-8 flex flex-col md:flex-row items-start gap-6 my-2">
          <div className="text-black">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8m-8 4h8m-6 4h4" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-blue-500">Application Support and Handholding</h3>
            <p className="text-gray-600 leading-relaxed">
              Filing applications can be overwhelming, but Uni Discovery provides unwavering support. Our counsellors stand by you through the entire process, ensuring every detail is meticulously handled.
            </p>
          </div>
        </div>

      
        <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-6 md:p-8 flex flex-col md:flex-row items-start gap-6 my-2">
          <div className="text-black">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-blue-500">Personalised and Dedicated Counsellors</h3>
            <p className="text-gray-600 leading-relaxed">
              At Uni Discovery, we understand the importance of personalised attention. Unlike other consultancies, we provide dedicated counsellors who are invested in understanding your unique goals and dreams.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}


// hello