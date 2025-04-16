import React from "react";
import TestDriveList from "./_components/test-drive-list";

export const metadata = {
  title: "Test Drives | DriftIQ Admin",
  description: "Manage test drive bookings",
};

const TestDrivePage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Test Drive Management</h1>
      <TestDriveList />
    </div>
  );
};

export default TestDrivePage;


//todo-->

// The TestDrivePage component is a client-side React component in a Next.js application that serves as the admin interface for managing test drive bookings. It begins with a metadata object specifying the page title and description, which helps enhance SEO and browser tab context for admin users, clearly indicating that this page is dedicated to managing test drives within the DriftIQ Admin dashboard.

// The core of the component consists of a structured and styled layout. It wraps its content inside a div with padding (p-6), ensuring that the page content doesn’t touch the edges and maintains a clean layout. The page features a prominent heading (<h1>) styled with Tailwind CSS classes to appear bold and slightly larger (text-2xl font-bold mb-6), clearly labeling the section as "Test Drive Management" for quick recognition.

// Below the heading, it renders a TestDriveList component, which likely handles the display of test drive requests or bookings—possibly showing data in a table or list format. This encapsulated approach promotes modularity and separation of concerns, making it easy to maintain and scale this page’s functionality. Overall, the component forms a focused and neatly organized admin page to manage and monitor all test drive-related activities in the application.
