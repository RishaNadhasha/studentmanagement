import React, { useState } from 'react'
import './Hist.css';
function History() {

    const [hi, setHi] = useState(true);
    function hey() {
        setHi(!hi)
    }
    return (
        <table className='history'>
            <tr>
                <td>
                    {hi ?
                        (
                            <div>
                                <br />
                                <h1>History</h1>
                                <br />
                                The Doon School, founded in 1935, is a prominent all-boys boarding school in India,
                                known for its emphasis on holistic education and its role in shaping India's leadership.
                                Initially modeled on the British public school system, it aimed to provide a similar
                                educational experience for boys in India. The school's founder, S.R. Das, envisioned a
                                secular institution that would attract students from all over India and prepare them for
                                a democratic, free India. The first Headmaster, Arthur Foot, stressed the importance of
                                social service and an "aristocracy of service". The school is situated on the grounds of
                                the former Forestry Research Institute in Dehradun, surrounded by 70 acres of diverse flora
                                and fauna.
                                <br />
                                <br />
                                <button class="more" type="button" value="more about us" onClick={hey}>More about us</button>
                            </div>
                        ) : (

                            <div>
                                <br />
                                <h1>History</h1>
                                <br />
                                <p>
                                    The Doon School, founded in 1935, is a prominent all-boys boarding school in India,
                                    known for its emphasis on holistic education and its role in shaping India's leadership.
                                    Initially modeled on the British public school system, it aimed to provide a similar
                                    educational experience for boys in India. The school's founder, S.R. Das, envisioned a
                                    secular institution that would attract students from all over India and prepare them for
                                    a democratic, free India. The first Headmaster, Arthur Foot, stressed the importance of
                                    social service and an "aristocracy of service". The school is situated on the grounds of
                                    the former Forestry Research Institute in Dehradun, surrounded by 70 acres of diverse flora
                                    and fauna.Our School infrastructure encompasses the physical and organizational structures that
                                    support education. This includes buildings, classrooms, libraries, laboratories,
                                    playgrounds, and other facilities that create a conducive learning environment.
                                    It also involves technology integration, safety and security measures, and sanitation
                                    facilities.<br /><br /></p>

                                <h3>Here's a more detailed breakdown:</h3><br/>
                                <h3>Buildings and Learning Spaces:</h3><br/>

                                • Classrooms: Well-lit, ventilated, and furnished with appropriate desks and chairs.<br />
                                • Laboratories: Science, computer, and other specialized labs equipped for practical learning.<br />
                                • Libraries: A well-stocked library with resources for research and reading.<br />
                                • Specialized Rooms: Art and music rooms, auditoriums, and multipurpose halls for various activities.<br />
                                • Administrative Offices: Spaces for school administration and staff.<br />
                                • Cafeterias: Space for students to eat and socialize.<br />
                                • Sanitation Facilities: Clean and well-maintained toilets and washrooms.<br />
                                • Playgrounds and Sports Facilities: Outdoor areas for recreation, physical activity, and sports.<br />
                                • Medical Rooms: Spaces for first aid and minor medical needs.<br />
                                • Transportation Facilities: Depending on the school, this may include buses or other transportation.<br /><br />

                                <button class="more" type="button" value="more about us" onClick={hey}>More about us</button>
                            </div>
                        )
                    }

                </td>
                <td>
                    <img src="https://timess3spore.s3.amazonaws.com/ndata/et_images/mobile_image_webp/01ea6d112b31ac86e9f68dca7a8c5191Online-school-student.webp" alt="..." />

                </td>
                
            </tr>
         
        </table>
    )
}

export default History
