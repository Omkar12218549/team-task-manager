import './AnimatedBackground.css';

const AnimatedBackground = () => {
  return (
    <div className="animated-background">
      {/* Wave 1 */}
      <div className="wave-container">
        <div className="cube cube-1"></div>
        <div className="cube cube-2"></div>
        <div className="cube cube-3"></div>
        <div className="cube cube-4"></div>
        <div className="cube cube-5"></div>
      </div>
      {/* Wave 2 */}
      <div className="wave-container wave-2">
        <div className="cube cube-1"></div>
        <div className="cube cube-2"></div>
        <div className="cube cube-3"></div>
        <div className="cube cube-4"></div>
        <div className="cube cube-5"></div>
      </div>
      {/* Wave 3 */}
      <div className="wave-container wave-3">
        <div className="cube cube-1"></div>
        <div className="cube cube-2"></div>
        <div className="cube cube-3"></div>
        <div className="cube cube-4"></div>
        <div className="cube cube-5"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;
