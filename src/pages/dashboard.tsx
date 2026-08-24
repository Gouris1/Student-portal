import { BookOpen, CalendarDays, GraduationCap, Sparkles, TrendingUp, Star, CircleCheckBig,} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, } from "recharts";

const statCards = [
  { label: "CGPA", value: "8.5", detail: "+0.3 this semester", icon: GraduationCap, color: "bg-blue-100 text-blue-700", },
  { label: "Attendance", value: "94%", detail: "5 Days Attendance Streak", icon: CalendarDays, color: "bg-green-100 text-green-700 ", },
  { label: "Credits Earned", value: "120", detail: "Of 160 Total Credits", icon: BookOpen, color: "bg-purple-100 text-purple-700",},
];

const monthlyPerformance = [
  { month: "Jan", marks: 78 },
  { month: "Feb", marks: 82 },
  { month: "Mar", marks: 85 },
  { month: "Apr", marks: 80 },
  { month: "May", marks: 90 },
  { month: "Jun", marks: 94 },
  { month: "Jul", marks: 88 },
  { month: "Aug", marks: 91 },
  { month: "Sep", marks: 86 },
  { month: "Oct", marks: 93 },
  { month: "Nov", marks: 89 },
  { month: "Dec", marks: 96 },
];

const assignmentStatus = [
  { name: "Complete", value: 10, color: "#10B981", },
  { name: "In Progress", value: 6, color: "#F59E0B", },
  { name: "Pending", value: 5, color: "#EF4444", },
];

const semesterPerformance = [
  { subject: "Computer Graphics", percent: 90, },
  { subject: "Computer Networks", percent: 92, },
  { subject: "E-Commerce", percent: 88, },
  { subject: "Digital Electronics", percent: 94, },
];

const attendanceOverview = [
  { subject: "Operating Systems", percent: 93,},
  { subject: "Numerical Methods", percent: 94, },
  { subject: "Multimedia Technology", percent: 92, },
  { subject: "Computer Organization", percent: 86, },
];

