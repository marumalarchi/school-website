function Gallery(props) {
    return(
        <div className="gallery" id="gallery">
            <button className="section-btn" >Gallery</button>
            <h2>Life at Our Centre</h2>
            <div className="imgBox">
                {props.img
                ? <img src={props.img} alt="Children at Marumalarchi Special Education Centre" />
                : <p>Photographs of our centre will be shown here soon.</p>}
            </div>
        </div>
    );
}

export default Gallery