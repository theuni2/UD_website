import React from 'react'
import Nav from '../component/nav'
import Footer from '../component/footer'
import Course_one from '../component/courses/course_one'
import Offering from '../component/courses/offering'
import Schedule from '../component/courses/schedule'
import Notes from '../component/courses/notes'
import FaqSection from '../component/faq'

export default function Page() {
  return (
    <div>
<Nav/>
<Course_one/>
<Offering/>
<Schedule/>
<Notes/>
<FaqSection/>
<Footer/>
    </div>
  )
}
