import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  ViewChild,
  inject,
} from '@angular/core';
import { rebusMilano } from '../../../shared/rebus-milano';
import { setupScrollReveal } from '../../../shared/scroll-reveal';

interface EngineeringCard {
  number: string;
  title: string;
  paragraphs: string[];
  badges: string[];
}

interface FeaturedProduct {
  id: string;
  eyebrow: string;
  name: string;
  claim: string;
  description: string[];
  stack?: {
    label: string;
    items: string[];
  };
  url: string;
  actionLabel?: string;
  appStoreUrl?: string;
  visual: ProductVisual;
}

type ProductVisual = {
  logo: string;
  label: string;
} & (
  | { kind: 'overview'; statement: string; pillars: string[] }
  | { kind: 'catalog'; apps: CatalogApp[] }
);

interface CatalogApp {
  id: string;
  name: string;
  productUrl: string;
  appStoreUrl?: string;
}

@Component({
  selector: 'app-engineering-section',
  standalone: true,
  imports: [],
  templateUrl: './engineering-section.html',
  styleUrl: './engineering-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EngineeringSection implements AfterViewInit {
  @ViewChild('engineeringSection', { static: true })
  private engineeringSection!: ElementRef<HTMLElement>;

  private readonly destroyRef = inject(DestroyRef);
  private readonly ngZone = inject(NgZone);

  protected readonly cards: EngineeringCard[] = [
    {
      number: '01',
      title: 'Frontend Systems',
      paragraphs: [
        'Progetto sistemi frontend modulari, responsive e mantenibili, pensati per crescere senza perdere qualità.',
      ],
      badges: ['Angular', 'React', 'TypeScript', 'JavaScript', 'SCSS'],
    },
    {
      number: '02',
      title: 'Product Engineering',
      paragraphs: [
        "Porto un'idea dalla logica di prodotto alla release, collegando interfacce, servizi, API e dati.",
      ],
      badges: ['Node.js', 'REST API', 'MySQL', 'Git', 'Architecture'],
    },
    {
      number: '03',
      title: 'Digital Experiences',
      paragraphs: [
        'Velocità, chiarezza e carattere trasformano una schermata in qualcosa che vale la pena ricordare.',
        'Non costruisco semplicemente interfacce. Progetto esperienze.',
      ],
      badges: ['UI Design', 'Animations', 'AI', 'Creative Coding', 'UX'],
    },
  ];

  protected readonly featuredProducts: FeaturedProduct[] = [
    {
      id: 'treasureloop',
      eyebrow: 'FEATURED PRODUCT',
      name: 'TreasureLoop',
      claim: 'La cultura torna nei luoghi reali.',
      description: [
        "TreasureLoop collega luoghi reali e contenuti digitali in un'unica esperienza culturale.",
        'Geolocalizzazione, storie e media trasformano il patrimonio in qualcosa da scoprire e vivere sul territorio.',
      ],
      stack: {
        label: 'Stack di TreasureLoop',
        items: [
          'React Native',
          'Expo',
          'Node.js',
          'REST API',
          'Database',
          'Geolocalizzazione',
          'Media',
          'App Store',
        ],
      },
      url: 'https://www.treasureloop.it',
      appStoreUrl: 'https://apps.apple.com/it/app/treasureloop/id6736532288',
      visual: {
        kind: 'overview',
        logo: 'logos/treasureloop_logo.png',
        label: 'CULTURAL PLATFORM',
        statement: 'Luoghi reali, storie digitali e cultura da vivere sul territorio.',
        pillars: ['Luoghi reali', 'Geolocalizzazione', 'Arte & storia', 'Media', 'Esplorazione'],
      },
    },
    {
      id: 'rebus',
      eyebrow: 'MYNAMEME.COM',
      name: 'ReBus',
      claim: 'Le app per il trasporto pubblico locale.',
      description: [
        'ReBusMilano è disponibile per iPhone e iPad. Puoi cercare le fermate, consultare gli orari programmati e vedere sulla mappa i percorsi degli autobus di Milano e dell’area urbana.',
      ],
      url: 'https://www.mynameme.com/',
      actionLabel: 'Tutte le app ReBus',
      visual: {
        kind: 'catalog',
        logo: 'logos/rebus_catalog_icon.png',
        label: 'Le app ReBus',
        apps: [
          rebusMilano,
          {
            id: 'rebuslucca',
            name: 'ReBusLucca',
            productUrl: 'https://www.mynameme.com/rebuslucca/',
            appStoreUrl: 'https://apps.apple.com/it/app/rebuslucca/id6832028376',
          },
        ],
      },
    },
  ];

  ngAfterViewInit(): void {
    const section = this.engineeringSection.nativeElement;

    setupScrollReveal({
      container: section,
      readyClass: 'engineering--reveal-ready',
      destroyRef: this.destroyRef,
      ngZone: this.ngZone,
    });
  }
}
