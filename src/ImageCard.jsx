import React from 'react'

const ImageCard = ({ image }) => {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={image.urls.regular}
          alt={image.alt_description || "Random Unsplash image"}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      {image.user?.name && (
        <div className="px-4 py-3 text-sm text-slate-600">
          Photo by <span className="font-semibold text-slate-800">{image.user.name}</span>
        </div>
      )}
    </article>
  )
}

export default ImageCard