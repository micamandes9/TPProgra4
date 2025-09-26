import { TestBed } from '@angular/core/testing';

import { CancionesServiceService } from './canciones.service';

describe('CancionesServiceService', () => {
  let service: CancionesServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CancionesServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
