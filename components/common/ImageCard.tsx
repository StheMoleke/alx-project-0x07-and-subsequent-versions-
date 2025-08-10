interface ImageCardProps {
    imageUrl: string;
    prompt: string;
  }
  
  export default function ImageCard({ imageUrl, prompt }: ImageCardProps) {
    return (
      <div className="mt-6">
        <img src={imageUrl} alt={prompt} className="rounded shadow-lg" />
        <p className="mt-2 text-sm text-gray-500">{prompt}</p>
      </div>
    );
  }
  