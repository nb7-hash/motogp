import "./index.css"

const Track = () => {
  return (
   
    <div class="track-card">
      <div class="track-image">
        <img src="https://res.cloudinary.com/dkvjzljuz/image/upload/v1796636428/sepang-international-circuit-track-map-poster-vector_nvzg9u.jpg" alt="Track layout" />
      </div>

      <div class="track-stats">
        <div class="stat">
          <p class="stat-label">LENGTH</p>
          <p class="stat-value">5.54 km</p>
        </div>
        <div class="stat">
          <p class="stat-label">TURNS</p>
          <p class="stat-value">15</p>
          <button className="race-btn1">View Circuit</button>
        </div>
      </div>
    </div>
   
  );
};

export default Track;
