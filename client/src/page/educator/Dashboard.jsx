import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets, dummyDashboardData } from "../../assets/assets";

/* Stat card. Kept in this file because nothing else uses it yet — lift it into
   components/educator/ the moment a second page does. */
const StatCard = ({ icon, value, label }) => (
  <div className="flex items-center gap-3 rounded-md border border-blue-500/20 p-4 shadow-sm transition hover:shadow-md">
    <img src={icon} alt="" className="h-9 w-9 shrink-0" />
    <div className="min-w-0">
      <p className="text-2xl font-medium text-gray-600">{value}</p>
      <p className="truncate text-base text-gray-500">{label}</p>
    </div>
  </div>
);

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const Dashboard = () => {
  const { currency } = useContext(AppContext);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    // Swap for `await axios.get('/api/educator/dashboard')` later. The shape
    // this component reads is documented in the destructure below.
    const fetchDashboardData = async () => setDashboardData(dummyDashboardData);
    fetchDashboardData();
  }, []);

  if (!dashboardData) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div
          role="status"
          aria-label="Loading dashboard"
          className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"
        />
      </div>
    );
  }

  const { totalEarnings, totalCourses, enrolledStudentsData } = dashboardData;

  // dummyDashboardData has no totalEnrolments field — the "14" in the mockup
  // came from a real backend. Deriving it from the rows we actually have.
  const totalEnrolments = enrolledStudentsData.length;

  return (
    <div className="flex min-h-screen w-full flex-col items-start justify-between gap-8 p-4 pt-8 md:p-8">
      <div className="w-full space-y-5">
        {/* Stat cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            icon={assets.patients_icon}
            value={totalEnrolments}
            label="Total Enrolments"
          />
          <StatCard
            icon={assets.appointments_icon}
            value={totalCourses}
            label="Total Courses"
          />
          <StatCard
            icon={assets.earning_icon}
            value={`${currency}${totalEarnings.toFixed(2)}`}
            label="Total Earnings"
          />
        </div>

        {/* Latest enrolments */}
        <div>
          <h2 className="pb-4 text-lg font-medium">Latest Enrolments</h2>

          {enrolledStudentsData.length === 0 ? (
            <div className="rounded-md border border-dashed border-gray-300 p-10 text-center">
              <p className="font-medium text-gray-700">No enrolments yet</p>
              <p className="pt-1 text-sm text-gray-500">
                Publish a course and the first sign-ups will show up here.
              </p>
            </div>
          ) : (
            <div className="w-full overflow-hidden rounded-md border border-gray-500/20">
              {/* overflow-x-auto: the table has a floor width, so on a phone it
                  scrolls sideways instead of crushing the columns. */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] table-auto">
                  <thead className="border-b border-gray-500/20 text-left text-sm text-gray-900">
                    <tr>
                      <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">
                        #
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Student name
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Course Title
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-gray-500">
                    {enrolledStudentsData.map((item, index) => (
                      <tr
                        key={`${item.student._id}-${item.courseTitle}-${index}`}
                        className="border-b border-gray-500/20 last:border-0 hover:bg-gray-50"
                      >
                        <td className="hidden px-4 py-3 text-center sm:table-cell">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.student.imageUrl}
                              alt=""
                              loading="lazy"
                              className="h-9 w-9 shrink-0 rounded-full object-cover"
                            />
                            <span className="truncate">{item.student.name}</span>
                          </div>
                        </td>
                        <td className="truncate px-4 py-3">{item.courseTitle}</td>
                        {/* purchaseDate does not exist on enrolledStudentsData
                            yet. Renders "—" until the API sends it. */}
                        <td className="whitespace-nowrap px-4 py-3">
                          {formatDate(item.purchaseDate)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;