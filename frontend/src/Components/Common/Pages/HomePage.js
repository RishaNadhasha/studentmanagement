import React from 'react'
function HomePage() {
  return (
    <div>
<div id="carouselExample" class="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="https://epe.brightspotcdn.com/64/73/ff35f82b4be3b2bad0eeb7362927/12172020-tc-williams-from-king-street-cc.jpg" class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="https://media.istockphoto.com/id/96936221/photo/school-building-with-flag.jpg?s=612x612&w=0&k=20&c=KLAcx78wj3hf1c4ZwgpfB-vdS0eM9ply5yAstmcDqUE=" class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="https://www.nawy.com/blog/wp-content/uploads/2022/09/schools-in-new-cairo.jpg" class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
    </div>
  )
}

export default HomePage
