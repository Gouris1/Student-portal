import { useState } from "react";
import { BookOpen, Clock, User, Mail, GraduationCap, CalendarDays, CheckCircle2, X,} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger, } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

type Course = {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  weeks: number;
  progress: number;

  enrolled?: boolean;

  studentName?: string;
  studentEmail?: string;
  startDate?: Date;
};

export function Courses() {
  const [courses, setCourses] = useState<Course[]>([
    {id: 1,title: "Computer Graphics",instructor: "Dr. Sharma",duration: "12 Weeks",weeks: 12,progress: 90,},
    {id: 2,title: "Operating System",instructor: "Prof. Verma",duration: "10 Weeks",weeks: 10,progress: 75,},
    {id: 3,title: "Cyber Security",instructor: "Dr. Singh",duration: "14 Weeks",weeks: 14,progress: 70,},
    {id: 4,title: "Web Development",instructor: "Mr. Kumar",duration: "16 Weeks",weeks: 16,progress: 85,},
    {id: 5,title: "Full-Stack",instructor: "Dr. Jyoti",duration: "20 Weeks",weeks: 20,progress: 80,},
    {id: 6,title: "AI & ML",instructor: "Miss. Sharma",duration: "18 Weeks",weeks: 18,progress: 90,},
  ]);

  const availableCourses: Course[] = [
    {id: 7,title: "Python Programming",instructor: "Mr. Rahul",duration: "14 Weeks",weeks: 14,progress: 60,},
    {id: 8,title: "Java Programming",instructor: "Dr. Mehta",duration: "16 Weeks",weeks: 16,progress: 70,},
    {id: 9,title: "Data Structures",instructor: "Prof. Gupta",duration: "12 Weeks",weeks: 12,progress: 75,},
    {id: 10,title: "Database Management",instructor: "Dr. Kapoor",duration: "10 Weeks",weeks: 10,progress: 76,},
    {id: 11,title: "Computer Networks",instructor: "Mr. Arjun",duration: "14 Weeks",weeks: 14,progress: 67,},
    {id: 12,title: "Software Engineering",instructor: "Dr. Neha",duration: "12 Weeks",weeks: 12,progress: 85,},
  ];

  const [panelOpen, setPanelOpen] = useState(false);
  const [viewCourseOpen, setViewCourseOpen] = useState(false);
  const [viewedCourse, setViewedCourse] = useState<Course | null>(null);

  const [selectedCourse, setSelectedCourse] = useState("");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [successMessage, setSuccessMessage] = useState(false);

  const selectedCourseData = availableCourses.find(
    (course) => course.title === selectedCourse
  );

  const courseStyles = [
    { accent: "#2563eb", soft: "#dbeafe", track: "#dbeafe" },
    { accent: "#10b981", soft: "#dff7ed", track: "#dff7ed" },
    { accent: "#7c3aed", soft: "#ede9fe", track: "#ede9fe" },
    { accent: "#f97316", soft: "#ffead9", track: "#ffead9" },
    { accent: "#2196f3", soft: "#e5f3ff", track: "#e5f3ff" },
    { accent: "#ec4899", soft: "#fce7f3", track: "#fce7f3" },
  ];

  const handleOpenPanel = () => {
    setSelectedCourse("");
    setStudentName("");
    setEmail("");
    setStartDate(new Date());
    setSuccessMessage(false);
    setPanelOpen(true);
  };

  const handleClosePanel = () => {
    setPanelOpen(false);
    setSelectedCourse("");
    setStudentName("");
    setEmail("");
    setStartDate(new Date());
    setSuccessMessage(false);
  };

  const handleViewCourse = (course: Course) => {
    setViewedCourse(course);
    setViewCourseOpen(true);
  };

  const handleCloseViewCourse = () => {
    setViewedCourse(null);
    setViewCourseOpen(false);
  };

  const handleEnroll = () => {
    if (!selectedCourseData) {
      alert("Please select a course");
      return;
    }

    const alreadyAdded = courses.some(
      (c) => c.title === selectedCourseData.title
    );

    if (alreadyAdded) {
      alert("This course is already added");
      return;
    }

    setCourses((prev) => [
      ...prev,
      {
        ...selectedCourseData,
        studentName,
        studentEmail: email,
        startDate,
        enrolled: true,
      },
    ]);

    setSuccessMessage(true);

    setTimeout(() => {
      handleClosePanel();
    }, 1000);
  };

  const getEndDate = () => {
    if (!selectedCourseData || !startDate) return null;

    const end = new Date(startDate);

    end.setDate(end.getDate() + selectedCourseData.weeks * 7);

    return end;
  };

  const endDate = getEndDate();

  const formatDate = (date: Date | undefined | null) => {
    if (!date) return "Not selected";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
      <div className="min-h-screen bg-[#F1F3F7] px-6 pt-2 pb-8">
         <div className="mb-4 w-full">
        <div className=" flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">
                Courses
              </h2>
               <p className="mt-1 text-[14px] text-slate-500">
                Continue learning and track your progress
              </p>
            </div>
          <Button
            onClick={handleOpenPanel}
            className="h-9 w-30 rounded-xl bg-gradient-to-r from-[#4338CA] via-[#5B3FD4] to-[#4338CA] px-8 text-[14px] font-semibold text-white hover:bg-[#1D4ED8]"
          >
            + New Course
          </Button>
        </div>
       <div className="mt-4 overflow-hidden rounded-2xl k bg-white">
          <div className="grid grid-cols-[65px_1.5fr_1.35fr_1.25fr_1.15fr] items-center bg-gradient-to-r from-[#4934c7] via-[#5942d5] to-[#4630bb] px-5 py-3.5 text-[14px] font-bold uppercase tracking-wide text-white">
            <p>Course</p>
            <p>Instructor</p>
            <p>Progress</p>
            <p className="text-center">Action</p>
          </div>
          {courses.map((course) => {
            const style =
              courseStyles[(course.id - 1) % courseStyles.length];
            return (
              <div
                key={course.id}
               className="grid grid-cols-[2.5fr_1.2fr_1.5fr_120px] items-center border-b border-[#EEF2F8] px-10 py-2 transition-all duration-300 hover:bg-[#FAFCFF]"
              >
                <div className="flex items-center gap-5">
                  <div
                    className="flex h-[58px] w-[58px] items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: style.soft,
                    }}
                  >
                    <BookOpen
                      size={28}
                      strokeWidth={2.1}
                      style={{
                        color: style.accent,
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#13275B]">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-medium text-[#64748B]">
                      {course.instructor}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#7283A8]">
                  <Clock
                    size={18}
                    strokeWidth={2.2}
                  />
                  <span className="text-[14px] font-medium">
                    {course.duration}
                  </span>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span
                    className="text-[15px] font-semibold"  
                      style={{
                        color: style.accent,
                      }}
                    >
                      {course.progress}%
                    </span>
                  </div>
                  <Progress
                    value={course.progress}
                    className="h-[8px] rounded-full"
                    style={{
                      backgroundColor: style.track,
                    }}
                    indicatorStyle={{
                      backgroundColor: style.accent,
                    }}
                  />
                </div>
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    onClick={() =>
                      handleViewCourse(course)
                    }
                    className="h-8 w-[90px] rounded-lg border-2 bg-white text-[15px] font-semibold transition-all duration-300 hover:text-white"
                    style={{
                      borderColor: style.accent,
                      color: style.accent,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        style.accent;
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor =
                        "#fff";
                      e.currentTarget.style.color =
                        style.accent;
                    }}
                  >
                    View
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
        <div
          onClick={handleClosePanel}
          className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-all duration-300 ${
            panelOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        />
          <div
           className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[420px] overflow-y-auto bg-white shadow-[0_0_40px_rgba(15,23,42,0.15)] transition-transform duration-500 ${
            panelOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
          <div className="sticky top-0 z-20 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-white px-8 py-6">
            <button
              onClick={handleClosePanel}
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-slate-100"
            >
             <X size={20} />
            </button>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">
               <GraduationCap
                size={28}
                className="text-[#2563EB]"
               />
              </div>
              <div>
               <h2 className="text-[26px] font-bold text-slate-900">
                 Course Enrollment
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Fill your details to enroll
              </p>
           </div>
          </div>
        </div>
       <form
         className="space-y-6 px-8 py-7"
         onSubmit={(e) => {
         e.preventDefault();
         handleEnroll();
         }}
        >
       <div className="space-y-2">
          <Label className="text-sm font-semibold text-slate-700">
           Student Name
          </Label>
          <div className="relative">

            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
           <Input
             required
             value={studentName}
             onChange={(e) => setStudentName(e.target.value)}
             placeholder="Enter your full name"
             className="h-6 rounded border border-slate-300 pl-11 pr-4 shadow-sm focus:border-[#2563EB]"
           />

          </div>
        </div>
        <div className="space-y-2">
         <Label className="text-sm font-semibold text-slate-700">
           Email Address
          </Label>
          <div className="relative">
            <Mail
             size={18}
             className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
           />
           <Input
             required
             type="email"
             value={email}
             onChange={(e) => setEmail(e.target.value)}
             placeholder="Enter your email"
             className="h-6 rounded border border-slate-300 pl-11 pr-4 shadow-sm focus:border-[#2563EB]"
            />
          </div>
        </div>
        <div className="space-y-2">
         <Label className="text-sm font-semibold text-slate-700">
           Select New course
          </Label>
          <Select
            value={selectedCourse}
            onValueChange={setSelectedCourse}
          >
           <SelectTrigger className="h-6 w-full  border border-slate-300 bg-white px-4 shadow-sm">
             <SelectValue placeholder="Choose Course" />
            </SelectTrigger>
            <SelectContent className="roundede border border-black-200 bg-white shadow-xl">
              {availableCourses.map((course) => (
               <SelectItem
                 key={course.id}
                 value={course.title}
                 className="cursor-pointer rounded-none border-b border-black py-3 text-[15px] hover:bg-blue-50 focus:bg-blue-50 last:border-b-0"
                >
                 {course.title}
               </SelectItem>
              ))}
            </SelectContent>
         </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-slate-700">
            Course Duration
         </Label>
         <div className="flex h-6 items-center gap-3 rounded border border-slate-300 bg-white px-4 shadow-sm">
           <Clock
             size={18}
             className="text-[#2563EB]"
           />
            <span className="font-medium text-slate-700">
              {selectedCourseData
              ? selectedCourseData.duration
              : "Select a course"}
           </span>
         </div>
       </div>

       <div className="space-y-2">
         <Label className="text-sm font-semibold text-slate-700">
           Course Start Date
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                type="button"
                className="h-6 w-full justify-start rounded border border-slate-300 bg-white px-4 shadow-sm hover:bg-slate-50"
              >
               <CalendarDays
                 size={18}
                 className="mr-3 text-[#2563EB]"
                />
                {formatDate(startDate)}
              </Button>
           </PopoverTrigger>
           <PopoverContent
             align="start"
             sideOffset={6}
             className="w-auto rounded-xl border border-slate-200 bg-white p-3 shadow-xl"
            >
             <Calendar
               mode="single"
               selected={startDate}
               onSelect={setStartDate}
               className="rounded-lg"
              />
           </PopoverContent>
         </Popover>
        </div>
        {selectedCourseData && startDate && (
        <div className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-2.5">
          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
               Start Date
              </p>
              <p className="mt-1 font-semibold text-[#2563EB]">
                {formatDate(startDate)}
             </p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
               Expected End
             </p>
             <p className="mt-1 font-semibold text-[#2563EB]">
               {formatDate(endDate)}
             </p>
           </div>
         </div>
       </div>
      )}

      {successMessage && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 shadow-sm">
          <CheckCircle2
            size={20}
            className="text-green-600"
          />
          <span className="text-sm font-semibold text-green-700">
            Course Added Successfully!
          </span>
       </div>
      )}
      <Button
        type="submit"
        disabled={successMessage}
        className="mt-2 h-10 w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F8CFF] text-base font-semibold text-white shadow-lg transition-all duration-300 hover:from-[#1D4ED8] hover:to-[#2563EB]"
      >
       {successMessage
       ? "Course Added"
       : "Enroll in Course"}
     </Button>
    </form>
    </div>
      {viewCourseOpen && viewedCourse && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="relative w-full max-w-[520px] overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-[#2563EB] to-[#4F8CFF] px-7 py-5 text-white">
              <button
                onClick={handleCloseViewCourse}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
               <X size={18} />
              </button>
               <div className="flex items-center gap-5">
                 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                 <BookOpen size={30} />
                </div>
                <div>
                 <h2 className="text-[28px] font-bold">
                   {viewedCourse.title}
                 </h2>
                 <p className="mt-1 text-sm text-blue-100">
                   Course Information
                 </p>
              </div>
            </div>
          </div>
          <div className="space-y-6 p-7">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Instructor
                </p>
                <p className="mt-3 text-lg font-semibold text-slate-800">
                 {viewedCourse.instructor}
               </p>
              </div>
               <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                 <p className="text-xs uppercase tracking-wide text-slate-500">
                   Duration
                 </p>
                 <p className="mt-3 text-lg font-semibold text-slate-800">
                   {viewedCourse.duration}
                 </p>
               </div>
            </div>

            {viewedCourse.enrolled && (
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <h3 className="mb-5 text-lg font-bold text-[#2563EB]">
                  Student Details
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                     <span className="flex items-center gap-2 text-slate-600">
                       <User size={16} />
                        Student
                      </span>
                      <span className="font-semibold text-slate-900">
                       {viewedCourse.studentName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                     <span className="flex items-center gap-2 text-slate-600">
                       <Mail size={16} />
                         Email
                     </span>
                     <span className="font-semibold text-slate-900">
                       {viewedCourse.studentEmail}
                     </span>
                   </div>
                   <div className="flex items-center justify-between">
                     <span className="flex items-center gap-2 text-slate-600">
                       <CalendarDays size={16} />
                        Start Date
                      </span>
                      <span className="font-semibold text-slate-900">
                       {formatDate(viewedCourse.startDate)}
                     </span>
                  </div>
                </div>
              </div>
            )}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-base font-semibold text-slate-700">
                  Course Progress
                </span>
                <span className="text-lg font-bold text-[#2563EB]">
                  {viewedCourse.progress}%
                </span>
             </div>
             <Progress
               value={viewedCourse.progress}
               className="h-3 rounded-full bg-slate-200 [&>div]:bg-[#2563EB]"
              />
           </div>
           <div className="flex justify-center pt-3">
             <Button
               onClick={handleCloseViewCourse}
               className="h-10 w-40 rounded-xl bg-[#2563EB] text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#1D4ED8]"
              >
                Close
              </Button>
           </div>
          </div>
        </div>
      </div>
     )}
    </div>
   </div>
  );
}