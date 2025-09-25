import React, { useEffect, useState } from 'react'
import './StudentHome.css'
import axios from 'axios';

function StudentHome() {
  const[hi,setHi]=useState([])
      const id = localStorage.getItem("id");
    console.log(id);

  return (
    <div>
        <br/>
        <br/>
   <table>
    <tr>
        <td className="hi">It is commonly stated that a person’s student years are the most formative years of their lives. Those who see its significance and work to address it has a bright future. Ideal students are described as such because they believe in giving all their efforts to their work. They are well-behaved and respect their teachers, parents, and elders. They thrive in all areas, whether it is academics or extracurricular activities. Parents and teachers play a critical role in developing children’s personalities and helping them become ideal individuals. Parents are known to be our first teachers. Our behaviours and mannerisms are reflected in the way we conduct ourselves, which comes from our upbringing. Many children aspire to be perfect students but cannot achieve this goal. It’s because they were not able to develop the qualities of a perfect pupil. A parent can better make their child understand good behaviour and good manners. Therefore, being a parent is not so easy. You must share all your problems with your parents so that they will properly guide you. It is essential for all parents to spend a good amount of time with their children to give them better life lessons and teach them how to lead a respectful life.
            </td>
            <td>
                <img src="https://www.shutterstock.com/image-photo/group-diverse-gen-alpha-boys-600w-2528125773.jpg" alt="..." className='image'/></td></tr></table>   

    </div>
  )
}

export default StudentHome
