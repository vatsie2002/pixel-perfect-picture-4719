import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { schoolContent, type CampusId } from "@/content/site";

function SiteNavigation({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label={schoolContent.header.navigationLabel} className="site-navigation">
      {schoolContent.header.links.map((item) =>
        item.destination === "admissions" ? (
          <Link
            key={item.destination}
            to="/admissions"
            className="site-nav-link"
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        ) : (
          <Link
            key={item.destination}
            to="/"
            hash={item.destination}
            className="site-nav-link"
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        ),
      )}
    </nav>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <Link to="/" aria-label={schoolContent.name}>
          <img
            className="site-logo"
            src={schoolContent.header.logo.src}
            alt={schoolContent.header.logo.alt}
            width={schoolContent.header.logo.width}
            height={schoolContent.header.logo.height}
          />
        </Link>
        <SiteNavigation />
        <Button
          asChild
          variant="editorial"
          size="editorial"
          className="site-header-cta"
        >
          <Link to="/admissions">{schoolContent.header.enquireLabel}</Link>
        </Button>
        <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-trigger h-11 w-11 rounded-sm"
              aria-label={schoolContent.header.menuOpen}
            >
              <Menu aria-hidden="true" />
            </Button>
          </DialogTrigger>
          <DialogContent className="left-0 top-0 h-dvh w-full max-w-none translate-x-0 translate-y-0 rounded-none border-0 bg-background p-0 shadow-none sm:rounded-none md:hidden">
            <DialogTitle className="sr-only">{schoolContent.header.navigationLabel}</DialogTitle>
            <DialogDescription className="sr-only">{schoolContent.name}</DialogDescription>
            <div className="mobile-menu-body">
              <SiteNavigation onNavigate={() => setMenuOpen(false)} />
              <Button asChild variant="editorial" size="editorial" className="w-fit">
                <Link to="/admissions" onClick={() => setMenuOpen(false)}>
                  {schoolContent.header.enquireLabel}
                </Link>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-campus-grid">
            {schoolContent.campuses.map((campus) => (
              <section key={campus.id} className="footer-campus">
                <h2 className="font-display text-2xl font-normal">{campus.name}</h2>
                <p>{campus.address}</p>
                <a className="footer-link" href={`tel:${campus.phone.replaceAll(" ", "")}`}>
                  {campus.phone}
                </a>
                <a className="footer-link" href={`mailto:${campus.email}`}>
                  {campus.email}
                </a>
              </section>
            ))}
          </div>
          <div className="footer-side">
            <div>
              <h2 className="font-display text-2xl font-normal">{schoolContent.footer.socialHeading}</h2>
              <nav className="footer-socials mt-3" aria-label={schoolContent.footer.socialHeading}>
                {schoolContent.footer.socials.map((social) => (
                  <a
                    key={social.label}
                    className="footer-link"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {social.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
        <p className="footer-meta">{schoolContent.footer.copyright}</p>
      </div>
    </footer>
  );
}

function whatsappUrl(campusId: CampusId) {
  const campus = schoolContent.campuses.find((item) => item.id === campusId);
  if (!campus) return "https://wa.me/";

  const number = campus.phone.replace(/\D/g, "");
  const message = schoolContent.whatsapp.prefilledMessage.replace("{campus}", campus.name);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppChooser() {
  const [open, setOpen] = useState(false);

  return (
    <div className="site-container">
      <div className="whatsapp-widget">
        {open ? (
          <div id="whatsapp-campus-options" className="whatsapp-panel" role="region" aria-label={schoolContent.whatsapp.chooseCampus}>
            <p className="font-medium">{schoolContent.whatsapp.chooseCampus}</p>
            <div className="whatsapp-options">
              {schoolContent.campuses.map((campus) => (
                <Button
                  key={campus.id}
                  asChild
                  variant="editorial-outline"
                  size="editorial"
                  className="w-full justify-start"
                >
                  <a href={whatsappUrl(campus.id)} target="_blank" rel="noreferrer">
                    {campus.shortName}
                  </a>
                </Button>
              ))}
            </div>
            <p className="whatsapp-note">{schoolContent.whatsapp.numberNotice}</p>
          </div>
        ) : null}
        <Button
          variant="editorial"
          size="editorial"
          aria-expanded={open}
          aria-controls="whatsapp-campus-options"
          onClick={() => setOpen((value) => !value)}
        >
          {schoolContent.whatsapp.label}
        </Button>
      </div>
    </div>
  );
}