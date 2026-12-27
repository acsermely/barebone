<script lang="ts">
	import Duel from '$lib/components/Duel.svelte';
	import InstallCommand from '$lib/components/InstallCommand.svelte';
	import PhoneMock from '$lib/components/PhoneMock.svelte';
	import Platforms from '$lib/components/Platforms.svelte';
	import { capabilities, site, tryApps } from '$lib/content';
	import wordmark from '$lib/assets/barebone-wordmark.svg?raw';

	const manifest = `"barebone": {
  "capabilities": [{
    "id": "alarms",
    "reason": "Ring when you ask"
  }]
}`;
	// Hour 27 of today is 3 a.m. tomorrow.
	const call = `const at = new Date().setHours(27, 0)
barebone.invoke('alarms.schedule', {
  triggerAt: at,
  title: 'Wake up',
  body: 'You said yes to this'
})`;

	const places = [
		{ name: 'Android', what: 'An app on the home screen, with the widest set of phone features.' },
		{ name: 'Mac', what: 'An app of its own, with its own Dock icon and permissions.' },
		{ name: 'Linux', what: 'An app of its own, listed with your other apps.' },
		{ name: 'Any browser', what: 'Still your website, without the native parts. iPhone and Windows too.' }
	];
	const control = [
		{ title: 'You are the review team', text: 'Each app says what it needs and why. You say yes or no.' },
		{ title: 'Kept apart', text: 'Every app has its own storage, separate from the others.' },
		{ title: 'On the record', text: 'Barebone logs the native calls each app makes.' }
	];
</script>

