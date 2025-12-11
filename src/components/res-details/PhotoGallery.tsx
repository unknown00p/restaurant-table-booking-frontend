export default function PhotoGallery({subImages}:{subImages: string[]}) {
  console.log(subImages)

  if (!subImages) {
    return (
      <div>loading...</div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {subImages.map((src, i) => (
        <img key={i} src={src} alt={`Gallery ${i}`} className="rounded-lg object-cover h-[180px] w-full" />
      ))}
    </div>
  );
}
