"use client";

import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { Check, X } from "lucide-react";

interface ComparisonFeature {
  feature: string;
  r3venue: {
    text: string;
    included: boolean;
  };
  otherAgencies: {
    text: string;
    included: boolean;
  };
  inHouse: {
    text: string;
    included: boolean;
  };
}

const comparisonData: ComparisonFeature[] = [
  {
    feature: "Data and Ownership",
    r3venue: {
      text: "You own everything.",
      included: true,
    },
    otherAgencies: {
      text: "Rented systems, no real ownership",
      included: false,
    },
    inHouse: {
      text: "Months to build + knowledge tied to people",
      included: false,
    },
  },
  {
    feature: "ICP & TAM segmentation",
    r3venue: {
      text: "Fully mapped, enriched, and segmented",
      included: true,
    },
    otherAgencies: {
      text: "Often skipped or surface-level",
      included: false,
    },
    inHouse: {
      text: "Requires exposure to many ICPs and failed segments — not something you learn inside one company.",
      included: false,
    },
  },
  {
    feature: "Personalization at scale",
    r3venue: {
      text: "Unique messages at scale using AI.",
      included: true,
    },
    otherAgencies: {
      text: "Templates with variables and spintax.",
      included: false,
    },
    inHouse: {
      text: "True personalization at scale isn’t a common skill on the market — most teams never develop it.",
      included: false,
    },
  },
  {
    feature: "Go-live time",
    r3venue: {
      text: "Structured launch, minimal guesswork. System design, warm-up, and first campaigns follow a proven playbook — reducing trial-and-error.",
      included: true,
    },
    otherAgencies: {
      text: "Campaigns go live quickly, but meaningful results often lag due to shallow setup and limited iteration.",
      included: false,
    },
    inHouse: {
      text: "Months of planning, warm-up, and trial-and-error before anything meaningful goes live.",
      included: false,
    },
  },
  {
    feature: "Pipeline predictability",
    r3venue: {
      text: "Built for repeatable, meeting-driven pipeline",
      included: true,
    },
    otherAgencies: {
      text: "Campaign-based, inconsistent",
      included: false,
    },
    inHouse: {
      text: "Built on limited experience. Most in-house teams have only seen their own pipeline — not hundreds of variations across markets and offers.",
      included: false,
    },
  },
  {
    feature: "Performance Metrics & Reporting",
    r3venue: {
      text: "Optimized for qualified sales calls and meetings booked.",
      included: true,
    },
    otherAgencies: {
      text: "Vanity metrics (opens, replies).",
      included: false,
    },
    inHouse: {
      text: "Metrics vary by role, tenure, and individual execution.",
      included: false,
    },
  },
  {
    feature: "Cost and incentives",
    r3venue: {
      text: "Performance-based pricing.",
      included: true,
    },
    otherAgencies: {
      text: "Retainer-first mindset regardless of results. Fees are tied to activity and campaign delivery — not pipeline outcomes.",
      included: false,
    },
    inHouse: {
      text: "Fixed cost. In-house teams are paid for hours worked, not for pipeline results.",
      included: false,
    },
  },
];

export const ComparisonTable = () =>  {
  return (
    <Container className="py-20">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-500">
          Why B2B Businesses Choose R3venue
        </p>
        <Heading>Own your outbound. Don’t rent it.</Heading>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
  <div className="overflow-x-auto w-full max-w-full [-webkit-overflow-scrolling:touch] touch-pan-x">
    <table className="min-w-[900px] table-auto">
          {/* Header */}
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Feature
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:bg-blue-950/30 dark:text-white">
                R3venue
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Other Agencies
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                In-House
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {comparisonData.map((row, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-200 last:border-b-0 dark:border-gray-800"
              >
                {/* Feature Name */}
                <td className="px-6 py-4 text-sm text-gray-900 font-bold dark:text-white">
                  {row.feature}
                </td>

                {/* R3venue Column (Highlighted) */}
                <td className="bg-green-100 px-6 py-4 dark:bg-blue-950/30">
                  <div className="flex items-start gap-3">
                    {row.r3venue.included ? (
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    ) : (
                      <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                    )}
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300 break-words">
                      {row.r3venue.text}
                    </span>
                  </div>
                </td>

                {/* Other Agencies Column */}
                <td className="px-6 py-4 bg-red-100">
                  <div className="flex items-start gap-3">
                    {row.otherAgencies.included ? (
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    ) : (
                      <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                    )}
                    <span className="text-sm text-gray-700 dark:text-gray-300 break-words">
                      {row.otherAgencies.text}
                    </span>
                  </div>
                </td>

                {/* In-House Column */}
                <td className="px-6 py-4">
                  <div className="flex items-start gap-3">
                    {row.inHouse.included ? (
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                    ) : (
                      <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                    )}
                    <span className="text-sm text-gray-700 dark:text-gray-300 break-words">
                      {row.inHouse.text}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </Container>
  );
}
