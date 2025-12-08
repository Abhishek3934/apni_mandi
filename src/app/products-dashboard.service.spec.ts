import { TestBed } from '@angular/core/testing';

import { ProductsDashboardService } from './products-dashboard.service';

describe('ProductsDashboardService', () => {
  let service: ProductsDashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductsDashboardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
