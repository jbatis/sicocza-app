// common-integracion.service.ts
import { Injectable } from '@angular/core';
import { Observable, of, delay, map } from 'rxjs';
import { CommonIntegracionDTO, TipoClasificador } from '../models/common-integracion.model';

@Injectable({ providedIn: 'root' })
export class CommonIntegracionService {
  
  private readonly useMock = true;
  private store = new Map<string, { texto: string; img?: Blob; imgName?: string }>();
  private key(curp: string, tipo: TipoClasificador) { return `${curp}|${tipo}`; }

  get(curp: string, tipo: TipoClasificador): Observable<CommonIntegracionDTO | null> {
    if (this.useMock) {
      const k = this.key(curp, tipo);
      const item = this.store.get(k);
      if (!item) return of(null).pipe(delay(150));
      return of({
        curp, tipo, texto: item.texto, lastUpdate: new Date().toISOString()
      }).pipe(delay(150));
    }
    // TODO: Reemplaza por GET real, e.g.:
    // return this.http.get<CommonIntegracionDTO>(`/api/common-integracion?curp=${curp}&tipo=${tipo}`);
    return of(null);
  }

  save(dto: CommonIntegracionDTO): Observable<CommonIntegracionDTO> {
    if (this.useMock) {
      const k = this.key(dto.curp, dto.tipo);
      const prev = this.store.get(k);
      this.store.set(k, { texto: dto.texto, img: prev?.img });
      return of({ ...dto, lastUpdate: new Date().toISOString() }).pipe(delay(200));
    }
    // TODO: POST/PUT real
    return of(dto);
  }

  uploadImage(curp: string, tipo: TipoClasificador, file: File): Observable<void> {
    if (this.useMock) {
      const k = this.key(curp, tipo);
      const prev = this.store.get(k) ?? { texto: '' };
      return file.arrayBuffer().then(buf => {
        const blob = new Blob([buf], { type: file.type || 'application/octet-stream' });
        this.store.set(k, { ...prev, img: blob, imgName: file.name });
      }).then(() => undefined) as unknown as Observable<void>;
    }
    // TODO: implementar POST multipart real (FormData)
    // const fd = new FormData(); fd.append('file', file); fd.append('curp', curp); fd.append('tipo', tipo);
    // return this.http.post<void>('/api/common-integracion/image', fd);
    return of(void 0);
  }

  deleteImage(curp: string, tipo: TipoClasificador): Observable<void> {
    if (this.useMock) {
      const k = this.key(curp, tipo);
      const prev = this.store.get(k);
      if (prev) this.store.set(k, { ...prev, img: undefined, imgName: undefined });
      return of(void 0).pipe(delay(100));
    }
    // TODO: DELETE real
    // return this.http.delete<void>(`/api/common-integracion/image?curp=${curp}&tipo=${tipo}`);
    return of(void 0);
  }

  hasImage(curp: string, tipo: TipoClasificador): Observable<boolean> {
    if (this.useMock) {
      const k = this.key(curp, tipo);
      return of(!!this.store.get(k)?.img).pipe(delay(100));
    }
    return of(false);
  }

  downloadImage(curp: string, tipo: TipoClasificador): Observable<Blob> {
    if (this.useMock) {
      const k = this.key(curp, tipo);
      const img = this.store.get(k)?.img;
      return of(img ?? new Blob()).pipe(delay(100));
    }
    // TODO: GET real (responseType: 'blob')
    // return this.http.get(`/api/common-integracion/image?curp=${curp}&tipo=${tipo}`, { responseType: 'blob' });
    return of(new Blob());
  }
}
