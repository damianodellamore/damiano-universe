import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngineeringSection } from './engineering-section';

describe('EngineeringSection', () => {
  let component: EngineeringSection;
  let fixture: ComponentFixture<EngineeringSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngineeringSection],
    }).compileComponents();

    fixture = TestBed.createComponent(EngineeringSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links to the ReBus catalog, product pages and App Store downloads', () => {
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const catalog = element.querySelector('article#rebus');
    const hubLink = catalog?.querySelector('.product-action--primary');
    const lucca = catalog?.querySelector('#rebuslucca');
    const milano = catalog?.querySelector('#rebusmilano');

    expect(hubLink?.getAttribute('href')).toBe('https://www.mynameme.com/');
    expect(lucca?.textContent).toContain('ReBusLucca');
    expect(lucca?.querySelector('strong a')?.getAttribute('href')).toBe(
      'https://www.mynameme.com/rebuslucca/',
    );
    expect(lucca?.querySelector('li > a')?.getAttribute('href')).toBe(
      'https://apps.apple.com/it/app/rebuslucca/id6832028376',
    );
    expect(milano?.textContent).toContain('ReBusMilano');
    expect(milano?.querySelector('strong a')?.getAttribute('href')).toBe(
      'https://www.mynameme.com/rebusmilano/',
    );
    expect(milano?.querySelector('li > a')?.getAttribute('href')).toBe(
      'https://apps.apple.com/it/app/rebusmilano/id6838387335',
    );
  });
});
