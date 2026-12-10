import { useEffect, useState, type FormEvent } from "react";
import {
  Anchor,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Code2,
  Compass,
  Cpu,
  Github,
  Instagram,
  Layers3,
  Lightbulb,
  Linkedin,
  Mail,
  Map,
  MapPin,
  Menu,
  ShipWheel,
  Skull,
  Sparkles,
  Telescope,
  Users,
  Waves,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import buildSessionPhoto from "@/assets/club-build-session.jpg.asset.json";
import gatheringPhoto from "@/assets/club-gathering.jpg.asset.json";
import workshopPhoto from "@/assets/club-workshop.jpg.asset.json";
import innotechMark from "@/assets/innotech-mark.png.asset.json";
import shipPhotograph from "@/assets/pirate-ship.jpeg.asset.json";
import { CompassRose } from "@/components/compass-rose";

type NavigationItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};

type EventItem = {
  id: string;
  title: string;
  category: "Workshop" | "Hackathon" | "Gathering";
  date: string;
  isoDate: string;
  time: string;
  location: string;
  summary: string;
  details: string;
  icon: LucideIcon;
  art: string;
  photo: string;
  photoAlt: string;
};

type JourneyStop = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  x: number;
  y: number;
  icon: LucideIcon | null;
};

type CrewMember = {
  name: string;
  initials: string;
  role: string;
  domain: string;
  github: string;
  linkedin: string;
};

type ClubProject = {
  id: string;
  name: string;
  description: string;
  details: string;
  icon: LucideIcon;
  art: string;
  stamp: string;
  tags: string[];
};

type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactFieldName = keyof ContactFields;

const navigation: NavigationItem[] = [
  { id: "home", label: "Home", icon: ShipWheel },
  { id: "about", label: "About", icon: Compass },
  { id: "events", label: "Expeditions", icon: Map },
  { id: "crew", label: "The Crew", icon: Users },
  { id: "projects", label: "Treasure Vault", icon: Layers3 },
  { id: "contact", label: "Send a Message", icon: Telescope },
];

const events: EventItem[] = [
  {
    id: "chartmakers-table",
    title: "The Chartmakers’ Table",
    category: "Workshop",
    date: "16 JAN 2027",
    isoDate: "2027-01-16",
    time: "10:30 AM",
    location: "The Workshop Deck",
    summary: "Turn a promising idea into a clear, buildable first map.",
    details:
      "Bring a question you cannot stop thinking about. Together, we will sketch the problem, test a small prototype, and leave with a first route worth following.",
    icon: Compass,
    art: "chart",
    photo: workshopPhoto.url,
    photoAlt: "InnoTech members sharing ideas around a workshop table.",
  },
  {
    id: "currents-code",
    title: "Code in the Currents",
    category: "Hackathon",
    date: "24 JAN 2027",
    isoDate: "2027-01-24",
    time: "9:00 AM",
    location: "The Main Deck",
    summary: "A day-long build voyage for curious minds and bold ideas.",
    details:
      "Form a crew, choose a challenge, and make something useful before sundown. Designers, developers, and first-time builders are equally welcome aboard.",
    icon: Code2,
    art: "workshop",
    photo: buildSessionPhoto.url,
    photoAlt: "Club members collaborating around a laptop during a build session.",
  },
  {
    id: "first-build",
    title: "The First Build",
    category: "Gathering",
    date: "07 FEB 2027",
    isoDate: "2027-02-07",
    time: "4:00 PM",
    location: "The Captain’s Cabin",
    summary: "Meet the crew, share what you are learning, and find your people.",
    details:
      "An easygoing evening of introductions, short project stories, and open tables. Come with a finished build, a half-formed thought, or simply the wish to meet other makers.",
    icon: Users,
    art: "gathering",
    photo: gatheringPhoto.url,
    photoAlt: "Students gathered for an InnoTech Club session.",
  },
];

const journeyStops: JourneyStop[] = [
  {
    id: "discover",
    title: "Discover",
    subtitle: "Find Your Direction",
    description: "Begin with curiosity. Every worthwhile voyage starts with a question.",
    x: 14,
    y: 71,
    icon: Compass,
  },
  {
    id: "learn",
    title: "Learn",
    subtitle: "Gather Knowledge",
    description: "Share notes, explore new tools, and learn from the people beside you.",
    x: 32,
    y: 35,
    icon: BookOpen,
  },
  {
    id: "build",
    title: "Build",
    subtitle: "Create Something New",
    description: "Turn lessons into prototypes, experiments, and ideas made tangible.",
    x: 52,
    y: 68,
    icon: Anchor,
  },
  {
    id: "collaborate",
    title: "Collaborate",
    subtitle: "Join The Crew",
    description: "Good work travels further when different minds pull together.",
    x: 71,
    y: 34,
    icon: Users,
  },
  {
    id: "innovate",
    title: "Innovate",
    subtitle: "Reach The Treasure",
    description: "Carry what you have learned into a real solution worth sharing.",
    x: 87,
    y: 56,
    icon: null,
  },
];