{#snippet code(file: string, text: string)}
	<div class="min-w-0">
		<p class="border-b border-line px-5 py-2.5 font-mono text-sm text-ink-muted">{file}</p>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex (a wide line scrolls, so the keyboard has to reach it) -->
		<pre class="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed" tabindex="0"><code>{text}</code></pre>
	</div>
{/snippet}

<header class="sticky top-0 z-20 border-b border-line bg-base-100">
	<div class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
		<a href="/" class="block h-6 text-bone [&>svg]:h-full [&>svg]:w-auto" aria-label="{site.title} home">{@html wordmark}</a>
		<nav class="-mr-3 flex items-center gap-1">
			<a class="btn btn-ghost btn-sm hidden font-medium sm:inline-flex" href="#try">Apps</a>
			<a class="btn btn-ghost btn-sm font-medium" href="#build">Build</a>
			<a class="btn btn-ghost btn-sm font-medium" href="/download">Download</a>
		</nav>
	</div>
</header>

<main>
	<section class="relative overflow-hidden border-b border-line">
		<div
			class="dot-grid pointer-events-none absolute inset-y-0 right-0 w-full opacity-15 md:opacity-40 [mask-image:linear-gradient(to_left,black_25%,transparent_85%)] lg:w-3/4"
			aria-hidden="true"
		></div>
		<div class="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.15fr_0.85fr] lg:min-h-[min(calc(100dvh-4rem),48rem)] lg:gap-14">
			<div class="min-w-0">
				<h1 class="display text-[min(2.5rem,9.4vw)] leading-none lg:text-[3.5rem] xl:text-[4.25rem]">
					Break up <span class="block">with your <span class="dot-text">OS.</span></span> <span class="block">Keep the <span class="text-ember-text">apps.</span></span>
				</h1>
				<p class="mt-8 max-w-lg text-lg leading-relaxed text-ink-muted">
					Web apps with native powers. Build them even on your phone, share them with a link, and use them everywhere. The apps are secure and only touch what you allow.
				</p>
				<div class="mt-9 flex flex-wrap items-center gap-3">
					<a class="btn btn-primary btn-lg px-4 font-semibold sm:px-5" href="#build">Build your first app</a>
					<a class="btn btn-outline btn-lg border-line-strong px-4 font-medium sm:px-5" href="/download">Download</a>
				</div>
			</div>

			<div class="min-w-0">
				<Platforms />
				<p class="mt-6 text-balance text-center text-sm leading-relaxed text-ink-muted">
					<span class="bg-base-100 px-2">Same website, three times.</span>
				</p>
			</div>
		</div>
	</section>

	<section class="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:gap-8 lg:gap-16 lg:py-24">
		<div class="min-w-0">
			<h2 class="display text-balance text-4xl sm:text-5xl">This page could ring your phone at 3 a.m. <span class="block">Ask nicely.</span></h2>
			<p class="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
				Name the power you want in your web manifest and say why. Once the person agrees, call it. This alarm rings even when your app is closed.
			</p>
		</div>
		<div class="min-w-0">
				<div class="overflow-hidden rounded-box border border-line bg-base-200">
					{@render code('manifest.json', manifest)}
					<div class="border-t border-line pb-5">{@render code('app.js', call)}</div>
				</div>
				<!-- What that code does: the reminder it sets, drawn like a system notification. -->
				<div class="relative mx-4 -mt-3 flex items-center gap-4 rounded-box border border-line-strong/60 bg-base-300 p-4 sm:mr-0 sm:ml-12">
					<span class="grid size-11 shrink-0 place-items-center rounded-xl bg-ember text-ink">
						<svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<circle cx="12" cy="13" r="7" /><path d="M12 9.5V13l2.5 1.5M4 6l3-2.5M20 6l-3-2.5" />
						</svg>
					</span>
					<div class="min-w-0 flex-1">
						<p class="font-semibold">Wake up</p>
						<p class="text-sm text-ink-muted">You said yes to this</p>
					</div>
					<span class="self-start text-sm text-ink-muted">3:00</span>
				</div>
		</div>
	</section>

	<section class="border-t border-line">
		<div class="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-24">
			<div>
				<h2 class="display text-balance text-4xl sm:text-5xl">Native apps are just websites with paperwork.</h2>
				<p class="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
					{site.tagline} Deploy, and everyone has the new version. New here? The same link shows people how to get Barebone.
				</p>
			</div>
			<dl>
				{#each places as place (place.name)}
					<div class="grid gap-1 border-b border-line py-5 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
						<dt class="text-lg font-semibold">{place.name}</dt>
						<dd class="leading-relaxed text-ink-muted">{place.what}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<section id="try" class="scroll-mt-16 border-t border-line">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 lg:gap-20 lg:py-24">
			<div class="mx-auto w-full max-w-md"><Duel /></div>
			<div class="min-w-0">
				<h2 class="display text-balance text-4xl sm:text-5xl">We taught a website to use Bluetooth. <span class="block">It’s not going back.</span></h2>
				<p class="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">Go on, install one. These are ordinary sites on ordinary hosting.</p>
				<ul class="mt-8">
					{#each tryApps as app (app.id)}
						<li class="flex items-center justify-between gap-6 border-t border-line py-4">
							<div class="min-w-0">
								<h3 class="font-semibold">{app.name}</h3>
								<p class="mt-0.5 text-sm leading-relaxed text-ink-muted">{app.line}</p>
							</div>
							<a class="btn btn-outline min-h-11 shrink-0 border-line-strong font-medium" href={app.installHref} rel="external" aria-label="Install {app.name}">Install</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section id="can" class="scroll-mt-16 border-t border-line bg-base-200">
		<div class="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
			<h2 class="display text-balance text-4xl sm:text-5xl">What your site can use.</h2>
			<p class="mt-4 max-w-xl leading-relaxed text-ink-muted">
				Android has the most. Mac and Linux have what a computer can do, so NFC, for example, is only on Android.
			</p>
			<dl class="mt-8 grid sm:grid-cols-2 sm:gap-x-12">
				{#each capabilities as cap (cap.title)}
					<div class="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
						<dt class="font-medium">{cap.title}</dt>
						<dd class="text-right text-sm text-ink-muted">{cap.note}</dd>
					</div>
				{/each}
			</dl>
			<a class="link mt-8 inline-block" href="/skill/barebone-app/references/js-bridge.md" rel="external">See the full reference</a>
		</div>
	</section>

	<section id="build" class="scroll-mt-16 overflow-hidden border-t border-line">
		<div class="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-[1fr_auto] lg:gap-20 lg:py-24">
			<div class="min-w-0">
				<h2 class="display text-balance text-4xl sm:text-5xl">localhost called. <span class="block">It wants your phone.</span></h2>

				<h3 class="mt-10 text-lg font-semibold">With your coding agent</h3>
				<p class="mt-2 mb-4 max-w-lg leading-relaxed text-ink-muted">
					Teach Claude Code, Codex, Cursor or whatever you use. Then ask for the app you want.
				</p>
				<InstallCommand command="npx skills add barebone.dev" />
				<p class="mt-3 text-sm leading-relaxed text-ink-muted">
					Rather not install anything? Point it at <a class="link" href="/llms.txt" rel="external">barebone.dev/llms.txt</a>.
				</p>

				<h3 class="mt-10 text-lg font-semibold">On your phone</h3>
				<p class="mt-2 max-w-lg leading-relaxed text-ink-muted">
					Tell Barebone’s Agent what you need, and it builds the app right there. It uses your own OpenRouter key.
				</p>

				<h3 class="mt-10 text-lg font-semibold">By hand</h3>
				<p class="mt-2 max-w-lg leading-relaxed text-ink-muted">
					Any site on https works. <a class="link" href="/skill/barebone-app/references/writing-apps.md" rel="external">Read the guide</a>.
				</p>
			</div>
			<div class="hidden [zoom:0.85] md:block"><PhoneMock /></div>
		</div>
	</section>

	<section class="border-t border-line">
		<div class="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
			<h2 class="display text-balance text-4xl sm:text-5xl">Nobody approved this app. <span class="block">Except you.</span></h2>
			<div class="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
				{#each control as item (item.title)}
					<div class="border-t border-line-strong/60 pt-5">
						<h3 class="text-lg font-semibold">{item.title}</h3>
						<p class="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="bg-bone text-ink">
		<div class="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:py-28">
			<h2 class="display text-[min(2.75rem,11vw)] leading-none sm:text-6xl"><span class="block text-balance">Your next phone OS doesn’t exist yet.</span> <span class="mt-3 block text-balance">Your apps are ready.</span></h2>
			<div class="space-y-4 text-lg leading-relaxed">
				<p>New phone systems struggle because they start with no apps.</p>
				<p>
					Barebone apps aren’t written for Apple or Google. They’re written for the web, plus one open source bridge. Bring that bridge to a new
					OS, and the apps come with it.
				</p>
				<a class="inline-block font-semibold underline underline-offset-4" href="https://github.com/acsermely/barebone">Read the source</a>
			</div>
		</div>
	</section>

	<section id="install" class="scroll-mt-16">
		<div class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-16 lg:py-20">
			<div>
				<h2 class="display text-balance text-4xl">Get Barebone.</h2>
				<p class="mt-3 text-ink-muted">For Android 11 or newer, Mac and Linux.</p>
			</div>
			<a class="btn btn-primary btn-lg font-semibold" href="/download">Download</a>
		</div>
	</section>
</main>

<footer class="mt-auto border-t border-line">
	<div class="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-8">
		<span class="block h-5 text-bone [&>svg]:h-full [&>svg]:w-auto" role="img" aria-label={site.title}>{@html wordmark}</span>
		<p class="text-sm text-ink-muted">Version {site.version}</p>
	</div>
</footer>
