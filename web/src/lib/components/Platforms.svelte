<!-- One website, samples/calendar, as an app on the three platforms. The screens are its real pages at each window's
     size, captured with made-up events; the window frames are drawn here. Sizes are in cqw, so it scales as one. -->
<div class="@container">
	<div
		class="relative aspect-[100/88]"
		role="img"
		aria-label="The same calendar app open on a Mac, on Linux and on an Android phone"
	>
		<div class="window top-0 left-[7%] w-[80%] bg-[#ececec] text-[#4a4a4a]">
			<div class="bar">
				<span class="flex gap-[1.2cqw]">
					<i class="bg-[#ff5f57]"></i><i class="bg-[#febc2e]"></i><i class="bg-[#28c840]"></i>
				</span>
				<span class="title">Calendar</span>
			</div>
			<img src="/screenshots/calendar-mac.png" alt="" width="1280" height="1120" />
		</div>

		<div class="window right-0 bottom-[3%] w-[50%] bg-[#2b2b2b] text-[#e6e6e6]">
			<div class="bar">
				<span class="title">Calendar</span>
				<svg viewBox="0 0 12 12" class="ml-auto size-[3cqw] rounded-full bg-white/15 p-[0.8cqw]" fill="none" stroke="currentColor" stroke-width="2"><path d="m1 1 10 10M11 1 1 11" /></svg>
			</div>
			<img src="/screenshots/calendar-linux.png" alt="" width="1080" height="1200" />
		</div>

		<div class="absolute bottom-0 left-0 w-[31%] rounded-[4.4cqw] border border-line-strong bg-black p-[1cqw] shadow-[0_2cqw_6cqw_rgb(0_0_0/0.6)]">
			<img class="w-full rounded-[3.4cqw]" src="/screenshots/calendar-phone.png" alt="" width="720" height="1480" />
		</div>
	</div>
</div>

<style>
	.window {
		position: absolute;
		overflow: hidden;
		border-radius: 2.2cqw;
		box-shadow:
			0 0 0 1px var(--color-line-strong),
			0 2cqw 6cqw rgb(0 0 0 / 0.5);
	}
	.window img {
		display: block;
		width: 100%;
		height: auto;
	}
	.bar {
		position: relative;
		display: flex;
		align-items: center;
		height: 5.4cqw;
		padding-inline: 1.8cqw;
	}
	.bar i {
		width: 2.1cqw;
		height: 2.1cqw;
		border-radius: 50%;
	}
	.title {
		position: absolute;
		inset-inline: 0;
		text-align: center;
		font-size: 2.3cqw;
		font-weight: 600;
	}
</style>
