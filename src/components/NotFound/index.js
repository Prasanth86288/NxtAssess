import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <div className="cardlu-container">
      <img
        src="https://res.cloudinary.com/dnxaaxcjv/image/upload/v1747713515/Screenshot_2025-05-20_092042_iumvbs.png"
        alt="not found"
        className="not-found-image"
      />
      <h1 className="oops">Page Not Found</h1>
      <p className="text">
        We are sorry, the page you requested could not be found
      </p>
    </div>
  </div>
)

export default NotFound
