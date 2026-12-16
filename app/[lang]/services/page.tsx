import LocaleLink from "@/components/LocaleLink";
import PageHero from "@/components/PageHero";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import Section from "@/components/Section";
import ServiceIcon from "@/components/ServiceIcon";
import { getContent } from "@/lib/content-server";
import { pageMetadataFor } from "@/lib/seo";

export function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  return pageMetadataFor(params, "/services", (t) => t.services.meta);
}

export default async function ServicesPage() {
  const t = await getContent();
  const services = t.services;

  return (
    <>
      <PageHero heading={services.heading} lead={services.lead} />

      <Section>
        <ul className="grid list-none gap-6 md:grid-cols-2">
          {services.items.map((item) => (
            <li key={item.title} className="rounded-xl border-2 border-gold-deep bg-white p-6">
              <ServiceIcon name={item.icon} className="h-12 w-12" />
              <h2 className="mt-3 text-2xl sm:text-3xl">{item.title}</h2>
              <p className="mt-2">{item.summary}</p>
            </li>
          ))}
        </ul>

        <PhotoPlaceholder photo={services.photo} wide className="mx-auto mt-12 max-w-3xl" />

        <h2 className="mt-12 text-2xl sm:text-3xl">{services.glanceHeading}</h2>
        <p className="mt-3 max-w-3xl">{services.glanceIntro}</p>
        <ul className="mt-5 list-disc space-y-1 pl-6 sm:columns-2 lg:columns-3">
          {services.glanceItems.map((item) => (
            <li key={item} className="break-inside-avoid">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section background="cream" id="day">
        <h2 className="text-2xl sm:text-3xl">{services.dayHeading}</h2>
        <ol className="mt-8 list-none border-t-2 border-gold-deep">
          {services.daySchedule.map((slot) => (
            <li
              key={slot.time}
              className="grid gap-1 border-b-2 border-gold-deep py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <span className="font-serif text-lg font-bold text-navy">{slot.time}</span>
              <span>{slot.text}</span>
            </li>
          ))}
        </ol>

        <h3 className="mt-12 text-xl sm:text-2xl">{services.rotatingHeading}</h3>
        <p className="mt-3 max-w-3xl">{services.rotatingIntro}</p>
        <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.rotatingActivities.map((activity) => (
            <li
              key={activity}
              className="flex min-h-[5.5rem] items-center justify-center rounded-xl border-2 border-gold-deep bg-white px-5 py-4 text-center font-serif text-lg font-bold text-navy"
            >
              {activity}
            </li>
          ))}
        </ul>

        <h3 id="this-month" className="mt-12 text-xl sm:text-2xl">
          {services.thisMonth.heading}
        </h3>
        <p className="mt-3 max-w-3xl">{services.thisMonth.intro}</p>
        <ul className="mt-6 grid max-w-4xl list-none gap-x-8 sm:grid-cols-2">
          {services.thisMonth.days.map((entry) => (
            <li
              key={entry.date}
              className="flex gap-4 border-b border-gold-deep py-3 text-lg"
            >
              <span className="w-28 shrink-0 font-semibold text-navy">
                {entry.day}, {entry.date}
              </span>
              <span>{entry.text}</span>
            </li>
          ))}
        </ul>

        <p className="mt-8">
          <LocaleLink
            href="/enrollment#faq"
            className="inline-flex min-h-12 min-w-12 items-center font-semibold text-navy underline decoration-2 underline-offset-4 hover:text-navy-dark"
          >
            {t.enrollment.faq.heading}
          </LocaleLink>
        </p>
      </Section>
    </>
  );
}
