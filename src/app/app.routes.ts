import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Project } from './project/project';
import { AboutMe } from './about-me/about-me';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'projects', component: Project },
  { path: 'about', component: AboutMe },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
