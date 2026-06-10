export default function VideoSection() {
    return (
        <div className="w-full h-[690px] relative overflow-hidden">
            <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src="/videos/feature-video.mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--extra-black)] pointer-events-none" />
        </div>
    );
}
