import React from "react";

const WaitlistPage = () => {
  return (
    <div className="mt-20 fixed w-full">
      <div className="aspect-video w-full ">
        <iframe
          style={{width:"100%"}}
          height="569"
          src="https://driftiq-waitlist.created.app"
          title="Waiting List Landing Page"
          frameBorder="0"
        ></iframe>
      </div>
    </div>
  );
};

export default WaitlistPage;

//todo-->
// The WaitlistPage component embeds an external waitlist page within your app using an iframe. It has a fixed position with a top margin, ensuring it stays in place as the user scrolls. The iframe is responsive, maintaining a 16:9 aspect ratio, and spans the full width of its container. The embedded page is sourced from the provided URL, and the iframe is styled to have a fixed height and no border, allowing for a smooth integration of the external content into your app.
