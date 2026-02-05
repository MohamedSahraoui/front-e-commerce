import { Component } from '@angular/core';
import { ReclamationService } from '../../services/reclamation.service';


@Component({
  selector: 'app-list-reclamation',
  templateUrl: './list-reclamation.component.html',
  styleUrls: ['./list-reclamation.component.css']
})
export class ListReclamationComponent {
  reclams: any[] = [];
  editingReclam: any = null; // نحتفظ بالـ id متاع الريكلاماسيون إلي نحب نعدلها
  editedData: any = {};       // باش نخزّن البيانات الجديدة


  constructor(private reclamationService: ReclamationService) {}

  ngOnInit(): void {
    this.getAllReclamations();
  }

  getAllReclamations(): void {
    this.reclamationService.getReclamation().subscribe(
      (data) => {
        this.reclams = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des reclamation :', error);
      }
    );
  }

  delete(id:number){
    this.reclamationService.delete(id).subscribe (() => {
       this.getAllReclamations();
    });
  }

  startEdit(r: any) {
    this.editingReclam = r.id;
    this.editedData = { ...r }; // نسخة من الداتا القديمة
  }

  saveEdit() {
    this.reclamationService.update(this.editedData.id, this.editedData).subscribe(() => {
      this.getAllReclamations();
      
    });
  }

  cancelEdit() {
    this.editingReclam = null;
    this.editedData = {};
  }

}
