import { Award, Trophy, CheckCircle2, } from "lucide-react";

const results = [
  { subject: "Web Development", marks: 91, grade: "A+", },
  { subject: "Python Programming", marks: 95, grade: "A+", },
  { subject: "Computer Graphics", marks: 88, grade: "A", },
  { subject: "Software Engineering", marks: 84, grade: "B+", },
];

function GradeBadge({
  grade,
}: {
  grade: string;
}) {
  if (grade === "A+") {
    return (
      <span className="rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm font-bold text-green-700">
        A+
      </span>
    );
  }

  if (grade === "A") {
    return (
      <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700">
        A
      </span>
    );
  }

  return (
    <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm font-bold text-amber-700">
      B+
    </span>
  );
}

export function Results() {
  return (
<div className="min-h-screen bg-[#f4f6fb] px-6 py-2 md:px-6 md:py-2">
      <div className="mb-4 w-full">
        <h2 className="text-2xl font-bold text-slate-800">
          Academic Results
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          View your academic performance and examination results
        </p>
      </div>
      <section className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-indigo-200 bg-gradient-to-br from-purple-500 to-indigo-600 p-4 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-100">
                CGPA
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                8.92
              </h3>
              <p className="mt-1 text-xs text-indigo-100">
                Current academic score
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
              <Award size={20} />
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-green-200 bg-gradient-to-br from-emerald-500 to-green-600 p-4 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold text-green-100">
                Overall Result
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                PASS
              </h3>
              <p className="mt-1 text-xs text-green-100">
                Successfully completed
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
              <CheckCircle2 size={20} />
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-pink-200 bg-gradient-to-br from-pink-500 to-red-500 p-4 text-white shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-semibold text-pink-100">
                University Rank
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                5th
              </h3>
              <p className="mt-1 text-xs text-pink-100">
                Excellent university ranking
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
              <Trophy size={20} />
            </div>
          </div>
        </div>
      </section>
      <section className="mt-4 w-full rounded-lg  bg-white p-3 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <div>
            <p className="text-[15px] text-slate-800">
              Subject Performance
          </p>
            <p className="text-xs text-slate-500">
              Final semester examination results
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {results.map((item) => (
            <div
              key={item.subject}
              className="group rounded-lg border border-slate-200 bg-slate-50 p-3 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base  text-indigo-700">
                    {item.subject}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Final Semester Examination
                  </p>
                  <p className=" text-sm  text-slate-700">
                    {item.marks}
                    <span className="text-sm  text-slate-800">
                      /100
                    </span>
                  </p>
                </div>
                <GradeBadge
                  grade={item.grade}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}