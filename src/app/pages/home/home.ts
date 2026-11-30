import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { AboutSection } from '../../features/about/about-section/about-section';
import { ContactSection } from '../../features/contact/contact-section/contact-section';
import { EngineeringSection } from '../../features/engineering/engineering-section/engineering-section';
import { ExperienceSection } from '../../features/experience/experience-section/experience-section';
import { MusicSection } from '../../features/music/music-section/music-section';
import { ProjectsSection } from '../../features/projects/projects-section/projects-section';
import { SolarSystem } from '../../features/universe/solar-system/solar-system';
import { Footer } from '../../layout/footer/footer';
import { rebusMilano } from '../../shared/rebus-milano';

@Component({
  selector: 'app-home',
  imports: [
    SolarSystem,
    EngineeringSection,
    ExperienceSection,
    ProjectsSection,
    MusicSection,
    AboutSection,
    ContactSection,
    Footer,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly rebusMilano = rebusMilano;
  protected readonly profilePhoto = 'logos/damianodellamore.JPG';
  protected readonly ambientStars = Array.from({ length: 18 }, (_, index) => ({
    x: 4 + ((index * 47 + 11) % 92),
    y: 4 + ((index * 67 + 7) % 90),
    size: 2.4 + (index % 4) * 0.8,
    flare: 0.85 + (index % 3) * 0.32,
    duration: 4.8 + (index % 6) * 0.9,
    delay: -((index % 13) * 0.68),
    tone: index % 6 === 0 ? 'gold' : index % 4 === 0 ? 'ice' : 'white',
  }));
  protected readonly meteorActive = signal(false);
  protected readonly meteorStyle = signal<Record<string, string>>({});
  private meteorTimer?: ReturnType<typeof setTimeout>;
  private motionPreference?: MediaQueryList;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
      const reset = () => {
        clearTimeout(this.meteorTimer);
        this.meteorActive.set(false);
        if (!this.motionPreference?.matches && !document.hidden) this.scheduleMeteor();
      };
      this.motionPreference.addEventListener('change', reset);
      document.addEventListener('visibilitychange', reset);
      reset();
      destroyRef.onDestroy(() => {
        clearTimeout(this.meteorTimer);
        this.motionPreference?.removeEventListener('change', reset);
        document.removeEventListener('visibilitychange', reset);
      });
    });
  }

  protected onMeteorEnd(): void {
    this.meteorActive.set(false);
    this.scheduleMeteor();
  }

  private scheduleMeteor(): void {
    this.meteorTimer = setTimeout(
      () => {
        if (this.motionPreference?.matches || document.hidden) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        const distance = Math.min(width * 0.85, height * 1.1);
        const angle = ((115 + Math.random() * 35) * Math.PI) / 180;
        // The bright head points along the same vector as the downward flight.
        this.meteorStyle.set({
          '--meteor-x': `${width * (0.4 + Math.random() * 0.55)}px`,
          '--meteor-y': `${height * (0.03 + Math.random() * 0.25)}px`,
          '--meteor-dx': `${Math.cos(angle) * distance}px`,
          '--meteor-dy': `${Math.sin(angle) * distance}px`,
          '--meteor-angle': `${angle}rad`,
          '--meteor-duration': `${0.95 + Math.random() * 0.65}s`,
          '--meteor-length': `${Math.min(width * 0.25, 85 + Math.random() * 75)}px`,
          '--meteor-brightness': `${0.6 + Math.random() * 0.3}`,
        });
        this.meteorActive.set(true);
      },
      4000 + Math.random() * 10000,
    );
  }

  private readonly profileFallback = 'logos/damianodellamore_logo.svg';

  protected useProfileFallback(event: Event): void {
    const image = event.target;

    if (!(image instanceof HTMLImageElement) || image.src.endsWith(this.profileFallback)) {
      return;
    }

    image.src = this.profileFallback;
  }
}
