import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminAssignmentsPage } from './admin-assignments-page';

describe('AdminAssignmentsPage', () => {
  let component: AdminAssignmentsPage;
  let fixture: ComponentFixture<AdminAssignmentsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAssignmentsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminAssignmentsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
