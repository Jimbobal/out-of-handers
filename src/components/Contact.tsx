import { band, links } from "@/lib/data";
import {
  AppleMusicIcon,
  ArrowIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  SpotifyIcon,
  YouTubeIcon,
} from "./Icons";
import { SectionLabel } from "./SectionLabel";

const socials = [
  { Icon: SpotifyIcon, href: links.spotify, label: "Spotify" },
  { Icon: AppleMusicIcon, href: links.appleMusic, label: "Apple Music" },
  { Icon: YouTubeIcon, href: links.youtube, label: "YouTube" },
  { Icon: FacebookIcon, href: links.facebook, label: "Facebook" },
  { Icon: InstagramIcon, href: links.instagram, label: "Instagram" },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 grain">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel
          eyebrow="Book the Band"
          title={
            <>
              Got an event? <span className="italic text-gold-gradient">Let&apos;s make it swing.</span>
            </>
          }
          description="Weddings, corporate parties, private functions, festivals, jazz nights. Tell us the date and the room — we&apos;ll do the rest."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div className="relative rounded-2xl border border-gold/40 bg-background-elevated p-8 sm:p-12 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gold/10 blur-3xl" />

            <div className="relative">
              <div className="label-deco mb-4 text-gold-bright">Direct enquiry</div>
              <a
                href={links.email}
                className="block font-display text-2xl sm:text-3xl lg:text-4xl text-foreground hover:text-gold transition-colors break-all"
              >
                {band.email}
              </a>
              <p className="mt-5 text-foreground-muted leading-relaxed">
                The fastest way to get a quote. Send us the date, the venue, the
                lineup you&apos;re interested in (duo, trio, five-piece) and
                anything you&apos;d love to hear on the night.
              </p>

              <a
                href={links.email}
                className="mt-8 inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-gold text-background font-medium transition-all hover:bg-gold-bright hover:shadow-[0_0_40px_-5px_rgba(212,168,87,0.7)]"
              >
                <MailIcon className="w-5 h-5" />
                Email the band
                <ArrowIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background-elevated p-8 sm:p-12 flex flex-col justify-center">
            <div className="label-deco mb-5">Follow the Band</div>
            <p className="text-foreground-muted mb-7 leading-relaxed">
              For the latest sets, gigs and behind-the-scenes — find us on
              your platform of choice.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-border hover:border-gold/60 hover:bg-background-card transition-all"
                >
                  <Icon className="w-4 h-4 text-foreground-muted group-hover:text-gold transition-colors" />
                  <span className="text-sm text-foreground-muted group-hover:text-gold transition-colors">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