const crew: CrewMember[] = [
  {
    name: "Mira Sen",
    initials: "MS",
    role: "Crew Captain",
    domain: "Product & community",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Aarav Nair",
    initials: "AN",
    role: "Lead Navigator",
    domain: "Web engineering",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Nadia Brooks",
    initials: "NB",
    role: "Quartermaster",
    domain: "Machine learning",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Rohan Mehta",
    initials: "RM",
    role: "Shipwright",
    domain: "Creative technology",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
];

const projects: ClubProject[] = [
  {
    id: "tidepool",
    name: "Tidepool",
    description: "A shared space for collecting ideas and turning them into small experiments.",
    details:
      "Tidepool is a collaborative idea board where sketches, notes, and early prototypes can live together. It is designed to make the distance between a thought and a first experiment feel shorter.",
    icon: Waves,
    art: "",
    stamp: "Open waters",
    tags: ["React", "TypeScript", "Design"],
  },
  {
    id: "wayfinder",
    name: "Wayfinder",
    description: "A thoughtful guide that helps new makers find a clear first step.",
    details:
      "Wayfinder gathers practical learning paths, community notes, and approachable starter builds into a single resource for people taking their first steps with technology.",
    icon: Lightbulb,
    art: "teal",
    stamp: "New bearings",
    tags: ["Python", "Education", "AI"],
  },
  {
    id: "signal-lantern",
    name: "Signal Lantern",
    description: "An open-source beacon for sharing useful knowledge across the crew.",
    details:
      "Signal Lantern turns a growing collection of research notes into a searchable community library, helping useful discoveries find their way to the people who need them.",
    icon: Cpu,
    art: "red",
    stamp: "Built together",
    tags: ["Open source", "Node.js", "Community"],
  },
];

const pillars = [
  "Innovation",
  "Collaboration",
  "Technical excellence",
  "Creativity",
  "Learning & growth",
];

const filters = ["All", "Workshop", "Hackathon", "Gathering"] as const;
type EventFilter = (typeof filters)[number];

const initialContactFields: ContactFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function SiteHeader() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observedSections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];

        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="InnoTech Club home">
          <span className="brand-seal">
            <CompassRose className="brand-compass" />
            <img className="brand-mark" src={innotechMark.url} alt="" />
          </span>
          <span className="brand-copy">
            <span className="brand-wordmark">InnoTech Club</span>
            <span className="brand-tagline">Pioneering tomorrow’s tech today</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link${isActive ? " nav-link--active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                <Icon className="nav-link__icon" aria-hidden="true" />
                <Compass className="nav-link__pointer" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <Button
          className="header-menu-toggle"
          size="icon"
          variant="ghost"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="club-mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      <nav
        id="club-mobile-navigation"
        className="mobile-nav"
        data-open={menuOpen}
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <a key={item.id} className="mobile-nav-link" href={`#${item.id}`} onClick={closeMenu}>
              <Icon aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  centered = false,
  ink = false,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  ink?: boolean;
}) {
  return (
    <div className={`section-head${centered ? " section-head--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={`section-title${ink ? " section-title--ink" : ""}`} id={id}>
        {title}
      </h2>
      {description ? (
        <p className={`section-intro${ink ? " section-intro--ink" : ""}`}>{description}</p>
      ) : null}
    </div>
  );
}

function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src={shipPhotograph.url}
        alt="A tall ship on the open sea beneath a cloudy horizon"
        fetchPriority="high"
      />
      <span className="hero-particle hero-particle--one" aria-hidden="true" />
      <span className="hero-particle hero-particle--two" aria-hidden="true" />
      <span className="hero-particle hero-particle--three" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">The crew of innovation</span>
          <h1 className="hero-title" id="hero-title">
            WHERE TECHNOLOGY <span>MEETS ADVENTURE</span>
          </h1>
          <p className="hero-lead">
            Explore. Innovate. Create. Welcome to InnoTech Club — where curious minds become
            creators and ideas turn into reality.
          </p>
          <div className="hero-actions">
            <Button asChild className="button-gold" size="lg">
              <a href="#contact">
                Join the crew <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="button-quiet" size="lg" variant="outline">
              <a href="#about">Explore our world</a>
            </Button>
          </div>
        </div>

        <div className="hero-compass-wrap" aria-hidden="true">
          <CompassRose className="hero-compass" />
          <img className="hero-club-mark" src={innotechMark.url} alt="" />
        </div>

        <div className="hero-bottomline">
          <a className="scroll-marker" href="#about">
            <span className="scroll-marker__line" />
            <span>Chart the course</span>
            <ArrowRight aria-hidden="true" size={13} />
          </a>
          <span className="hero-coordinate">
            <Waves aria-hidden="true" />
            <span>Course set for what’s next</span>
          </span>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="section-inner about-layout reveal">
        <div className="about-copy">
          <SectionHeading id="about-title" eyebrow="A little about our voyage" title="OUR STORY" />
          <p className="section-intro">
            InnoTech Club brings together technology enthusiasts, developers, innovators, and
            creative problem-solvers who believe the best ideas are made together.
          </p>
          <p className="section-intro">
            We make room to learn, experiment, and build with purpose — helping curious minds become
            confident creators, one shared project at a time.
          </p>
        </div>

        <article className="story-sheet" aria-label="The InnoTech Club logbook">
          <div className="story-sheet-topline">
            <span>From the club logbook</span>
            <Anchor aria-hidden="true" />
          </div>
          <h3 className="story-sheet-title">Every great voyage begins with a question.</h3>
          <p className="story-sheet-copy">
            A community for people who want to understand how things work — and imagine how they
            could work better. There is always room for another perspective at the table.
          </p>
          <div className="story-pillars">
            {pillars.map((pillar) => (
              <div className="story-pillar" key={pillar}>
                <Sparkles aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function EventsSection() {
  const [filter, setFilter] = useState<EventFilter>("All");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const visibleEvents = filter === "All" ? events : events.filter((event) => event.category === filter);

  const registerForEvent = (eventId: string) => {
    setRegisteredEvents((current) =>
      current.includes(eventId) ? current : [...current, eventId],
    );
  };

  return (
    <section className="section events-section" id="events" aria-labelledby="events-title">
      <div className="section-inner reveal">
        <SectionHeading
          id="events-title"
          eyebrow="Gather, learn, and make"
          title="UPCOMING EXPEDITIONS"
          description="Find a table, bring a question, and set out with the crew."
        />

        <div className="event-toolbar">
          <span className="filter-label">Choose your course</span>
          <div className="filter-group" role="group" aria-label="Filter events by category">
            {filters.map((category) => (
              <Button
                key={category}
                className={`filter-button${filter === category ? " filter-button--active" : ""}`}
                size="sm"
                type="button"
                variant="ghost"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="events-grid" aria-live="polite">
          {visibleEvents.map((event) => {
            const Icon = event.icon;
            const isRegistered = registeredEvents.includes(event.id);

            return (
              <article className="event-card" key={event.id}>
                <div className={`event-art event-art--${event.art}`}>
                  <img
                    className="event-art__photo"
                    src={event.photo}
                    alt={event.photoAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <Icon className="event-art__icon" aria-hidden="true" />
                  <span className="event-art__seal">InnoTech · 2027</span>
                </div>
                <div className="event-body">
                  <div className="event-kicker">
                    <span>{event.category}</span>
                    <span>Open passage</span>
                  </div>
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-description">{event.summary}</p>
                  <div className="event-meta">
                    <span>
                      <CalendarDays aria-hidden="true" />
                      <time dateTime={event.isoDate}>{event.date}</time>
                    </span>
                    <span>
                      <Clock3 aria-hidden="true" />
                      {event.time}
                    </span>
                  </div>
                  <div className="event-actions">
                    <Button
                      className="text-command"
                      type="button"
                      variant="ghost"
                      onClick={() => setSelectedEvent(event)}
                    >
                      View details <ChevronRight aria-hidden="true" />
                    </Button>
                    <Button
                      className="event-register"
                      type="button"
                      variant="ghost"
                      aria-pressed={isRegistered}
                      onClick={() => registerForEvent(event.id)}
                    >
                      {isRegistered ? <Check aria-hidden="true" /> : null}
                      {isRegistered ? "On manifest" : "Register"}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog open={selectedEvent !== null} onOpenChange={(open) => !open && setSelectedEvent(null)}>
        <DialogContent className="event-modal">
          {selectedEvent ? (
            <>
              <DialogHeader>
                <span className="event-kicker">{selectedEvent.category} · InnoTech Club</span>
                <DialogTitle className="event-modal-title">{selectedEvent.title}</DialogTitle>
                <DialogDescription className="event-modal-copy">
                  {selectedEvent.details}
                </DialogDescription>
              </DialogHeader>
              <div className="event-modal-details">
                <span>
                  <CalendarDays aria-hidden="true" />
                  <time dateTime={selectedEvent.isoDate}>{selectedEvent.date}</time>
                </span>
                <span>
                  <Clock3 aria-hidden="true" /> {selectedEvent.time}
                </span>
                <span>
                  <MapPin aria-hidden="true" /> {selectedEvent.location}
                </span>
              </div>
              {registeredEvents.includes(selectedEvent.id) ? (
                <p className="modal-success">
                  <Check aria-hidden="true" /> Your name is on the crew manifest.
                </p>
              ) : (
                <Button
                  className="button-gold modal-action"
                  onClick={() => registerForEvent(selectedEvent.id)}
                >
                  Register for this expedition <ArrowRight aria-hidden="true" />
                </Button>
              )}
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function TreasureMap() {
  const [selectedStopId, setSelectedStopId] = useState("discover");
  const selectedStop = journeyStops.find((stop) => stop.id === selectedStopId);

  return (
    <section className="section treasure-section" id="journey" aria-labelledby="journey-title">
      <div className="section-inner reveal">
        <div className="map-sheet">
          <div className="map-sheet-head">
            <div>
              <span className="eyebrow">One good idea at a time</span>
              <h2 className="section-title section-title--ink" id="journey-title">
                OUR JOURNEY
              </h2>
              <p className="map-subtitle">Five bearings. One shared destination.</p>
            </div>
            <div className="map-stamp" aria-hidden="true">
              <CompassRose />
            </div>
          </div>

            <div className="map-stage" role="group" aria-label="Interactive map of the InnoTech Club journey">
            <svg className="map-illustration" viewBox="0 0 1000 500" aria-hidden="true">
              <path
                d="M0 64c44 26 53 71 26 104-18 22-18 46 7 62 26 17 42 39 28 68-15 29 1 62 34 71 31 9 44 31 36 62-7 27 5 49 34 69H0V64Z"
                fill="currentColor"
                fillOpacity=".1"
              />
              <path
                d="M1000 0v92c-42 9-64 32-56 58 7 23-5 41-34 51-31 10-42 32-27 56 18 29 1 57-31 67-28 9-39 32-30 65 7 28-5 48-38 62-21 9-33 25-35 49h251V0Z"
                fill="currentColor"
                fillOpacity=".11"
              />
              <path
                d="M64 438c81-77 64-139 25-173m843 11c-69-11-104-42-99-81M122 76c54 8 83 39 81 86m542 284c-28-42-24-77 15-105"
                fill="none"
                stroke="currentColor"
                strokeOpacity=".35"
                strokeWidth="1.5"
              />
              <path className="map-route" d="M135 355c57-152 128-199 184-172s92 193 201 157 136-164 191-171 103 146 159 111" />
              <path
                d="M90 148c8-13 18-13 26 0m-13-19v38m-19-19h38m654 175c8-13 18-13 26 0m-13-19v38m-19-19h38"
                fill="none"
                stroke="currentColor"
                strokeOpacity=".46"
                strokeWidth="1.5"
              />
              <text x="92" y="462" fill="currentColor" fillOpacity=".6" fontFamily="Cinzel, serif" fontSize="12">
                WESTERN REACH
              </text>
              <text x="805" y="75" fill="currentColor" fillOpacity=".6" fontFamily="Cinzel, serif" fontSize="12">
                THE OPEN SEA
              </text>
            </svg>

            {journeyStops.map((stop, index) => {
              const Icon = stop.icon;
              const isSelected = selectedStopId === stop.id;

              return (
                <Button
                  key={stop.id}
                  className={`map-marker${isSelected ? " map-marker--active" : ""}${stop.icon ? "" : " map-marker--final"}`}
                  size="icon"
                  type="button"
                  variant="ghost"
                  aria-label={`Checkpoint ${index + 1}: ${stop.title} — ${stop.subtitle}`}
                  aria-pressed={isSelected}
                  title={`${stop.title} — ${stop.subtitle}`}
                  style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                  onClick={() => setSelectedStopId(stop.id)}
                >
                  {Icon ? <Icon aria-hidden="true" /> : <X aria-hidden="true" />}
                </Button>
              );
            })}

            <span className="map-caption">The InnoTech passage · The next chapter</span>
          </div>

          <div className="map-detail" aria-live="polite">
            {selectedStop ? (
              <div>
                <span className="map-detail-kicker">Checkpoint {journeyStops.findIndex((stop) => stop.id === selectedStop.id) + 1}</span>
                <h3 className="map-detail-title">
                  {selectedStop.title} <span>— {selectedStop.subtitle}</span>
                </h3>
                <p className="map-detail-copy">{selectedStop.description}</p>
              </div>
            ) : null}
            <CompassRose className="map-detail-compass" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function CrewSection() {
  return (
    <section className="section crew-section" id="crew" aria-labelledby="crew-title">
      <div className="section-inner reveal">
        <SectionHeading
          id="crew-title"
          eyebrow="A good crew makes the voyage"
          title="MEET THE CREW"
          description="Different skills, shared curiosity, and plenty of room for one more voice."
        />

        <div className="crew-grid">
          {crew.map((member) => (
            <article className="crew-card" key={member.name}>
              <div className="crew-card-top">
                <div className="crew-avatar" aria-label={`Portrait placeholder for ${member.name}`}>
                  {member.initials}
                </div>
                <span className="crew-coin" aria-hidden="true">
                  <Skull />
                </span>
              </div>
              <h3 className="crew-name">{member.name}</h3>
              <p className="crew-role">{member.role}</p>
              <p className="crew-domain">{member.domain}</p>
              <div className="crew-socials" aria-label={`${member.name} social profile placeholders`}>
                <a
                  className="social-link"
                  href={member.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} GitHub profile placeholder`}
                  title="GitHub profile placeholder"
                >
                  <Github aria-hidden="true" />
                </a>
                <a
                  className="social-link"
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} LinkedIn profile placeholder`}
                  title="LinkedIn profile placeholder"
                >
                  <Linkedin aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ClubProject | null>(null);

  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="section-inner reveal">
        <SectionHeading
          id="projects-title"
          eyebrow="Ideas brought back from sea"
          title="OUR TREASURE VAULT"
          description="A few things the crew has imagined, tested, and put into the world."
          centered
        />
        <div className="project-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.id}>
                <div className={`project-thumb${project.art ? ` project-thumb--${project.art}` : ""}`} aria-hidden="true">
                  <Icon className="project-thumb__icon" />
                  <span className="project-stamp">{project.stamp}</span>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags" aria-label={`${project.name} technologies`}>
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button
                    className="project-link"
                    type="button"
                    variant="ghost"
                    onClick={() => setSelectedProject(project)}
                  >
                    Explore project <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="event-modal project-modal">
          {selectedProject ? (
            <>
              <DialogHeader>
                <span className="event-kicker">From the treasure vault · Club project</span>
                <DialogTitle className="event-modal-title">{selectedProject.name}</DialogTitle>
                <DialogDescription className="event-modal-copy">
                  {selectedProject.details}
                </DialogDescription>
              </DialogHeader>
              <div className="project-tags">
                {selectedProject.tags.map((tag) => (
                  <span className="project-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a className="project-link" href="#contact" onClick={() => setSelectedProject(null)}>
                Join a future build <ArrowRight aria-hidden="true" />
              </a>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function MessageBottle() {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden="true">
      <path
        d="M65 18h30v14l-7 9v9c18 11 30 25 30 41v35c0 9-7 16-16 16H58c-9 0-16-7-16-16V91c0-16 12-30 30-41v-9l-7-9V18Z"
        fill="var(--slate)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M68 21h24v10H68z" fill="var(--gold)" fillOpacity=".72" />
      <path
        d="M59 86c8-7 15 3 23-3s13 4 20 0v34c0 8-7 14-15 14h-9c-10 0-19-7-19-17V86Z"
        fill="var(--parchment)"
        stroke="var(--sepia)"
        strokeOpacity=".55"
      />
      <path d="M68 96h25m-25 8h19m-19 8h22" stroke="var(--sepia)" strokeLinecap="round" strokeOpacity=".52" />
      <path d="M50 119c8 5 15 5 23 0m18 0c8 5 15 5 23 0" stroke="currentColor" strokeLinecap="round" strokeOpacity=".45" />
    </svg>
  );
}

function ContactSection() {
  const [values, setValues] = useState<ContactFields>(initialContactFields);
  const [errors, setErrors] = useState<Partial<Record<ContactFieldName, string>>>({});
  const [sent, setSent] = useState(false);

  const updateField = (field: ContactFieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setSent(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<ContactFieldName, string>> = {};

    if (!values.name.trim()) nextErrors.name = "Add your name to the message.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.subject.trim()) nextErrors.subject = "Give your message a subject.";
    if (!values.message.trim()) nextErrors.message = "Write a short message before sending.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(true);
  };

  const fieldError = (field: ContactFieldName) => errors[field] ?? "";

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-inner contact-layout reveal">
        <div className="contact-copy">
          <SectionHeading
            id="contact-title"
            eyebrow="The horizon is open"
            title="SEND A MESSAGE"
            description="Have a question, a project idea, or room for one more maker? We’d love to hear from you."
          />
          <div className="contact-details">
            <a className="contact-detail" href="mailto:crew@innotech.club">
              <Mail aria-hidden="true" />
              <span>crew@innotech.club</span>
            </a>
          </div>
          <div className="contact-art" aria-hidden="true">
            <MessageBottle />
          </div>
          <div className="crew-socials" aria-label="InnoTech Club social placeholders">
            <a className="social-link" href="https://www.linkedin.com/" aria-label="LinkedIn placeholder">
              <Linkedin aria-hidden="true" />
            </a>
            <a className="social-link" href="https://www.instagram.com/" aria-label="Instagram placeholder">
              <Instagram aria-hidden="true" />
            </a>
            <a className="social-link" href="https://github.com/" aria-label="GitHub placeholder">
              <Github aria-hidden="true" />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {sent ? (
            <div className="form-success" role="status">
              <Check aria-hidden="true" />
              <span>Your message is ready for the crew. Thanks for reaching out.</span>
            </div>
          ) : null}

          <div className="field-group">
            <Label className="field-label" htmlFor="contact-name">
              Name
            </Label>
            <Input
              autoComplete="name"
              className="field-control"
              id="contact-name"
              name="name"
              placeholder="Your name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby="contact-name-error"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
            <span className="field-error" id="contact-name-error" role="alert">
              {fieldError("name")}
            </span>
          </div>

          <div className="field-group">
            <Label className="field-label" htmlFor="contact-email">
              Email
            </Label>
            <Input
              autoComplete="email"
              className="field-control"
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby="contact-email-error"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
            <span className="field-error" id="contact-email-error" role="alert">
              {fieldError("email")}
            </span>
          </div>

          <div className="field-group field-group--wide">
            <Label className="field-label" htmlFor="contact-subject">
              Subject
            </Label>
            <Input
              className="field-control"
              id="contact-subject"
              name="subject"
              placeholder="What’s on your mind?"
              required
              aria-invalid={Boolean(errors.subject)}
              aria-describedby="contact-subject-error"
              value={values.subject}
              onChange={(event) => updateField("subject", event.target.value)}
            />
            <span className="field-error" id="contact-subject-error" role="alert">
              {fieldError("subject")}
            </span>
          </div>

          <div className="field-group field-group--wide">
            <Label className="field-label" htmlFor="contact-message">
              Message
            </Label>
            <Textarea
              className="field-control"
              id="contact-message"
              name="message"
              placeholder="Write your message here…"
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby="contact-message-error"
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
            />
            <span className="field-error" id="contact-message-error" role="alert">
              {fieldError("message")}
            </span>
          </div>

          <div className="contact-form-footer">
            <span className="form-note">A note from you goes no further than this page.</span>
            <Button className="button-gold" type="submit">
              Send the message <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <CompassRose aria-hidden="true" />
          <span>InnoTech Club · The crew of innovation</span>
        </div>
        <div className="footer-credit">
          <span>Ship photograph by </span>
          <a href="https://commons.wikimedia.org/wiki/File:Pirate_Ship_(153238043).jpeg">
            Iván Macías
          </a>
          <span> · </span>
          <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
          <span> · tones adjusted for display</span>
        </div>
      </div>
    </footer>
  );
}

export function ClubExperience() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateBackToTop = () => setShowBackToTop(window.scrollY > 560);
    updateBackToTop();
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    return () => window.removeEventListener("scroll", updateBackToTop);
  }, []);

  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <EventsSection />
        <TreasureMap />
        <CrewSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />

      {showBackToTop ? (
        <Button
          aria-label="Back to top"
          className="back-to-top"
          size="icon"
          type="button"
          variant="ghost"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}