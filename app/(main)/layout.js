import React from "react";

const MainLayout = ({ children }) => {
  return <div className="container mx-auto my-20">{children}</div>;
};

export default MainLayout;



//todo--->
// The MainLayout component acts as a wrapper for other components or pages, providing consistent layout styling. It centers its children within a container that has automatic horizontal margins (mx-auto) and vertical margins (my-20), giving the content space and ensuring it is positioned nicely in the middle of the page. This layout can be reused across different parts of the application for uniformity.








