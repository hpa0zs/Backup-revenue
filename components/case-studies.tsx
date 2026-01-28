"use client";
import { Heading } from "./heading";
import { Subheading } from "./subheading";

export const CaseStudies = () => {
  const cases = [
    {
      title: "How we helped NextGen Marketing book 30+ qualified meetings consistently",
      metric: "30+ Qualified Meetings Every Month",
      description: "Breaking through a saturated market with hyper-personalized, data-driven outreach.",
    },
    {
      title: "Enterprise Infrastructure Services Provider",
      metric: "4 High-Ticket Sales Meetings in the first two weeks",
      description: "After a custom setup, we booked high-ticket meetings within the first two weeks of sending by targeting senior stakeholders in infrastructure-heavy B2B organizations."
    },
  ];

  return (
    <section className="py-20 lg:py-40 relative z-20">
      <Heading as="h2">Case studies</Heading>
      <Subheading className="text-center mb-12">
        Results from B2B businesses we worked with.
      </Subheading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto px-6">
        {cases.map((item, index) => (
          <div key={index} className="p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <h3 className="text-2xl font-bold text-black dark:text-white mb-2">{item.metric}</h3>
            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-4">{item.title}</p>
            <p className="text-muted dark:text-muted-dark">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
