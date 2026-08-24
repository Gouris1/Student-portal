import { useState } from "react";
import { CalendarDays, } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,} from "@/components/ui/pagination";

const assignments = [
  { title: "React Dashboard UI", subject: "Web Development", due: "15 July 2026", status: "Pending", },
  { title: "OpenGL Practical", subject: "Computer Graphics", due: "18 July 2026", status: "In Progress", },
  { title: "Python Mini Project", subject: "Python Programming", due: "20 July 2026", status: "Completed", },
  { title: "Full-Stack Project", subject: "Full-Stack", due: "23 July 2026", status: "Pending", },
  { title: "Web Designing Report", subject: "Web Designing", due: "25 July 2026", status: "In Progress", },
  { title: "Cloud Computing Project", subject: "Cloud Computing", due: "30 July 2026", status: "Completed", },
  { title: "Java Programming Lab", subject: "Java Programming", due: "02 August 2026",status: "Pending", },
  { title: "Database Management Report", subject: "DBMS", due: "05 August 2026", status: "In Progress", },
  { title: "Computer Networks Assignment",subject: "Computer Networks",due: "08 August 2026",status: "Completed", },
  { title: "Software Engineering Case Study", subject: "Software Engineering", due: "12 August 2026", status: "Pending", },
  { title: "Operating System Report", subject: "Operating System", due: "15 August 2026", status: "In Progress", },
  { title: "Data Structure Practical", subject: "Data Structures", due: "18 August 2026", status: "Completed", },
  { title: "JavaScript Form Validation", subject: "JavaScript", due: "20 August 2026", status: "Pending", },
  { title: "HTML Portfolio Website", subject: "Web Development", due: "23 August 2026", status: "Completed", },
  { title: "CSS Responsive Layout", subject: "Web Designing", due: "25 August 2026", status: "In Progress", },
  { title: "React Student Portal",subject: "React", due: "28 August 2026", status: "Pending", },
  { title: "Node.js API Project", subject: "Node.js", due: "01 September 2026", status: "In Progress", },
  { title: "MongoDB Database Design", subject: "MongoDB", due: "04 September 2026", status: "Completed", },
  { title: "Cyber Security Report", subject: "Cyber Security", due: "07 September 2026", status: "Pending",},
  { title: "Artificial Intelligence Project", subject: "Artificial Intelligence", due: "10 September 2026", status: "In Progress",},
  { title: "Final Semester Major Project", subject: "Full-Stack Development", due: "10 October 2026", status: "Completed", },
];
function StatusBadge({ status }: { status: string }) {
  if (status === "Completed") {
    return (
      <span className="inline-flex w-fit items-center justify-center gap-1 rounded-full border border-green-200 bg-green-50 px-1 py-1 text-xs font-semibold text-green-700">
        Completed
      </span>
    );
  }

  if (status === "Pending") {
    return (
      <span className="inline-flex w-fit items-center justify-center gap-1 rounded-full border border-red-200 bg-red-50 px-1 py-1 text-xs font-semibold text-red-600">
        Pending
      </span>
    );
  }

  return (
    <span className="inline-flex w-fit items-center justify-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-1 py-1 text-xs font-semibold text-amber-700">
      In Progress
    </span>
  );
}


export function Assignments() {
  const [currentPage, setCurrentPage] = useState(1);

  const assignmentsPerPage = 7;

  const totalPages = Math.ceil(
    assignments.length / assignmentsPerPage
  );

  const startIndex =
    (currentPage - 1) * assignmentsPerPage;

  const currentAssignments = assignments.slice(
    startIndex,
    startIndex + assignmentsPerPage
  );

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((previousPage) => previousPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((previousPage) => previousPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] px-4 py-5 md:px-6">
      <div className="mb-4 w-full">
        <h2 className="text-2xl font-bold text-slate-800">
          Assignments
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          View and manage your assignment details
        </p>
      </div>

      <section className="w-full overflow-hidden rounded-xl  bg-white shadow-sm">
        <div className="overflow-x-auto">
          <div className="min-w-[850px]">
            <div className="grid grid-cols-[65px_1.5fr_1.35fr_1.25fr_1.15fr] items-center bg-gradient-to-r from-[#4934c7] via-[#5942d5] to-[#4630bb] px-5 py-3.5 text-[14px] font-bold uppercase tracking-wide text-white">
              <div className="text-center">  No. </div>
              <div> Assignment</div>
              <div> Subject</div>
              <div> Due Date</div>
              <div> Status </div>
            </div>

            {currentAssignments.map((item, index) => (
              <div
                key={item.title}
                className="grid grid-cols-[65px_1.5fr_1.35fr_1.25fr_1.15fr] items-center border-b border-slate-200 px-4 py-3 transition-colors duration-200 hover:bg-indigo-50/40 last:border-b-0"
              >
                <div className="flex justify-center">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {startIndex + index + 1}
                  </span>
                </div>
                <div>
                   <h3 className="text-[15px] text-[#35527D]">
                    {item.title}
                  </h3>
                </div>
                <div>
                  <span className="text-[15px] text-[#35527D]">
                    {item.subject}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[15px] text-[#35527D]">
                  <CalendarDays
                    size={17}
                    className="shrink-0 text-indigo-600"
                  />
                  <span>
                    {item.due}
                  </span>
                </div>
                <div className="flex justify-center">
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:flex-row">
          <p className="text-xs text-slate-500">
            Showing {startIndex + 1}–
            {Math.min(
              startIndex + assignmentsPerPage,
              assignments.length
            )}{" "}
            of {assignments.length} assignments
          </p>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(event) => {
                    event.preventDefault();
                    handlePrevious();
                  }}
                  className={
                    currentPage === 1
                      ? "pointer-events-none opacity-40"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink
                    href="#"
                    isActive={currentPage === page}
                    onClick={(event) => {
                      event.preventDefault();
                      setCurrentPage(page);
                    }}
                    className="cursor-pointer"
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(event) => {
                    event.preventDefault();
                    handleNext();
                  }}
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-40"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </section>
    </div>
  );
}