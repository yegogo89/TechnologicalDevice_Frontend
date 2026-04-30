import React, { useRef, useEffect, useState } from "react";

const CarouselCards = ({ products }) => {
  const carouselRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(3);
  const GAP = 16;

  // animacion del scroll para el paso entre tarjetas 
  const animatedScroll = (element, target, duration = 5) => {
  const start = element.scrollLeft;
  const change = target - start;
  const startTime = performance.now();

  // función easing (ease-in-out)
  const easeInOut = (t) =>
    t < 0.5
      ? 2 * t * t
      : 1 - Math.pow(-2 * t + 2, 2) / 2;

  const animate = (currentTime) => {
    const elapsed = (currentTime - startTime) / duration;
    const progress = Math.min(elapsed, 1);

    element.scrollLeft = start + change * easeInOut(progress);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };
  requestAnimationFrame(animate);
};


  useEffect(() => {
    if (!carouselRef.current) return;

    const updateLayout = () => {
      const container = carouselRef.current;
      if (!container) return;

      // calcular cantidad de cards visibles según pantalla
      let visible = 3;
      if (window.innerWidth < 768) visible = 1;
      else if (window.innerWidth < 992) visible = 2;
      setCardsVisible(visible);

      const containerWidth = container.getBoundingClientRect().width;
      const totalGap = GAP * (visible - 1);
      setCardWidth((containerWidth - totalGap) / visible);
    };

    const ro = new ResizeObserver(updateLayout);
    ro.observe(carouselRef.current);
    updateLayout();

    window.addEventListener("resize", updateLayout);
    return () => {
      window.removeEventListener("resize", updateLayout);
      ro.disconnect();
    };
  }, []);

  const scrollByVisible = () => (cardWidth + GAP) * cardsVisible;

  const handleNext = () => {
    const container = carouselRef.current;
    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
      const targe = Math.min(container.scrollLeft + scrollByVisible(),
      maxScroll
  );
  animatedScroll(container, targe, 2600)

    // scroll nomal cambiado por el animatedScroll
    // container.scrollTo({
    //   left: Math.min(container.scrollLeft + scrollByVisible(), maxScroll),
    //   behavior: "smooth",
    // });
  };

  const handlePrev = () => {
    const container = carouselRef.current;
    if (!container) return;

    const targe = Math.max(container.scrollLeft - scrollByVisible(),
    0
        );
    // scroll oriignal para el cambio entre cards
    // container.scrollTo({
    //   left: Math.max(container.scrollLeft - scrollByVisible(), 0),
    //   behavior: "smooth",
    // });
    animatedScroll(container, targe, 2600);
  };

  return (
    <div className="carouselCardsProducts position-relative align-items-center py-3">
      <div
        ref={carouselRef}
        className="d-flex overflow-hidden"
        style={{
          gap: `${GAP}px`,
          scrollBehavior: "smooth",
          padding: "30px auto",
          margin: "30px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="card shadow-lg bg-dark"
            style={{
              flex: "10 0 auto",
              width: `${cardWidth}px`,
              borderRadius: "20px",
              height: "260px",
              display: "flex",
              flexDirection: "row",
              overflow: "hidden",
              border: "none",
            }}
          >
            <img
              src={product.img}
              alt={product.title || product.nombre}
              className="card-img-top img-fluid shadow-lg p-2 mx-2"
              loading="lazy"
              style={{
                width: "50%",
                objectFit: "contain",
              }}
            />

            <div
              className="card-body text-center text-bg-dark"
              style={{ padding: "20px", fontSize: "1rem" }}
            >
              <h5>{product.nombre}</h5>
              <h6 className="text-muted">{product.categoria}</h6>
              <p className="small">{product.descripcion}</p>
              <p className="fw-bold">{product.valor}</p>
              <button
                className="btn text-white rounded-3"
                style={{
                  backgroundColor: "#294129ff",
                  boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.5)",
                }}
                onClick={handlePrev}
              >
                <i className="bi bi-bag-fill me-2"></i>Comprar
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        className="btn btn-dark position-absolute top-50 start-2 translate-middle-y mx-2 shadow-lg"
        onClick={handlePrev}
      >
        &lt;
      </button>
      <button
        className="btn btn-dark position-absolute top-50 end-0 translate-middle-y mx-2 shadow-lg"
        onClick={handleNext}
      >
        &gt;
      </button>
    </div>
  );
};
export default CarouselCards;
