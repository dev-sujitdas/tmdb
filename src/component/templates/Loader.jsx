

const Loader = ({ loading }) => {
  return (
    loading && (
      <div className="flex justify-center items-center flex-col min-h-screen w-screen">
        <div className="loader-container flex justify-center items-center relative">
          <div className="loader-border"></div>
          <div className="loader-content flex flex-col items-center justify-center">
            <span className="canvas-loader flex flex-col items-center justify-center">
              <p className="text-lg font-semibold text-slate-100 mt-4">
                Loading...
              </p>
            </span>
          </div>
        </div>
      </div>
    )
  );
};

export default Loader;
