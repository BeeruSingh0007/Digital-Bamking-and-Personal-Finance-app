import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SpendingDataService } from './spending-data.service';

describe('SpendingDataService', () => {
  let service: SpendingDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(SpendingDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
