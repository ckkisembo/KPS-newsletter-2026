import Slideshow from './Slideshow';

// A slideshow set like a framed picture on a gallery wall: dark frame, pale mat, square window.
// Props: title (shown at the top of the frame) and slides (see Slideshow.jsx)
function GalleryFrame(props) {
  return (
    <figure className="gallery-frame">
      <h5 className="gallery-title">{props.title}</h5>
      <Slideshow slides={props.slides} />
    </figure>
  );
}

export default GalleryFrame;
