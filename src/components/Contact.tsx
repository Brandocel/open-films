import { Link } from "react-router-dom";
import BannerImage from "../assets/contac/banner.jpg";
import InstagramIcon from "../assets/footer/intagram.svg";
import TiktokIcon from "../assets/footer/tiktok.svg";
import WhatsAppIcon from "../assets/footer/whatsapp.svg";

export default function Contact() {
	return (
		<section
			id="booking"
			className="bg-[#efefef] text-[#111111] min-h-screen flex flex-col"
		>
			<div className="w-full h-[clamp(90px,8.5vw,122px)] overflow-hidden">
				<img
					src={BannerImage}
					alt=""
					aria-hidden="true"
					className="w-full h-full object-cover"
					draggable={false}
				/>
			</div>

			<div className="mx-auto w-full max-w-[70rem] px-[clamp(16px,4vw,64px)] pt-[clamp(40px,8vh,96px)] flex-1">
				<div className="flex flex-col items-center text-center gap-[clamp(6px,1.2vw,10px)]">
					<h2
						className="text-[clamp(28px,3.33vw,48px)] font-normal tracking-[0]"
						style={{ fontFamily: "STIX Two Math, serif" }}
					>
						BOOKING NOW
					</h2>
					<div className="w-[clamp(320px,37.8vw,544px)] h-[clamp(24px,2.64vw,38px)] flex flex-col items-center justify-center">
						<p
							className="text-[clamp(12px,0.97vw,14px)]"
							style={{
								fontFamily:
									"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								fontWeight: 300,
							}}
						>
							DATE AVAILABILITY FORM
						</p>
						<p
							className="text-[clamp(12px,0.97vw,14px)]"
							style={{
								fontFamily:
									"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								fontWeight: 300,
							}}
						>
							START THE BOOKING PROCESS BY CHECKING YOUR DATE AND OUR AVAILABILITY.
						</p>
					</div>
				</div>

				<form
					action="https://formsubmit.co/your@email.com"
					method="POST"
					className="mt-[clamp(24px,4vw,40px)] mx-auto grid gap-[clamp(16px,3vw,24px)] w-[clamp(320px,52.1vw,750px)] h-[clamp(260px,23.5vw,338px)]"
				>
					<div className="grid gap-[clamp(16px,3vw,24px)] md:grid-cols-2">
						<label
							className="flex flex-col gap-[8px] text-left text-[clamp(12px,0.97vw,14px)] uppercase tracking-[0.06em]"
							style={{
								fontFamily:
									"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								fontWeight: 500,
							}}
						>
							<span>
								Name<span className="text-[#FF383C]">*</span>
							</span>
							<input
								name="name"
								required
								type="text"
								className="w-full border border-[#111111]/40 bg-transparent px-[12px] py-[10px] text-[clamp(12px,0.97vw,14px)] focus:outline-none"
								style={{
									fontFamily:
										"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
									fontWeight: 500,
								}}
							/>
						</label>

						<label
							className="flex flex-col gap-[8px] text-left text-[clamp(12px,0.97vw,14px)] uppercase tracking-[0.06em]"
							style={{
								fontFamily:
									"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								fontWeight: 500,
							}}
						>
							<span>
								Phone number<span className="text-[#FF383C]">*</span>
							</span>
							<input
								name="phone"
								required
								type="tel"
								className="w-full border border-[#111111]/40 bg-transparent px-[12px] py-[10px] text-[clamp(12px,0.97vw,14px)] focus:outline-none"
								style={{
									fontFamily:
										"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
									fontWeight: 500,
								}}
							/>
						</label>
					</div>

					<label
						className="flex flex-col gap-[8px] text-left text-[clamp(12px,0.97vw,14px)] uppercase tracking-[0.06em]"
						style={{
							fontFamily:
								"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
							fontWeight: 500,
						}}
					>
						<span>
							Email<span className="text-[#FF383C]">*</span>
						</span>
						<input
							name="email"
							required
							type="email"
							className="w-full border border-[#111111]/40 bg-transparent px-[12px] py-[10px] text-[clamp(12px,0.97vw,14px)] focus:outline-none"
							style={{
								fontFamily:
									"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								fontWeight: 500,
							}}
						/>
					</label>

					<label
						className="flex flex-col gap-[8px] text-left text-[clamp(12px,0.97vw,14px)] uppercase tracking-[0.06em]"
						style={{
							fontFamily:
								"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
							fontWeight: 500,
						}}
					>
						<span>
							Message<span className="text-[#FF383C]">*</span>
						</span>
						<textarea
							name="message"
							required
							rows={4}
							className="w-full border border-[#111111]/40 bg-transparent px-[12px] py-[10px] text-[clamp(12px,0.97vw,14px)] focus:outline-none resize-none"
							style={{
								fontFamily:
									"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
								fontWeight: 500,
							}}
						/>
					</label>

					<button
						type="submit"
						className="w-[clamp(88px,8.2vw,118px)] h-[clamp(30px,2.85vw,41px)] bg-[#111111] text-[#EFEFEF] uppercase text-[clamp(10px,1vw,12px)] tracking-[0.12em]"
					>
						Send
					</button>
				</form>


			</div>

			<footer className="mt-auto pb-[clamp(12px,1.3889vw,26.67px)] w-full text-[#111111]">
				<div className="w-full px-[clamp(16px,3.47vw,66.67px)] h-[clamp(14px,1.37vw,19.79px)] flex items-center justify-between">
					<p
						className="text-[clamp(10px,0.83vw,12px)] tracking-[0]"
						style={{
							fontFamily:
								"Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
							fontWeight: 500,
						}}
					>
						OPEN FILMS © 2026
					</p>

					<div className="flex items-center justify-center gap-[clamp(12px,2vw,20px)]">
						{[
							{ name: "Instagram", icon: InstagramIcon, href: "#" },
							{ name: "TikTok", icon: TiktokIcon, href: "#" },
							{ name: "WhatsApp", icon: WhatsAppIcon, href: "#" },
						].map((social) => (
							<a
								key={social.name}
								href={social.href}
								aria-label={social.name}
								className="inline-flex items-center justify-center"
							>
								<img
									src={social.icon}
									alt=""
									aria-hidden="true"
									className="h-[clamp(16px,2vw,22px)] w-auto"
									draggable={false}
								/>
							</a>
						))}
					</div>

					<div className="flex items-center gap-[clamp(16px,2vw,24px)] text-[clamp(10px,0.83vw,12px)] tracking-[0]">
  <Link
    to="/privacy-policy"
    className="underline underline-offset-4 hover:opacity-80"
    style={{
      fontFamily:
        "Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
      fontWeight: 500,
    }}
  >
    Privacy Policy
  </Link>

  <Link
    to="/terms"
    className="underline underline-offset-4 hover:opacity-80"
    style={{
      fontFamily:
        "Satoshi, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
      fontWeight: 500,
    }}
  >
    Terms & Conditions
  </Link>
</div>

				</div>
			</footer>
		</section>
	);
}
