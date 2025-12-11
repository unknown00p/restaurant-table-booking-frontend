import { Star } from "lucide-react";

export default function ReviewSection() {
  const reviews = [
    {
      name: "John D.",
      rating: 5,
      text: "Fantastic atmosphere and world-class food. The view of the fountains is stunning.",
      date: "June 2025",
    },
    {
      name: "Lisa M.",
      rating: 4,
      text: "The desserts were out of this world! Great service too.",
      date: "May 2025",
    },
  ];

  return (
    <div className="space-y-4">
      {reviews.map((review, i) => (
        <div key={i} className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg shadow-sm">
          <p className="font-semibold flex items-center gap-1">
            {Array(review.rating).fill(0).map((_, idx) => (
              <Star key={idx} className="w-4 h-4 text-yellow-400" />
            ))}
            – {review.name}
          </p>
          <p className="text-sm text-gray-500">{review.date}</p>
          <p className="mt-2 text-sm">{review.text}</p>
        </div>
      ))}
    </div>
  );
}
