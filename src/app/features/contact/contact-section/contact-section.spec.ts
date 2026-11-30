import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactSection } from './contact-section';

describe('ContactSection', () => {
  let component: ContactSection;
  let fixture: ComponentFixture<ContactSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSection],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a working email call to action', () => {
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const emailLink = element.querySelector<HTMLAnchorElement>('.contact__cta');

    expect(emailLink?.textContent).toContain('SCRIVIMI');
    expect(emailLink?.getAttribute('href')).toBe('mailto:damianodellamore96@gmail.com');
  });

  it('renders only verified external links with safe attributes', () => {
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('.contact-link'));

    expect(links).toHaveLength(9);
    expect(element.querySelector<HTMLAnchorElement>('[data-link="linkedin"]')?.href).toBe(
      'https://www.linkedin.com/in/damianodellamore/',
    );
    expect(element.querySelector<HTMLAnchorElement>('[data-link="rebusmilano"]')?.href).toBe(
      'https://www.mynameme.com/rebusmilano/',
    );

    for (const link of links) {
      expect(link.getAttribute('href')).toBeTruthy();
      expect(link.getAttribute('href')).not.toBe('#');
      expect(link.target).toBe('_blank');
      expect(link.rel).toBe('noopener noreferrer');
    }
  });
});
