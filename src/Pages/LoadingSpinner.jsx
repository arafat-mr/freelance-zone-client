import React, { useState } from "react";
import { DNA } from "react-loader-spinner";
// import { CircleLoader, } from "react-spinners";

function LoadingSpinner() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {/* //   {loading && <CircleLoader color='#36d7b7' loading={loading} size={60} />}

    //   <button onClick={() => setLoading((prev) => !prev)}></button>
    // </div> */}
      {loading && (
        <DNA
          visible={true}
          height="80"
          width="80"
          ariaLabel="dna-loading"
          wrapperStyle={{}}
          wrapperClass="dna-wrapper"
        />
      )}
    </div>
  );
}

export default LoadingSpinner;
