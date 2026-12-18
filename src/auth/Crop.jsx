import React, { useState } from "react";
import { Image as Picture } from "lucide-react";

export function Crop({ image, close }) {
  const [scale, set] = useState(1.8);
  const [offset, move] = useState([0, 0]);
  function save() {
    let c = document.createElement("canvas");
    c.width = c.height = 320;
    let r = (320 * scale) / Math.min(image.width, image.height);
    c.getContext("2d").drawImage(
      image,
      160 - (image.width * r) / 2 + offset[0],
      160 - (image.height * r) / 2 + offset[1],
      image.width * r,
      image.height * r,
    );
    close(c.toDataURL("image/jpeg", 0.85));
  }
  return (
    <section className="auth center">
      <h2>Crop your photo</h2>
      <p>For best results, use a PNG or JPG image at least 300 × 300px.</p>
      <div
        className="crop"
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.buttons)
            move(
              offset.map((v, i) => {
                let limit =
                  160 *
                  ((scale * [image.width, image.height][i]) /
                    Math.min(image.width, image.height) -
                    1);
                return Math.min(
                  limit,
                  Math.max(
                    -limit,
                    v +
                      ([e.movementX, e.movementY][i] * 320) /
                        (e.currentTarget.clientWidth * 0.75),
                  ),
                );
              }),
            );
        }}
      >
        <img
          draggable="false"
          src={image.src}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width:
              (100 * image.width) / Math.min(image.width, image.height) + "%",
            height:
              (100 * image.height) / Math.min(image.width, image.height) + "%",
            transform:
              "translate(" +
              (-50 +
                (((offset[0] * 75) / 320) *
                  Math.min(image.width, image.height)) /
                  image.width) +
              "%," +
              (-50 +
                (((offset[1] * 75) / 320) *
                  Math.min(image.width, image.height)) /
                  image.height) +
              "%) scale(" +
              scale * 0.75 +
              ")",
            objectPosition: "center",
          }}
        />
      </div>
      <div className="zoomLine">
        <Picture size={15} />
        <input
          type="range"
          aria-label="Zoom"
          min="1.34"
          max="3"
          step=".01"
          value={scale}
          onChange={(e) => {
            set(+e.target.value);
            move([0, 0]);
          }}
        />
        <Picture size={22} />
      </div>
      <div className="row">
        <button onClick={() => close()}>Cancel</button>
        <button className="dark" onClick={save}>
          Save Photo
        </button>
      </div>
    </section>
  );
}
