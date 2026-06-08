import type { Metadata } from "next"
import { Phone, Mail, MapPin, Globe } from "lucide-react"
import { company } from "@/lib/content"
import { PageHero } from "@/components/cta-banner"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact | West Elinor Technologies",
  description:
    "Get in touch with West Elinor Technologies. Call us, email us, or send a message and our team will respond shortly.",
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's build something great together"
        description="Have a project in mind or a question for our team? Reach out and we'll get back to you as soon as possible."
      />

      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr]">
          {/* Contact details */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              West Elinor aims to accelerate your business productivity and profitability. We&apos;d love to hear about
              your goals.
            </p>

            <div className="mt-8 space-y-6">
              {company.offices.map((office) => (
                <div key={office.label} className="flex gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <MapPin className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{office.label}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{office.lines.join(", ")}</p>
                  </div>
                </div>
              ))}

              <a href={`tel:${company.phone}`} className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Phone className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Call us</p>
                  <p className="text-sm text-muted-foreground">{company.phone}</p>
                </div>
              </a>

              <a href={`mailto:${company.email}`} className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Mail className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email us</p>
                  <p className="text-sm text-muted-foreground">{company.email}</p>
                </div>
              </a>

              <div className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Globe className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Website</p>
                  <p className="text-sm text-muted-foreground">{company.website}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </>
  )
}
