"use client";

import Image from "next/image";
import ebclogo from "../../public/ebclogo.jpg";
import moa from "../../public/moa.png";

const jobs = [
  {
    id: 1,
    logo: ebclogo,
    title: "Senior Reporter",
    company: "EBC",
    verified: true,
    location: "Addis Ababa, Ethiopia",
    time: "Posted 5 min ago",
    description:
      "Ethiopian Broadcasting is a main stream media that is state owned and has experience more than 57 years. Our media company is seeking senior reporter on the following languages with good experience. The candidate must have the required skills listed below and good communicator with his staff members.",
  },
  {
    id: 2,
    logo: moa,
    title: "Data Analyst",
    company: "Ministry of Agriculture",
    verified: true,
    location: "Addis Ababa, Ethiopia",
    time: "Posted 5 min ago",
    description:
      "The Ministry of Agriculture is a leading government institution with more than 57 years of experience serving the nation. Our organization is currently seeking a qualified and experienced Data Analyst to join our team.",
  },
];

export default function RecentJobs() {
  return (
    <section className="bg py-20">
      {/* Matches the Step Section Width + Alignment */}
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center mb-16 text-gray-900">
          Recent Jobs
        </h2>

        <div className="space-y-16">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex flex-col md:flex-row items-start justify-between gap-10 border-b border-gray-200 pb-10"
            >
              {/* Left side: Logo + Job Info */}
              <div className="flex items-start gap-8 flex-1">
                {/* Logo */}
                <div className="w-24 h-24 flex-shrink-0">
                  <Image
                    src={job.logo}
                    alt={job.company}
                    width={96}
                    height={96}
                    className="object-contain"
                  />
                </div>

                {/* Job Description */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {job.title}
                    </h3>
                    <span className="text-gray-600 text-sm md:ml-8 mt-1 md:mt-0">
                      {job.time}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-gray-700 text-sm mb-3">
                    <span>{job.company}</span>
                    {job.verified && (
                      <span className="text-green-500 text-base">✔</span>
                    )}
                    <span>{job.location}</span>
                  </div>

                  <p className="text-gray-700 text-base leading-relaxed mb-3 text-justify">
                    {job.description}
                  </p>

                  <p className="text-gray-400 font-semibold">
                    Key Responsibilities
                  </p>
                  <a
                    href="#"
                    className="text-red-700 font-semibold hover:underline"
                  >
                    See More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
