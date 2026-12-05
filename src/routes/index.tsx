import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader, WhatsAppChooser } from "@/components/school/site-chrome";
import { schoolContent } from "@/content/site";
import { getClassOfferings } from "@/lib/admissions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: schoolContent.home.metaTitle },
      { name: "description", content: schoolContent.home.metaDescription },
      { property: "og:title", content: schoolContent.home.metaTitle },
      { property: "og:description", content: schoolContent.home.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedClass, setSelectedClass] = useState(schoolContent.classFinder.initialClass);

  const currentClass = schoolContent.classes.find((item) => item.label === selectedClass);
  const classOfferings = currentClass ? getClassOfferings(currentClass.label) : [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="site-container site-hero" aria-labelledby="home-title">
          <div className="site-hero-copy">
            <h1 id="home-title" className="site-hero-title">
              {schoolContent.home.hero.title}
            </h1>
            <p className="site-hero-description">{schoolContent.home.hero.description}</p>
            <div className="site-hero-actions">
              <Button asChild variant="editorial" size="editorial">
                <Link to="/admissions">{schoolContent.home.hero.enquireLabel}</Link>
              </Button>
              <Button asChild variant="editorial-outline" size="editorial">
                <Link to="/admissions">{schoolContent.home.hero.visitLabel}</Link>
              </Button>
            </div>
          </div>
          <figure className="site-hero-photo">
            <img
              src={schoolContent.home.hero.photo.src}
              alt={schoolContent.home.hero.photo.alt}
              width={schoolContent.home.hero.photo.width}
              height={schoolContent.home.hero.photo.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </section>

        <section id="introduction" className="site-section site-section--mist">
          <div className="site-container intro-grid">
            <div className="intro-copy">
              <h2 className="section-heading">{schoolContent.home.introduction.title}</h2>
              <p className="section-copy">{schoolContent.home.introduction.description}</p>
            </div>
            <figure className="intro-photo site-photo">
              <img
                src={schoolContent.home.introduction.photo.src}
                alt={schoolContent.home.introduction.photo.alt}
                width={schoolContent.home.introduction.photo.width}
                height={schoolContent.home.introduction.photo.height}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section id="learning" className="site-section" aria-labelledby="class-finder-title">
          <div className="site-container">
            <div className="class-finder-heading">
              <div>
                <h2 id="class-finder-title" className="section-heading">
                  {schoolContent.classFinder.title}
                </h2>
                <p className="section-copy mt-3">{schoolContent.classFinder.description}</p>
              </div>
            </div>
            <div className="class-selector" role="radiogroup" aria-label={schoolContent.classFinder.title}>
              {schoolContent.classes.map((schoolClass) => (
                <label key={schoolClass.label} className="class-choice-label">
                  <input
                    className="class-choice-input"
                    type="radio"
                    name="school-class"
                    value={schoolClass.label}
                    checked={selectedClass === schoolClass.label}
                    onChange={() => setSelectedClass(schoolClass.label)}
                  />
                  <span className="class-choice-face">{schoolClass.label}</span>
                </label>
              ))}
            </div>
            {currentClass ? (
              <div className="class-detail">
                <div>
                  <h3 className="font-display text-3xl font-normal">{currentClass.label}</h3>
                  <p className="mt-2 text-sm text-slate">
                    {classOfferings.length === 2
                      ? schoolContent.classFinder.bothCampuses
                      : schoolContent.classFinder.oneCampus}
                  </p>
                </div>
                <div className="class-offer-list">
                  {classOfferings.map((offer) => {
                    const campus = schoolContent.campuses.find((item) => item.id === offer.campusId);
                    if (!campus) return null;

                    return (
                      <div key={offer.campusId} className="class-offer">
                        <span className="font-medium">{campus.name}</span>
                        <span className="text-sm text-slate">
                          {offer.studentsPerClass} {schoolContent.classFinder.studentsPerClass}
                          {offer.teachersPerClass
                            ? ` · ${offer.teachersPerClass} ${schoolContent.classFinder.teachers}`
                            : ""}
                        </span>
                      </div>
                    );
                  })}
                  <Button asChild variant="editorial" size="editorial" className="mt-5 w-fit">
                    <Link
                      to="/admissions"
                      search={{ campus: "pur-road", schoolClass: currentClass.label }}
                    >
                      {schoolContent.classFinder.enquirePrefix} {currentClass.label}
                    </Link>
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <section className="site-section site-section--mist" aria-labelledby="spaces-title">
          <div className="site-container">
            <h2 id="spaces-title" className="section-heading">
              {schoolContent.home.learning.title}
            </h2>
            <div className="learning-grid">
              {schoolContent.home.learning.spaces.map((space) => (
                <figure key={space.caption} className="learning-item">
                  <div className="learning-photo site-photo">
                    <img
                      src={space.photo.src}
                      alt={space.photo.alt}
                      width={space.photo.width}
                      height={space.photo.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="learning-caption">{space.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section--ink" aria-labelledby="beyond-title">
          <div className="site-container beyond-grid">
            <div>
              <h2 id="beyond-title" className="section-heading">
                {schoolContent.home.beyond.title}
              </h2>
              <div className="activity-photos">
                {schoolContent.home.beyond.photos.map((photo) => (
                  <figure key={photo.alt} className="activity-photo site-photo">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            </div>
            <ul className="activity-list list-none p-0">
              {schoolContent.home.beyond.activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="campuses" className="site-section" aria-labelledby="campuses-title">
          <div className="site-container">
            <h2 id="campuses-title" className="section-heading mb-10">
              {schoolContent.home.campuses.title}
            </h2>
            <div className="campus-grid">
              {schoolContent.campuses.map((campus) => (
                <article key={campus.id} className="campus-panel">
                  <figure className="campus-photo site-photo">
                    <img
                      src={campus.photo.src}
                      alt={campus.photo.alt}
                      width={campus.photo.width}
                      height={campus.photo.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="campus-copy">
                    <h3 className="font-display text-3xl font-normal">{campus.name}</h3>
                    <p className="text-sm text-slate">{campus.grades}</p>
                    <div className="contact-lines">
                      <p>{campus.address}</p>
                      <a href={`tel:${campus.phone.replaceAll(" ", "")}`}>{campus.phone}</a>
                      <a href={`mailto:${campus.email}`}>{campus.email}</a>
                      <a href={campus.mapUrl} target="_blank" rel="noreferrer">
                        {schoolContent.home.campuses.mapLabel}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-section--mist" aria-labelledby="care-title">
          <div className="site-container">
            <h2 id="care-title" className="section-heading">
              {schoolContent.home.safety.title}
            </h2>
            <ul className="care-list list-none p-0">
              {schoolContent.home.safety.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="site-section" aria-labelledby="visit-title">
          <div className="site-container closing-grid">
            <div className="closing-copy">
              <h2 id="visit-title" className="section-heading">
                {schoolContent.home.invitation.title}
              </h2>
              <Button asChild variant="editorial" size="editorial">
                <Link to="/admissions">{schoolContent.home.invitation.enquireLabel}</Link>
              </Button>
              <div className="closing-phones">
                {schoolContent.campuses.map((campus) => (
                  <a key={campus.id} href={`tel:${campus.phone.replaceAll(" ", "")}`}>
                    {campus.phone}
                  </a>
                ))}
              </div>
            </div>
            <figure className="closing-photo site-photo">
              <img
                src={schoolContent.home.invitation.photo.src}
                alt={schoolContent.home.invitation.photo.alt}
                width={schoolContent.home.invitation.photo.width}
                height={schoolContent.home.invitation.photo.height}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>
      </main>
      <WhatsAppChooser />
      <SiteFooter />
    </div>
  );
}
