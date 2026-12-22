import rajamohanUrl from '../assets/images/teacher-rajamohan-marudhan.jpg';
import suganthiUrl from '../assets/images/teacher-suganthi-angelin-mary.jpg';
import priyaUrl from '../assets/images/teacher-priya-devi.jpg';
import karthikUrl from '../assets/images/teacher-karthik-rajan.jpg';
import lakshmiUrl from '../assets/images/teacher-lakshmi-krishnan.jpg';
import { SectionHead } from './SectionHead';
import './teachers.css';

interface Teacher {
  name: string;
  role: string;
  photo: string;
}

const TEACHERS: readonly Teacher[] = [
  { name: 'Rajamohan Marudhan', role: 'Tamil Teacher', photo: rajamohanUrl },
  { name: 'Suganthi Angelin Mary', role: 'Tamil Teacher', photo: suganthiUrl },
  { name: 'Priya Devi', role: 'Mathematics Teacher', photo: priyaUrl },
  { name: 'Karthik Rajan', role: 'Science Teacher', photo: karthikUrl },
  { name: 'Lakshmi Krishnan', role: 'English Teacher', photo: lakshmiUrl },
];

export function Teachers() {
  return (
    <section id="teachers" className="band" aria-labelledby="teachers-heading">
      <div className="wrap">
        <SectionHead eyebrow="Your teachers" heading="Our Best Instructors" headingId="teachers-heading">
          <p>
            Our tutors are experienced, passionate, and dedicated educators who have successfully guided students across different levels. They bring both subject expertise and a nurturing approach to ensure every child learns effectively and enjoys the process.
          </p>
        </SectionHead>

        <div className="teachers" data-anim="teachers-grid">
          {TEACHERS.map((teacher) => (
            <figure className="teacher" key={teacher.name} data-anim="teacher-item">
              <div className="teacher__photo">
                <img
                  src={teacher.photo}
                  alt={teacher.name}
                  width={560}
                  height={700}
                  loading="lazy"
                />
              </div>
              <figcaption>
                <h3 className="teacher__name">{teacher.name}</h3>
                <p className="teacher__role">{teacher.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