export function Dashboard() {
  const totalAssignments = assignmentStatus.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <div className="min-h-screen bg-[#F1F3F7] px-6 py-2">
      <header className="mb-2 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Welcome Back,
            <span className="ml-2 text-slate-950">
              Gouri 👋
            </span>
          </h2>
        </div>
      </header>

      <Card
        className=" overflow-hidden rounded-2xl !border-0 border-none !ring-0 outline-none bg-gradient-to-r from-[#4F46E5] via-[#5B5EF6] to-[#2563EB] shadow-lg"
      >
        <CardContent
          className=" flex min-h-[100px] flex-col justify-between gap-3 p-4 lg:flex-row lg:items-center lg:px-6 "
        >
          <div>
            <div className="mb-2 flex items-center gap-2 text-indigo-100">
              <Sparkles size={15} />
              <span className="text-xs">
                Academic Year 2025–26
              </span>
            </div>
            <p className="text text-white">
              BCA HPU Shimla — 6th Semester
            </p>
            <p className="mt-1 text-sm text-indigo-100">
              Keep learning, keep growing and achieve your goals.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <div className="rounded-full bg-white/15 px-3 py-1.5 text-xs text-white">
                ⭐ CGPA 8.5
              </div>
              <div className="rounded-full bg-white/15 px-3 py-1.5 text-xs text-white">
                📅 Attendance 94%
              </div>    
            </div>
          </div>
          <div className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-center">
            <p className="text-3xl font-bold text-white">
              8.5
            </p>
            <p className="mt-1 text-xs text-indigo-100">
              Current CGPA
            </p>
            <div className="mt-1 flex items-center justify-center gap-2 text-green-200">
              <TrendingUp size={14} />
              <span className="text-xs">
                +0.3 This Semester
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
      <section className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
           <Card
              key={card.label}
              className={`rounded-xl shadow-sm ${card.color}`}
            >
              <CardContent className="flex h-[62px] items-center justify-start gap-4 px-7 py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  <Icon
                    size={22}
                    strokeWidth={2}
                  />
               </div>
               <div className="flex flex-col justify-center">
                 <p className="text-xs font-semibold">
                   {card.label}
                 </p>

                 <h3 className="text-2xl font-bold leading-tight">
                   {card.value}
                 </h3>

                 <p className="mt-1 text-[14px] text-slate-500">
                   {card.detail}
                 </p>
               </div>
             </CardContent>
           </Card>
          );
        })}
      </section>

      {/* ================= CHARTS ================= */}
      <section className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_0.8fr]">
        <Card
          className=" rounded-2xl !border-0 border-none !ring-0 outline-none bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)] "
        >
          <CardHeader className="px-4 py-3 pb-2">
            <CardTitle className=" text-slate-800">
              Monthly Performance
            </CardTitle>
            <CardDescription className="mt-1">
              Academic marks over the last twelve months
            </CardDescription>
          </CardHeader>

          <CardContent className="h-[230px] px-5 pb-4 pt-1">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={monthlyPerformance}
                margin={{
                  top: 15,
                  right: 10,
                  left: -10,
                  bottom: 0,
                }}
                barCategoryGap="25%"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fontSize: 13,
                    fill: "#64748B",
                  }}
                />
                <YAxis
                  domain={[0, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "#64748B",
                  }}
                />
                <Tooltip
                  cursor={{
                    fill: "transparent",
                  }}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "none",
                    boxShadow:
                      "0 4px 15px rgba(15,23,42,0.10)",
                  }}
                />
                <Bar
                  dataKey="marks"
                  fill="#4F46E5"
                  radius={[8, 8, 0, 0]}
                  barSize={34}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card
          className=" rounded-2xl !border-0 border-none !ring-0 outline-none bg-white shadow-[0_4px_18px_rgba(15,23,42,0.06)]"
        >
          <CardHeader className="px-4 py-3 pb-2">
            <CardTitle className="text text-slate-800">
              Assignment Status
            </CardTitle>
            <CardDescription className="mt-1">
              Current assignment progress
            </CardDescription>
          </CardHeader>
          <CardContent className="flex h-[230px] flex-col items-center justify-center px-5 pb-4 pt-1">
            <div className="h-[125px] w-[190px]">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <PieChart>
                  <Pie
                    data={assignmentStatus}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    stroke="#FFFFFF"
                    strokeWidth={3}
                  >
                    {assignmentStatus.map((item) => (
                      <Cell
                        key={item.name}
                        fill={item.color}
                      />
                    ))}
                  </Pie>
                  <text
                    x="50%"
                    y="44%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-700 text-xs font-medium"
                  >
                    Total
                  </text>
                  <text
                    x="50%"
                    y="59%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-900 text-2xl font-bold"
                  >
                    {totalAssignments}
                  </text>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 w-full max-w-[240px] space-y-1.5">
              {assignmentStatus.map((item) => {
                const percent = (
                  (item.value / totalAssignments) * 100
                ).toFixed(0);
                return (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-sm"
                        style={{
                          backgroundColor: item.color,
                        }}
                      />
                      <span className="text-slate-600">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-semibold text-slate-900">
                      {item.value} ({percent}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-2">
        <Card
          className=" overflow-hidden rounded-2xl !border-0 border-none !ring-0 outline-none bg-gradient-to-br from-white via-[#fcfbff] to-[#f3efff] shadow-[0_4px_18px_rgba(91,33,182,0.08)] "
        >
          <CardHeader className="flex flex-row items-start justify-between px-3 py-3">
            <div>
              <CardTitle className="text-[17px]  text-slate-800">
                Semester Performance
              </CardTitle>
              <CardDescription className="mt-1 text-[13px]">
                Subject-wise performance
              </CardDescription>
            </div>
            <button
              type="button"
              className=" rounded-xl border border-violet-300 bg-white px-4 py-1.5 text-[13px] font-bold text-violet-700 "
            >
              View All
            </button>
          </CardHeader>

          <CardContent className="px-4 pb-3 pt-2">
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
              {semesterPerformance.map((subject) => (
                <div
                  key={subject.subject}
                  className="flex flex-col items-center"
                >
                  <div
                    className=" flex h-[82px] w-[82px] items-center justify-center rounded-full "
                    style={{
                      background: `conic-gradient(
                        #5B3CC4 0deg,
                        #6D4ED3 ${subject.percent * 3.6}deg,
                        #E8E7F0 ${subject.percent * 3.6}deg,
                        #E8E7F0 360deg
                      )`,
                    }}
                  >
                    <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-white">
                      <span className="text-[17px] text-slate-700">
                        {subject.percent}%
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 min-h-[38px] text-center text-[13px] font-bold leading-5 text-slate-700">
                    {subject.subject}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
          <div
            className=" mx-4 mb-4 flex items-center gap-3 rounded-xl border-0 bg-gradient-to-r from-[#eee8ff] to-[#e8e1fb] px-4 py-3 "
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
              <Star
                size={18}
                className="text-violet-600"
              />
            </div>
            <p className="text-[13px] font-semibold text-slate-600">
              Great job! You are performing above average.
            </p>
          </div>
        </Card>
        <Card
          className=" overflow-hidden rounded-2xl !border-0 border-none  !ring-0 outline-none bg-gradient-to-br from-white via-[#fbfffd] to-[#effbf6] shadow-[0_4px_18px_rgba(16,185,129,0.08)] "
        >
          <CardHeader className="flex flex-row items-start justify-between px-3 py-3">
            <div>
              <CardTitle className="text-[17px] text-slate-800">
                Attendance Overview
              </CardTitle>
              <CardDescription className="mt-1 text-[13px]">
                Subject-wise attendance
              </CardDescription>
            </div>
            <button
              type="button"
              className=" rounded-xl border border-emerald-300 bg-white px-4 py-1.5 text-[13px] font-bold text-emerald-700 "
            >
              View All
            </button>
          </CardHeader>
          <CardContent className="px-4 pb-3 pt-2">
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4">
              {attendanceOverview.map((subject) => (
                <div
                  key={subject.subject}
                  className="flex flex-col items-center"
                >
                  <div
                    className=" flex h-[82px] w-[82px] items-center justify-center rounded-full
                    "
                    style={{
                      background: `conic-gradient(
                        #168B67 0deg,
                        #2AA878 ${subject.percent * 3.6}deg,
                        #E3ECE8 ${subject.percent * 3.6}deg,
                        #E3ECE8 360deg
                      )`,
                    }}
                  >
                    <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full bg-white">
                      <span className="text-[17px]  text-slate-700">
                        {subject.percent}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 min-h-[38px] text-center text-[13px] font-bold leading-5 text-slate-700">
                    {subject.subject}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
          <div
            className=" mx-4 mb-4 flex items-center gap-3 rounded-xl border-0 bg-gradient-to-r from-[#e8f8f1] to-[#e2f5ed] px-4 py-3 "
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
              <CircleCheckBig
                size={18}
                className="text-emerald-600"
              />
            </div>
            <p className="text-[13px] font-semibold text-emerald-700">
              Excellent! Keep maintaining your attendance.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}