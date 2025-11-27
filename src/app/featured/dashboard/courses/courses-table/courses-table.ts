/*import { Component, ViewChild } from '@angular/core';
import { Course, courseColumns } from '../../../../core/services/courses/model/Course';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { CoursesService } from '../../../../core/services/courses/courses';
import { RootState } from '../../../../core/store';
import { Observable } from 'rxjs';
import { selectCourses } from '../store/courses.selector';
import { select } from '@ngrx/store';
import { Store } from '@ngrx/store';
import { selectIsLoading } from '../../store/courses';
import { selectError } from '../store/courses';
import { CoursesActions } from '../store/courses.actions';
import { selectCourses, selectIsLoading, selectError } from '../../store/courses';



@Component({
  selector: 'app-courses-table',
  standalone: false,
  templateUrl: './courses-table.html',
  styleUrl: './courses-table.css',
})
export class CoursesTable {
  displayedColumns: string[] = courseColumns;
  dataSource = new MatTableDataSource<Course>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  courses$: Observable<Course[]>;
  isloading$: Observable<boolean>;
  error$: Observable<any>;


  constructor(private courseService: CoursesService, private store: Store<RootState>) {
    this.courses$ = this.store.select(selectCourses);
    this.isloading$ = this.store.select(selectIsLoading);
    this.error$ = this.store.select(selectError);


    this.courseService.courses$.subscribe((courses) => {
      this.dataSource.data = courses;
    });
  }

  ngOnInit() {
    this.store.dispatch(CoursesActions.loadCourses());
    this.courses$.subscribe({
      next: (courses) => {
        this.dataSource.data = courses;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
      }

    }) 

  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  onDeleteCourse(id: number) {
    this.courseService.deleteCourse(id);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}*/

import { Component, ViewChild } from '@angular/core';
import { Course, courseColumns } from '../../../../core/services/courses/model/Course';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { CoursesService } from '../../../../core/services/courses/courses';
import { RootState } from '../../../../core/store';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { CoursesActions } from '../store/courses.actions';
import { selectCourses, selectCoursesLoading, selectCoursesError } from '../store/courses.selector';

@Component({
  selector: 'app-courses-table',
  standalone: false,
  templateUrl: './courses-table.html',
  styleUrls: ['./courses-table.css'],
})
export class CoursesTable {
  displayedColumns: string[] = courseColumns;
  dataSource = new MatTableDataSource<Course>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  courses$: Observable<Course[]>;
  isLoading$: Observable<boolean>;
  error$: Observable<any>;

  constructor(private courseService: CoursesService, private store: Store<RootState>) {
    this.courses$ = this.store.select(selectCourses);
    this.isLoading$ = this.store.select(selectCoursesLoading);
    this.error$ = this.store.select(selectCoursesError);
  }

  ngOnInit() {
    this.store.dispatch(CoursesActions.loadCourses());
    this.courses$.subscribe({
      next: (courses) => {
        this.dataSource.data = courses;
      },
      error: (error) => {
        console.error('Error loading courses:', error);
      },
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  onDeleteCourse(id: number) {
    this.courseService.deleteCourse(id);
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}

