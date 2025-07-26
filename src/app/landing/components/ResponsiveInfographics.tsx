'use client'

import { useEffect, useState } from "react";

const ResponsiveInfographics = () => {
  const [customerImgSrc, setCustomerImgSrc] = useState("");
  const [builderImgSrc, setBuilderImgSrc] = useState("");

  const updateImages = () => {
    const screenWidth = window.innerWidth;

    if (screenWidth <= 480) {
      setCustomerImgSrc("images/updated_icons/mobile/350w/customer.png");
      setBuilderImgSrc("images/updated_icons/mobile/350w/builder.png");
    } else if (screenWidth <= 768) {
      setCustomerImgSrc("images/updated_icons/mobile/700w/customer.png");
      setBuilderImgSrc("images/updated_icons/mobile/700w/builder.png");
    } else if (screenWidth <= 1024) {
      setCustomerImgSrc("images/updated_icons/Landscape/800w/customer.png");
      setBuilderImgSrc("images/updated_icons/Landscape/800w/builder.png");
    } else {
      setCustomerImgSrc("images/Infographics/JPG_Landscape/Customer.jpg");
      setBuilderImgSrc('images/Infographics/JPG_Landscape/Builder.jpg');
    }
  };

  useEffect(() => {
    // Run the image update logic on initial render and window resize
    updateImages();
    window.addEventListener("resize", updateImages);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", updateImages);
    };
  }, []);

  return (
    <div className="container mx-auto">
      {/* Infographics */}
      <div className="flex gap-4 justify-center my-4">

        <div>
          <h4>For Customers</h4>
        </div>
        <img
          id="customer-infograph"
          src={customerImgSrc}
          alt="Customer Infographic"
          className="rounded rounded-xl object-contain"
        />

        <div>
          <h4>For Builder</h4>
        </div>

        <img
          id="builder-infograph"
          src={builderImgSrc}
          alt="Builder Infographic"
          className="rounded rounded-xl object-contain"
        />
      </div>


    </div>
  );
};

export default ResponsiveInfographics;
