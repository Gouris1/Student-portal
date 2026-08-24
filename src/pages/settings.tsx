import { useEffect, useState } from "react";
import { User, Mail, Phone, BookOpen, GraduationCap, BadgeCheck, CircleCheckBig,} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

type Profile = {
  name: string;
  email: string;
  phone: string;
  program: string;
  semester: string;
  roll: string;
};

const defaultProfile: Profile = {
  name: "Gouri Sharma",
  email: "gourisharma98686@gmail.com",
  phone: "+91 9817724012",
  program: "Bachelor of Computer Applications",
  semester: "6th Semester",
  roll: "23BC035",
};

export function SettingsPage() {
  const [profile, setProfile] =
    useState<Profile>(defaultProfile);

  const [savedMessage, setSavedMessage] =
    useState(false);
  useEffect(() => {
    const savedProfile =
      localStorage.getItem("studentProfile");

    if (savedProfile) {
      try {
        const parsedProfile =
          JSON.parse(savedProfile);

        setProfile(parsedProfile);
      } catch (error) {
        console.error(
          "Saved profile could not be loaded:",
          error
        );
      }
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }));

    setSavedMessage(false);
  };
  const handleSave = () => {
    localStorage.setItem(
      "studentProfile",
      JSON.stringify(profile)
    );

    setSavedMessage(true);
    setTimeout(() => {
      setSavedMessage(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb] p-4 md:p-6">
      <div className="w-full">
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-slate-800">
            Profile Settings
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and update your profile information
          </p>
        </div>

       <div className="overflow-hidden rounded-xl  bg-white shadow-sm">
          <div className="border-b border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-indigo-100 shadow-sm">
                  <User
                    size={38}
                    className="text-indigo-600"
                  />
                </div>
                <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
              </div>
              <div className="flex-1">
                <h3 className="text text-slate-800">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {profile.program}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-indigo-200 bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Roll No: {profile.roll}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    <CircleCheckBig size={13} />
                    Online
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5">
            <div className="mb-5">
              <h3 className="text-l text-slate-800">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Update your academic and contact details
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <Label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-slate-600"
                >
                  Full Name
                </Label>
                <div className="relative">
                  <User
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
                  />
                  <Input
                    id="name"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    className="h-7 rounded border-slate-300 bg-slate-50 pl-10 text-slate-700 focus:border-indigo-500 focus:ring-black-500"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-600"
                >
                  Email Address
                </Label>
                <div className="relative">
                  <Mail
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
                  />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleChange}
                    className="h-7 rounded  border-slate-300 bg-slate-50 pl-10 text-slate-700 focus:border-indigo-500 focus:ring-black-500"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-slate-600"
                >
                  Phone Number
                </Label>
                <div className="relative">
                  <Phone
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
                  />
                  <Input
                    id="phone"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className="h-7 rounded border-slate-300 bg-slate-50 pl-10 text-slate-700 focus:border-indigo-500 focus:ring-black-500"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="program"
                  className="mb-2 block text-sm font-semibold text-slate-600"
                >
                  Program
                </Label>
                <div className="relative">
                  <BookOpen
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
                  />
                  <Input
                    id="program"
                    name="program"
                    value={profile.program}
                    onChange={handleChange}
                    className="h-7 rounded border-slate-300 bg-slate-50 pl-10 text-slate-700 focus:border-indigo-500 focus:ring-black-500"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="semester"
                  className="mb-2 block text-sm font-semibold text-slate-600"
                >
                  Semester
                </Label>
                <div className="relative">
                  <GraduationCap
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
                  />
                  <Input
                    id="semester"
                    name="semester"
                    value={profile.semester}
                    onChange={handleChange}
                    className="h-7 rounded border-slate-300 bg-slate-50 pl-10 text-slate-700 focus:border-indigo-500 focus:ring-black-500"
                  />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="roll"
                  className="mb-2 block text-sm font-semibold text-slate-600"
                >
                  Roll Number
                </Label>
                <div className="relative">
                  <BadgeCheck
                    size={18}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500"
                  />
                  <Input
                    id="roll"
                    name="roll"
                    value={profile.roll}
                    onChange={handleChange}
                    className="h-7 rounded border-slate-300 bg-slate-50 pl-10 text-slate-700 focus:border-indigo-500 focus:ring-black-500"
                  />
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {savedMessage && (
                  <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                    <CircleCheckBig size={16} />
                    Profile saved successfully
                  </div>
                )}
              </div>
              <Button
                type="button"
                onClick={handleSave}
                className="h-8 w-[120px] gap-2 rounded bg-indigo-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 hover:shadow-md"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}