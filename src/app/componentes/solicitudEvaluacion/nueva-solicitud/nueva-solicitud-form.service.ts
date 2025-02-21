import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ISolicitudEvaluacion, NewSolicitudEvaluacion } from '../solicitud-evaluacion.model';
import dayjs from 'dayjs/esm';

/**
 * Convierte todas las propiedades de T en opcionales, excepto id, que sigue siendo obligatorio;
 * así nos aseguramos de que el id esté siempre presente, evitando errores en la API, logrando 
 * mantener consistencia en operaciones CRUD donde el identificador (id) es obligatorio.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Tipo para createFormGroup y resetForm como argumentos. 
 * Este tipo es el que se usa en el formulario de creación y edición.
 */
type SolicitudEvaluacionFormGroupInput = ISolicitudEvaluacion | PartialWithRequiredKeyOf<NewSolicitudEvaluacion>;

/**
 * Permite convertir las propiedades de un objeto en un formulario.
 */
type FormValueOf<T extends ISolicitudEvaluacion | NewSolicitudEvaluacion> = Omit<T, 'fechaIngresoInstitucion'> & {
    fechaIngresoInstitucion?: dayjs.Dayjs | null;
};

/**
 * Tipo para los valores del formulario para edición.
 */
type SolicitudEvaluacionFormRawValue = FormValueOf<ISolicitudEvaluacion>;

/**
 * Tipo para los valores del formulario para creación.
 */
type NewSolicitudEvaluacionFormRawValue = FormValueOf<NewSolicitudEvaluacion>;

/**
 * Valores por defecto para un formulario de solicitud de evaluación.
 */
type SolicitudEvaluacionFormDefaults = Pick<NewSolicitudEvaluacion, 'id' | 'fechaIngresoInstitucion' | 'fechaSolicitud'>;

/**
 * Tipo para el contenido de un formulario de solicitud de evaluación.
 */
type SolicitudEvaluacionFormGroupContent = {
    id: FormControl<SolicitudEvaluacionFormRawValue['id'] | NewSolicitudEvaluacion['id']>;
    institucionSolicitante: FormControl<SolicitudEvaluacionFormRawValue['institucionSolicitante']>;
    solicitante: FormControl<SolicitudEvaluacionFormRawValue['solicitante']>;
    fechaSolicitud: FormControl<SolicitudEvaluacionFormRawValue['fechaSolicitud']>;
    viaSolicitud: FormControl<SolicitudEvaluacionFormRawValue['viaSolicitud']>;
    numeroDocumento: FormControl<SolicitudEvaluacionFormRawValue['numeroDocumento']>;
    objetivoEvaluacion: FormControl<SolicitudEvaluacionFormRawValue['objetivoEvaluacion']>;
    rfc: FormControl<SolicitudEvaluacionFormRawValue['rfc']>;
    curp: FormControl<SolicitudEvaluacionFormRawValue['curp']>;
    apellidoPaterno: FormControl<SolicitudEvaluacionFormRawValue['apellidoPaterno']>;
    apellidoMaterno: FormControl<SolicitudEvaluacionFormRawValue['apellidoMaterno']>;
    nombres: FormControl<SolicitudEvaluacionFormRawValue['nombres']>;
    edad: FormControl<SolicitudEvaluacionFormRawValue['edad']>;
    estadoCivil: FormControl<SolicitudEvaluacionFormRawValue['estadoCivil']>;
    genero: FormControl<SolicitudEvaluacionFormRawValue['genero']>;
    escolaridad: FormControl<SolicitudEvaluacionFormRawValue['escolaridad']>;
    localidad: FormControl<SolicitudEvaluacionFormRawValue['localidad']>;
    fechaIngresoInstitucion: FormControl<SolicitudEvaluacionFormRawValue['fechaIngresoInstitucion']>;
    motivoEvaluacion: FormControl<SolicitudEvaluacionFormRawValue['motivoEvaluacion']>;
    unidadResponsable: FormControl<SolicitudEvaluacionFormRawValue['unidadResponsable']>;
    unidadAdministrativa: FormControl<SolicitudEvaluacionFormRawValue['unidadAdministrativa']>;
    puesto: FormControl<SolicitudEvaluacionFormRawValue['puesto']>;
    nivel: FormControl<SolicitudEvaluacionFormRawValue['nivel']>;
    funciones: FormControl<SolicitudEvaluacionFormRawValue['funciones']>;
};

/**
 * FormGroup asociado con la GUI y el contenido de un formulario de solicitud de evaluación.
 */
export type SolicitudEvaluacionFormGroup = FormGroup<SolicitudEvaluacionFormGroupContent>;


// Expresión regular para validar RFC de personas físicas
const RFC_REGEX = /^[A-ZÑ&]{4}\d{6}[A-Z\d]{3}$/;

// Expresión regular para validar CURP
const CURP_REGEX = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]{2}$/;

@Injectable({
    providedIn: 'root'
})
export class SolicitudFormService {

    constructor(private fb: FormBuilder) { }

