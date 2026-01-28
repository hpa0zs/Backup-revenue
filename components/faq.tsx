"use client";
import { Heading } from "./heading";
import { Subheading } from "./subheading";

export const FAQ = () => {
  const faqs = [
    {
      question: "What is R3venue and what do you do?",
      answer: "We help you send the right message to the right people at scale, so your calendar fills up with relevant sales calls — and you only show up to close. Thats R3venue.",
    },
    {
      question: "Who is this for (and who it isn’t)",
      answer: "This isn't for everyone. We work best with B2B SaaS and service businesses where outbound can realistically compound over time.",
    },
    {
      question: "We tried it before, and it didn't work. What's different if we go with you?",
      answer: "Good outbound consists of three parts: Deliverability, Targeting & Data and Message & Offer. Most teams stop at infrastructure and templates; we work data-first, testing segments, enrichment points, and messaging together until signal appears — then we scale what actually works inside your system. ",
    },
    {
      question: "How do you think about deliverability?",
      answer: "Deliverability is KING. We never send from your main domain and build dedicated lookalike domains with properly authenticated inboxes(DKIM, SPF, DMARC, MX), conservative sending volumes(30 mails/inbox and 3 inboxes/domain), and full warm-up before anything goes live. This protects your brand long-term and ensures emails actually land in the inbox, not spam."
    },
    {
      question: "How do you approach data and targeting?",
      answer: "Outbound is data-first. Good results come from building the right list, finding meaningful data points, and segmenting your TAM properly. We make sure everyone on your list receives a unique message, tailored to them. We model targeting and enrichment before scaling, because even perfect deliverability fails with weak or generic data."
    },
    {
      question: "What makes a message actually work?",
      answer: "Messaging is where most outbound fails. Tools and infrastructure are easy to copy; translating data points into messages that resonate is not. We treat messaging as an iterative process, testing angles against real segments until signal appears, then scaling what converts. We believe in proper segmentation based on data and augmenting it with AI. We make sure that everyone who receives a message finds it unique and tailored to them."
    },
    {
      question: "How do you protect our domain and scale safely?",
      answer: "We never send high volumes from your primary domain. Instead, we set up lookalike domains with multiple inboxes, keep sending at human-level volumes, and scale horizontally by adding domains and inboxes as needed. All inboxes are fully authenticated and warmed up before campaigns start to maintain long-term deliverability."
    },
    {
      question: "What visibility do we have into the campaigns?",
      answer: "Full visibility. Everything is built inside your accounts, so you can see the entire system end to end — from lead data and enrichment workflows in Clay to live campaigns, replies, and performance metrics. Nothing runs as a black box."
    },
    {
      question: "How long until we see results?",
      answer: "Outbound compounds over time. The first month is focused on infrastructure, warm-up, targeting, and small initial lists. The second month is about iterating on what generates real signal. By the third month, we scale the segments and messages that consistently produce meetings."
    },
    {
      question: "What kind of support can we expect?",
      answer: "You can reach us anytime via email. During the first month, we run weekly calls to align closely and build the foundation. Once the system stabilizes, calls move to a bi-weekly cadence while execution continues in the background."
    },
    {
      question: "Is there a minimum commitment?",
      answer: "Yes. We require a minimum commitment of three months, which is the shortest timeframe to properly build, test, and stabilize an outbound system before scaling."
    }

  ];

  return (
    <section className="py-20 lg:py-40 relative z-20">
      <Heading as="h2">Frequently Asked Questions</Heading>
      <Subheading className="text-center mb-12">
        Everything you need to know about our outbound engine.
      </Subheading>
      <div className="max-w-3xl mx-auto px-6">
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-neutral-200 dark:border-neutral-800 pb-6">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-muted dark:text-muted-dark">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
