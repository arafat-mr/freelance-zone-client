import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import { Outlet, useLocation } from "react-router";
import Footer from "../Footer/Footer";
import LoadingSpinner from "../../Pages/LoadingSpinner";
import HeaderTypewriter from "../../Pages/HeaderTypewriter";


const Root = () => {
  const location =useLocation()
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    
    setLoading(true);

  
    const timer = setTimeout(() => setLoading(false), 100);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div>
      <Header />
<HeaderTypewriter/>

      {/* <Outlet />
       */}
       {loading ? (
          <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
          </div>
        ) : (
        
          <Outlet />
        )}
     <Footer/>
    </div>
  );
};

export default Root;
