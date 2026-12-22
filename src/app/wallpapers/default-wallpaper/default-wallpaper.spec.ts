import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultWallpaper } from './default-wallpaper';

describe('DefaultWallpaper', () => {
  let component: DefaultWallpaper;
  let fixture: ComponentFixture<DefaultWallpaper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultWallpaper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DefaultWallpaper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
