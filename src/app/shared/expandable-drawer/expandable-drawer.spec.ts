import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpandableDrawer } from './expandable-drawer';

describe('ExpandableDrawer', () => {
  let component: ExpandableDrawer;
  let fixture: ComponentFixture<ExpandableDrawer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpandableDrawer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpandableDrawer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