    /**
     * Crea un nuevo formulario de solicitud de evaluación.
     * @param solicitudEvaluacion Datos de la solicitud de evaluación.
     * @returns FormGroup asociado con la GUI y el contenido de un formulario de solicitud de evaluación.
     */
    public createSolicitudEvaluacionFormGroup(solicitudEvaluacion: SolicitudEvaluacionFormGroupInput = { id: null }): SolicitudEvaluacionFormGroup {
        
        const solicitudEvaluacionRawValue = this.doParseSolicitudEvaluacionToSolicitudEvaluacionRawValue({
          ...this.getFormDefaults(),
          ...solicitudEvaluacion,
        });

        return new FormGroup<SolicitudEvaluacionFormGroupContent>({
            id: new FormControl(
                { value: solicitudEvaluacionRawValue.id, disabled: true },
/*                 {
                    nonNullable: true,
                    validators: [Validators.required],
                }, */
            ),
            institucionSolicitante: new FormControl(solicitudEvaluacionRawValue.institucionSolicitante),
            solicitante: new FormControl(solicitudEvaluacionRawValue.solicitante),

            fechaSolicitud: new FormControl<dayjs.Dayjs | null>(
                solicitudEvaluacionRawValue.fechaSolicitud ?? dayjs()
            ),
            
            viaSolicitud: new FormControl(solicitudEvaluacionRawValue.viaSolicitud),
            numeroDocumento: new FormControl(solicitudEvaluacionRawValue.numeroDocumento),
            objetivoEvaluacion: new FormControl(solicitudEvaluacionRawValue.objetivoEvaluacion),
            rfc: new FormControl(solicitudEvaluacionRawValue.rfc, [
                Validators.required,
                Validators.pattern(RFC_REGEX)
            ]),
            curp: new FormControl(solicitudEvaluacionRawValue.curp, [
                Validators.required,
                Validators.pattern(CURP_REGEX)
            ]),
            apellidoPaterno: new FormControl(solicitudEvaluacionRawValue.apellidoPaterno),
            apellidoMaterno: new FormControl(solicitudEvaluacionRawValue.apellidoMaterno),
            nombres: new FormControl(solicitudEvaluacionRawValue.nombres),
            edad: new FormControl(solicitudEvaluacionRawValue.edad),
            estadoCivil: new FormControl(solicitudEvaluacionRawValue.estadoCivil),
            genero: new FormControl(solicitudEvaluacionRawValue.genero),
            escolaridad: new FormControl(solicitudEvaluacionRawValue.escolaridad),
            localidad: new FormControl(solicitudEvaluacionRawValue.localidad),
            fechaIngresoInstitucion: new FormControl(solicitudEvaluacionRawValue.fechaIngresoInstitucion),
            motivoEvaluacion: new FormControl(solicitudEvaluacionRawValue.motivoEvaluacion),
            unidadResponsable: new FormControl(solicitudEvaluacionRawValue.unidadResponsable),
            unidadAdministrativa: new FormControl(solicitudEvaluacionRawValue.unidadAdministrativa),
            puesto: new FormControl(solicitudEvaluacionRawValue.puesto),
            nivel: new FormControl(solicitudEvaluacionRawValue.nivel),
            funciones: new FormControl(solicitudEvaluacionRawValue.funciones),
        });
    }

    /**
     * Obtiene los valores del formulario de solicitud de evaluación.
     * @param form FormGroup asociado con la GUI y el contenido de un formulario de solicitud de evaluación.
     * @returns Datos de la solicitud de evaluación.
     */
    public getSolicitudEvaluacionFormGroup(form: SolicitudEvaluacionFormGroup): ISolicitudEvaluacion | NewSolicitudEvaluacion {
        return this.doParseSolicitudEvaluacionToSolicitudEvaluacionRawValue(form.getRawValue() as SolicitudEvaluacionFormRawValue | NewSolicitudEvaluacionFormRawValue);
    }

    /**
     * Restablece los valores del formulario de solicitud de evaluación.
     * @param form FormGroup asociado con la GUI y el contenido de un formulario de solicitud de evaluación.
     * @param solicitudEvaluacion Datos de la solicitud de evaluación.
     */
    public doResetForm(form: SolicitudEvaluacionFormGroup, solicitudEvaluacion: SolicitudEvaluacionFormGroupInput = { id: null }): void {
        const solicitudEvaluacionRawValue = this.doParseSolicitudEvaluacionToSolicitudEvaluacionRawValue({ ...this.getFormDefaults(), ...solicitudEvaluacion });
        form.reset(solicitudEvaluacionRawValue);
    }

    /** Obtiene los valores por defecto para un formulario de solicitud de evaluación. */
    private getFormDefaults(): SolicitudEvaluacionFormDefaults {
        const currentTime = dayjs();
        return {
          id: null,
          fechaIngresoInstitucion: currentTime,
          fechaSolicitud: currentTime
        };
      }

    /**
     * Convierte los valores del formulario de solicitud de evaluación en un objeto de solicitud de evaluación.
     * @param solicitudEvaluacion Datos de la solicitud de evaluación.
     * @returns Datos de la solicitud de evaluación.
     */
    private doParseSolicitudEvaluacionToSolicitudEvaluacionRawValue(
        solicitudEvaluacion: ISolicitudEvaluacion | (Partial<NewSolicitudEvaluacion> & SolicitudEvaluacionFormDefaults)
      ): SolicitudEvaluacionFormRawValue | PartialWithRequiredKeyOf<NewSolicitudEvaluacion> {
        return {
            ...solicitudEvaluacion
        };
    }

}