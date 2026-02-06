import { useMemo, useState, type CSSProperties } from "react";

import ArrowRight from "../assets/galleryprops/Group 9.svg";

type GalleryItem = {
	id: string;
	label: string;
	src: string;
};

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
	return (
		<img
			src={ArrowRight}
			alt=""
			aria-hidden="true"
			className={
				direction === "left"
					? "gallery-nav-icon--left w-[clamp(16px,2.4vw,24px)] h-[clamp(28px,3.6vw,40px)] opacity-90 block object-contain"
					: "w-[clamp(16px,2.4vw,24px)] h-[clamp(28px,3.6vw,40px)] opacity-90 block object-contain"
			}
			draggable={false}
		/>
	);
}

export default function Galery() {
	const items = useMemo<GalleryItem[]>(() => {
		const modules = import.meta.glob<string>("../assets/gallery/*.{jpg,jpeg,png,webp}", {
			eager: true,
			import: "default",
		});

		return Object.entries(modules)
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([path, src], index) => ({
				id: path,
				label: `Gallery photo ${index + 1}`,
				src,
			}));
	}, []);

	const [currentIndex, setCurrentIndex] = useState(0);
	const total = items.length;
	const hasItems = total > 0;

	const prevIndex = total ? (currentIndex - 1 + total) % total : 0;
	const nextIndex = total ? (currentIndex + 1) % total : 0;

	function goPrev() {
		if (!total) return;
		setCurrentIndex((index) => (index - 1 + total) % total);
	}

	function goNext() {
		if (!total) return;
		setCurrentIndex((index) => (index + 1) % total);
	}

	const frameStyle = {
		"--slide-width": "clamp(260px, 60.8vw, 876px)",
		"--gap": "clamp(12px, 2.78vw, 40px)",
		"--peek": "clamp(60px, 12vw, 220px)",
		"--frame-extra": "clamp(0px, 8vw, 160px)",
		"--offset": "calc(var(--slide-width) + var(--gap))",
	} as CSSProperties;

	return (
		<section
			id="gallery"
			className="bg-[#efefef] text-[#111111] min-h-screen flex items-center justify-center py-[clamp(36px,7vh,88px)]"
		>
			<div className="w-[min(1680px,100vw)] mx-auto flex flex-col items-center gap-[clamp(20px,4vw,36px)] px-[clamp(16px,4vw,64px)]">
				<h2
					className="text-[clamp(28px,3.33vw,48px)] tracking-[0] font-normal text-center m-0"
					style={{ fontFamily: "\"STIX Two Math\", serif" }}
				>
					PHOTO GALLERY
				</h2>

				<div
					className="relative flex items-center justify-center overflow-hidden w-[min(100%,calc(var(--slide-width)+var(--peek)*2+var(--frame-extra)))]"
					aria-label="Photo gallery carousel"
					style={frameStyle}
				>
					<button
						className="absolute top-1/2 -translate-y-1/2 border-0 bg-transparent p-0 cursor-pointer grid place-items-center z-[3] left-[clamp(8px,2vw,16px)]"
						type="button"
						aria-label="Previous photo"
						onClick={goPrev}
						disabled={!total}
					>
						<ArrowIcon direction="left" />
					</button>

					<div className="relative w-[var(--slide-width)] aspect-[876/485] overflow-visible min-h-[1px]">
						{hasItems
							? [
								{ position: "prev", index: prevIndex },
								{ position: "main", index: currentIndex },
								{ position: "next", index: nextIndex },
							].map(({ position, index }) => {
								const item = items[index];
								if (!item) return null;

								return (
									<button
										key={`${item.id}-${position}`}
										className={`gallery-slide gallery-slide--${position} relative border-0 rounded-[4px] overflow-hidden bg-[#d9d9d9] p-0 shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition-[transform,opacity,box-shadow] duration-[320ms] w-full h-full`}
										type="button"
										aria-label={item.label}
										aria-current={position === "main"}
										onClick={() => setCurrentIndex(index)}
										disabled={position === "main"}
									>
										<img
											src={item.src}
											alt={item.label}
											loading={position === "main" ? "eager" : "lazy"}
											className="w-full h-full block object-cover"
											draggable={false}
										/>
									</button>
								);
							})
							: (
								<div className="gallery-slide gallery-slide--main relative border-0 rounded-[4px] overflow-hidden bg-[#d9d9d9] w-full h-full" />
							)}
					</div>

					<button
						className="absolute top-1/2 -translate-y-1/2 border-0 bg-transparent p-0 cursor-pointer grid place-items-center z-[3] right-[clamp(8px,2vw,16px)]"
						type="button"
						aria-label="Next photo"
						onClick={goNext}
						disabled={!total}
					>
						<ArrowIcon direction="right" />
					</button>
				</div>
			</div>
		</section>
	);
}
