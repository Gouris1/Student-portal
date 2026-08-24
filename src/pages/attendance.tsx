import { BarChart3, CalendarCheck, CircleX,} from "lucide-react";
import { Card, CardContent,} from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow,} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

export function Attendance() {
  const attendedClasses = 45;
  const missedClasses = 5;
  const totalClasses = attendedClasses + missedClasses;
  const attendancePercentage =
    totalClasses > 0
      ? Math.round((attendedClasses / totalClasses) * 100)
      : 0;

  const subjects = [
    { subject: "Computer Graphics", classes: "28 / 30", percent: 93, },
    { subject: "Operating System", classes: "29 / 30", percent: 97, },
    { subject: "Computer Networks", classes: "27 / 30", percent: 90, },
    { subject: "Java Programming", classes: "27 / 30", percent: 90, },
    { subject: "Cloud Computing", classes: "26 / 30", percent: 87,},
    { subject: "Web Development", classes: "30 / 30", percent: 100, },
  ];

  return (
    <div className="w-full  bg-[#f4f6fb] px-4 py-4 sm:px-6 lg:px-7">
      <div className="mb-5">
        <h2 className="text font-bold text-slate-900">
          Attendance
        </h2>
        <p className=" text-sm text-slate-500">
          Track your academic attendance performance
        </p>
      </div>

      <section className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
        <Card className="rounded-2xl border-0 bg-indigo-400 p-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  Overall Attendance
                </p>
                <h3 className="mt-1 text-3xl font-bold leading-none text-white">
                  {attendancePercentage}%
                </h3>
                <p className="mt-2 text-xs text-white">
                  Excellent Performance 🎉
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
                <BarChart3
                  size={21}
                  className="text-indigo-600"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 bg-green-400 p-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  Classes Attended
                </p>
                <h3 className="mt-1 text-3xl font-bold leading-none text-white">
                  {attendedClasses}
                </h3>
                <p className="mt-2 text-xs text-white">
                  Out of {totalClasses} classes
                </p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100">
                <CalendarCheck
                  size={21}
                  className="text-green-600"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-0 bg-red-400 p-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">
                  Classes Missed
                </p>
                <h3 className="mt-1 text-3xl font-bold leading-none text-white">
                  {missedClasses}
                </h3>
                <p className="mt-2 text-xs text-white">
                  Keep it below 10
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100">
                <CircleX
                  size={21}
                  className="text-red-600"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card
        className=" mt-4 w-full overflow-hidden rounded-2xl border-0 ring-0 outline-none shadow-sm bg-white p-0 "
      >
        <CardContent className="p-0">
          <div className="w-full overflow-x-auto p-0">
           <Table className="w-full  rounded-2xl">
              <TableHeader>
                <TableRow
                  className=" bg-gradient-to-r from-[#4934C7] via-[#5740D4] to-[#4630BB] hover:bg-gradient-to-r "
                >
                  <TableHead
                    className=" h-14 w-[32%] px-6 text-left text-[14px] font-bold uppercase tracking-wide text-white "
                  >
                    SUBJECT
                  </TableHead>
                  <TableHead
                    className=" h-14 w-[20%] px-4 text-center text-[14px] font-bold uppercase tracking-wide text-white "
                  >
                    CLASSES ATTENDED 
                  </TableHead>
                  <TableHead
                    className=" h-14 w-[28%] px-4 text-center text-[14px] font-bold uppercasetracking-wide text-white "
                  >
                    ATTENDANCE
                  </TableHead>
                  <TableHead
                    className=" h-14 w-[20%] px-4 text-center text-[14px] font-bold uppercasetracking-wide text-white"
                  >
                    STATUS
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subjects.map((subj, index) => (
                  <TableRow
                    key={subj.subject}
                    className={` h-[40px] border-b border-slate-200 transition-colorsduration-200 hover:bg-indigo-50/40
                      ${
                        index % 2 === 0
                        ? "bg-white"
                        : "bg-slate-50/70"
                      }
                    `}
                  >
                    <TableCell className="px-6 py-2">
                      <span className="text-[15px] font-semibold text-[#163A70]">
                        {subj.subject}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-2 text-center">
                      <span className="text-[15px] font-medium text-[#163A70]">
                        {subj.classes}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-2">
                      <div className="mx-auto flex w-full max-w-[260px] items-center justify-center gap-3">
                        <Progress
                          value={subj.percent}
                          className=" h-1 w-[150px] rounded-full bg-blue-400"
                        />
                        <span className="w-[42px] text-right text-[15px] font-semibold text-indigo-700">
                          {subj.percent}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-2 text-center">
                      <span
                        className={` inline-flex min-w-[70px] items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium
                          ${
                            subj.percent >= 90
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-amber-100 text-amber-700"
                          }
                        `}
                      >
                        {subj.percent >= 90
                        ? "Excellent"
                        : "Good"}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}