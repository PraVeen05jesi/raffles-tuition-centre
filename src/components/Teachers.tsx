import rajamohanUrl from '../assets/images/teacher-rajamohan-marudhan.jpg';
import rajamohan280Jpg from '../assets/images/responsive/teacher-rajamohan-marudhan-280w.jpg';
import rajamohan280Webp from '../assets/images/responsive/teacher-rajamohan-marudhan-280w.webp';
import rajamohan560Webp from '../assets/images/responsive/teacher-rajamohan-marudhan-560w.webp';

import suganthiUrl from '../assets/images/teacher-suganthi-angelin-mary.jpg';
import suganthi280Jpg from '../assets/images/responsive/teacher-suganthi-angelin-mary-280w.jpg';
import suganthi280Webp from '../assets/images/responsive/teacher-suganthi-angelin-mary-280w.webp';
import suganthi560Webp from '../assets/images/responsive/teacher-suganthi-angelin-mary-560w.webp';

import priyaUrl from '../assets/images/teacher-priya-devi.jpg';
import priya280Jpg from '../assets/images/responsive/teacher-priya-devi-280w.jpg';
import priya280Webp from '../assets/images/responsive/teacher-priya-devi-280w.webp';
import priya560Webp from '../assets/images/responsive/teacher-priya-devi-560w.webp';

import karthikUrl from '../assets/images/teacher-karthik-rajan.jpg';
import karthik280Jpg from '../assets/images/responsive/teacher-karthik-rajan-280w.jpg';
import karthik280Webp from '../assets/images/responsive/teacher-karthik-rajan-280w.webp';
import karthik560Webp from '../assets/images/responsive/teacher-karthik-rajan-560w.webp';

import lakshmiUrl from '../assets/images/teacher-lakshmi-krishnan.jpg';
import lakshmi280Jpg from '../assets/images/responsive/teacher-lakshmi-krishnan-280w.jpg';
import lakshmi280Webp from '../assets/images/responsive/teacher-lakshmi-krishnan-280w.webp';
import lakshmi560Webp from '../assets/images/responsive/teacher-lakshmi-krishnan-560w.webp';

import { SectionHead } from './SectionHead';
import './teachers.css';

interface Teacher {
  name: string;
  role: string;
  photo: string;
  photo280: string;
  webp280: string;
  webp560: string;
}

const TEACHERS: readonly Teacher[] = [
  {
    name: 'Rajamohan Marudhan',
    role: 'Tamil Teacher',
    photo: rajamohanUrl,
    photo280: rajamohan280Jpg,
    webp280: rajamohan280Webp,
    webp560: rajamohan560Webp,
  },
  {
    name: 'Suganthi Angelin Mary',
    role: 'Tamil Teacher',
    photo: suganthiUrl,
    photo280: suganthi280Jpg,
    webp280: suganthi280Webp,
    webp560: suganthi560Webp,
  },
  {
    name: 'Priya Devi',
    role: 'Mathematics Teacher',
    photo: priyaUrl,
    photo280: priya280Jpg,
    webp280: priya280Webp,
    webp560: priya560Webp,
  },
  {
    name: 'Karthik Rajan',
    role: 'Science Teacher',
    photo: karthikUrl,
    photo280: karthik280Jpg,
    webp280: karthik280Webp,
    webp560: karthik560Webp,
  },
  {
    name: 'Lakshmi Krishnan',
    role: 'English Teacher',
    photo: lakshmiUrl,
    photo280: lakshmi280Jpg,
    webp280: lakshmi280Webp,
    webp560: lakshmi560Webp,
  },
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
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`${teacher.webp280} 280w, ${teacher.webp560} 560w`}
                    sizes="(max-width: 1000px) 46vw, 220px"
                  />
                  <img
                    src={teacher.photo}
                    srcSet={`${teacher.photo280} 280w, ${teacher.photo} 560w`}
                    sizes="(max-width: 1000px) 46vw, 220px"
                    alt={teacher.name}
                    width={560}
                    height={700}
                    loading="lazy"
                  />
                </picture>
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
