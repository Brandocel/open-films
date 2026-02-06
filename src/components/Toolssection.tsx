import SonyLogo from "../assets/toolsprops/Sony_logo.svg 1.svg";
import RodajeIcon from "../assets/toolsprops/rodaje 1.svg";
import FullHdIcon from "../assets/toolsprops/4k-fullhd 1.svg";
import WalkieIcon from "../assets/toolsprops/walkie-talkie 1.svg";
import DroneIcon from "../assets/toolsprops/drone-con-camara 1.svg";
import LensIcon from "../assets/toolsprops/lente-de-la-camara-2 1.svg";
import CameraIcon from "../assets/toolsprops/grabadora-de-leva 1.svg";

import ToolImage1 from "../assets/tools/Mask group.jpg";
import ToolImage2 from "../assets/tools/Mask group (1).jpg";
import ToolImage3 from "../assets/tools/Mask group (2).jpg";
import ToolImage4 from "../assets/tools/Mask group (3).jpg";

type ToolItem = {
	icon: string;
	text: string;
	isLogo?: boolean;
};

const TOOL_ITEMS: ToolItem[] = [
	{
		icon: SonyLogo,
		text: "Cutting-edge Sony Alpha Cinema Line Cameras",
		isLogo: true,
	},
	{
		icon: RodajeIcon,
		text: "Coverage from all angles at all times with a skilled and professional team",
	},
	{
		icon: FullHdIcon,
		text: "4K Production Feature",
	},
	{
		icon: WalkieIcon,
		text: "The entire team will always be interconnected to ensure no detail is missed",
	},
	{
		icon: DroneIcon,
		text: "Aerial drone footage of the venue and surrounding areas",
	},
	{
		icon: RodajeIcon,
		text: "At all times, you will have coordination and art direction",
	},
	{
		icon: LensIcon,
		text: "We use cinema-quality lenses from Sony GMaster line.",
	},
	{
		icon: CameraIcon,
		text: "A few hours after your wedding, you will receive a small preview of what's to come",
	},
];

const TOOL_IMAGES = [ToolImage1, ToolImage2, ToolImage3, ToolImage4];

export default function Toolssection() {
	return (
		<section
			id="equipment"
			className="bg-[#efefef] text-[#111111] min-h-screen flex items-center justify-center py-[clamp(40px,8vh,96px)]"
		>
			<div className="w-full max-w-[1680px] mx-auto grid items-center justify-items-center gap-[clamp(20px,9.2vw,132.52px)] px-[clamp(16px,4vw,72px)] lg:grid-cols-[1.05fr_1fr]">
				<div className="grid w-full max-w-[463.98px] h-[538.52px] 2xl:max-w-[618px] 2xl:h-[718px] gap-[clamp(18px,3vw,32px)] grid-cols-1 sm:grid-cols-2">
					{TOOL_ITEMS.map((item) => (
						<div
							key={`${item.icon}-${item.text}`}
							className="flex flex-col items-center text-center gap-[clamp(10px,1.6vw,18px)]"
						>
							<img
								src={item.icon}
								alt=""
								aria-hidden="true"
								className={
									item.isLogo
										? "h-[clamp(16px,1.9vw,24px)] object-contain"
										: "h-[clamp(24px,3vw,34px)] object-contain"
								}
								draggable={false}
							/>
							<p
								className="text-[clamp(10px,0.83vw,12px)] leading-normal max-w-88"
								style={{
									fontFamily:
										"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								}}
							>
								{item.text}
							</p>
						</div>
					))}
				</div>

				<div className="flex flex-col w-full max-w-[661px] h-[652px] 2xl:max-w-[882px] 2xl:h-[871px] gap-[clamp(12px,2.4vw,24px)]">
					{TOOL_IMAGES.map((image) => (
						<div
							key={image}
							className="w-full overflow-hidden rounded-sm bg-[#d9d9d9] flex-1"
							style={{ aspectRatio: "876 / 230" }}
						>
							<img
								src={image}
								alt=""
								aria-hidden="true"
								className="w-full h-full object-cover"
								draggable={false}
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
