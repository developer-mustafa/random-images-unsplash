import React from 'react'
import ImageCard from './ImageCard'
const Home = ({ onImageChange, image }) => 
  {
  return (
    <main id="home" className="min-h-[calc(100vh-5rem)] bg-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div id="about">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Random Image Gallery</h1>
            <p className="mt-1 text-sm text-slate-500">Discover a fresh collection of photos.</p>
          </div>

          <button
            onClick={onImageChange}
            className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
          >
            Get Random Images
          </button>
        </div>

        {image?.length > 0 && (
          <div id="gallery" className="grid scroll-mt-24 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {image.map((img) => (
              <ImageCard key={img.id} image={img} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Home