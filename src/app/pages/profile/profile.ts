import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UploadModalComponent } from "../upload-modal/upload-modal";

/* ===================== INTERFACES ===================== */

interface Skill {
  name: string;
}

interface UploadedFile {
  name: string;
  size: number;
  file: File;
}

interface SavedGig {
  id: number;
  title: string;
  company: string;
  description: string;
  location: string;
  posted: string;
  applicants: number;
}

/* ===================== COMPONENT ===================== */

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, UploadModalComponent],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile implements OnInit {
closeUpload() {
throw new Error('Method not implemented.');
}

  /* ===================== USER ===================== */
  userName = 'Mel';

  /* ===================== UPLOAD MODAL ===================== */
  showUploadModal = false;
  uploadType: 'cv' | 'coverLetter' | null = null;
  uploadedFiles: UploadedFile[] = [];
  isDragging = false;

  /* ===================== SKILLS ===================== */
  skills: Skill[] = [];
  newSkill = '';

  /* ===================== SAVED GIGS ===================== */
  savedGigs: SavedGig[] = [
    {
      id: 12,
      title: 'Frontend Developer Intern',
      company: 'Techhub Kenya',
      description: 'We are looking for a motivated frontend developer intern...',
      location: 'Kisumu',
      posted: 'Posted Yesterday',
      applicants: 12
    },
    {
      id: 15,
      title: 'UI/UX Designer Intern',
      company: 'DesignPro',
      description: 'Join our UI/UX design team to help craft user-centered interfaces.',
      location: 'Nairobi',
      posted: 'Posted 3 Days Ago',
      applicants: 22
    }
  ];

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    // Fetch profile from API later
  }

  /* ===================== MODAL CONTROLS ===================== */

  openUploadModal(type: 'cv' | 'coverLetter'): void {
    this.uploadType = type;
    this.showUploadModal = true;
    this.uploadedFiles = [];
  }

  closeUploadModal(): void {
    this.showUploadModal = false;
    this.uploadType = null;
    this.uploadedFiles = [];
    this.isDragging = false;
  }

  /* ===================== FILE UPLOAD ===================== */

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(Array.from(input.files));
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;

    if (event.dataTransfer?.files) {
      this.handleFiles(Array.from(event.dataTransfer.files));
    }
  }

  handleFiles(files: File[]): void {
    const maxSize = 30 * 1024 * 1024;

    files.forEach(file => {
      if (file.size > maxSize) {
        alert(`${file.name} exceeds 30MB limit`);
        return;
      }

      if (this.uploadedFiles.some(f => f.name === file.name)) {
        alert(`${file.name} already added`);
        return;
      }

      this.uploadedFiles.push({
        name: file.name,
        size: file.size,
        file
      });
    });
  }

  removeFile(index: number): void {
    this.uploadedFiles.splice(index, 1);
  }

  confirmUpload(): void {
    if (!this.uploadedFiles.length) {
      alert('Please upload at least one file.');
      return;
    }

    console.log('Uploading:', this.uploadedFiles);
    console.log('Upload type:', this.uploadType);

    alert('Files uploaded successfully!');
    this.closeUploadModal();
  }

  /* ===================== SKILLS ===================== */

  addSkill(): void {
    if (this.newSkill.trim()) {
      this.skills.push({ name: this.newSkill.trim() });
      this.newSkill = '';
    }
  }

  removeSkill(index: number): void {
    this.skills.splice(index, 1);
  }

  /* ===================== SAVED GIGS ===================== */

  removeSavedJob(jobId: number): void {
    this.savedGigs = this.savedGigs.filter(job => job.id !== jobId);
  }

  viewJobDetails(jobId: number): void {
    console.log('View job:', jobId);
  }
}
