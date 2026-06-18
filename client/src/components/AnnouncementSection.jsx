import React, { useState } from "react";

const AnnouncementSection = () => {
  const [announcements] = useState([
    {
      id: "ann-001",
      title: "End-Semester Examination Schedule Released",
      content:
        "The official datesheets for the upcoming final theory and laboratory examinations have been published. Students are advised to verify their respective subject codes and reporting times via the academic registry portal.",
      tag: "Exams",
      date: "June 15, 2026",
      urgent: true,
    },
    {
      id: "ann-002",
      title: "Smart India Hackathon (SIH) Internal Hackathon Team Selection",
      content:
        "All registered student teams for the upcoming innovation hackathon must present their project prototypes and architecture schemas in Seminar Hall 2 tomorrow at 10:00 AM for internal evaluation.",
      tag: "Academic",
      date: "June 14, 2026",
      urgent: false,
    },
    {
      id: "ann-003",
      title: "Central Library Extended Timing During Exam Month",
      content:
        "To support students in their preparation, the Central Library will remain operational 24/7 starting tonight through the end of the examination term. Valid digital student IDs are mandatory for entry past 8:00 PM.",
      tag: "Campus Life",
      date: "June 12, 2026",
      urgent: false,
    },
  ]);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs">
      <div className="border-b border-gray-100 pb-4 mb-4 flex justify-between items-center">
        <h2 className="text-lg font-bold text-gray-900">
          University Updatesc
        </h2>
        <span className="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-semibold">
          {announcements.length} New Notices
        </span>
      </div>

      <div className="space-y-4">
        {announcements.map((item) => (
          <div
            key={item.id} // Unique identifier mapping key
            className={`p-4 rounded-xl border transition-all duration-200 ${
              item.urgent
                ? "bg-red-50/60 border-red-200 hover:border-red-300 shadow-2xs"
                : "bg-gray-50/50 border-gray-100 hover:border-gray-200"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  item.tag === "Exams"
                    ? "bg-red-100 text-red-800"
                    : item.tag === "Academic"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-emerald-100 text-emerald-800"
                }`}
              >
                {item.tag}
              </span>
              <span className="text-xs text-gray-400 font-medium">
                {item.date}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-gray-900 mb-1">
              {item.urgent && <span className="text-red-500 mr-1"></span>}
              {item.title}
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {item.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementSection;
