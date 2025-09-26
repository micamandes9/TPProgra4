import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiPlaylistComponent } from './mi-playlist.component';

describe('MiPlaylistComponent', () => {
  let component: MiPlaylistComponent;
  let fixture: ComponentFixture<MiPlaylistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MiPlaylistComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiPlaylistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
