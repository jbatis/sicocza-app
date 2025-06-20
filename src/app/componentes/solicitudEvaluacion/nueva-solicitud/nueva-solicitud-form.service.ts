import { Injectable } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ISolicitudEvaluacion, NewSolicitudEvaluacion } from '../solicitud-evaluacion.model';
import dayjs from 'dayjs/esm';

/**
 * Convierte todas las propiedades de T en opcionales, excepto idSolicitudEvaluacion, que sigue siendo obligatorio;
 * así nos aseguramos de que el idSolicitudEvaluacion esté siempre presente, evitando errores en la API, logrando 
 * mantener consistencia en operaciones CRUD donde el identificador (idSolicitudEvaluacion) es obligatorio.
 */
type PartialWithRequiredKeyOf<T extends { idSolicitudEvaluacion: unknown }> = Partial<Omit<T, 'idSolicitudEvaluacion'>> & { idSolicitudEvaluacion: T['idSolicitudEvaluacion'] };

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
type SolicitudEvaluacionFormDefaults = Pick<NewSolicitudEvaluacion, 
    'idSolicitudEvaluacion' | 
    'fechaIngresoInstitucion' | 
    'fechaSolicitud'>;

/**
 * Valores que se deben de considerar para realizar las solicitudes
 */
type SolicitudEvaluacionResetDefaults = Pick<NewSolicitudEvaluacion, 
    'rfc' |
    'curp' |
    'apellidoPaterno' |
    'apellidoMaterno' |
    'nombres' |
    'edad' |
    'estadoCivil' |
    'genero' |
    'escolaridad' |
    'localidad' |
    'fechaIngresoInstitucion' |
    'motivoEvaluacion' |
    'unidadResponsable' |
    'unidadAdministrativa' |
    'puesto' |
    'nivel' |
    'funciones'>;

/**
 * Tipo para el contenido de un formulario de solicitud de evaluación.
 */
type SolicitudEvaluacionFormGroupContent = {
    idSolicitudEvaluacion: FormControl<SolicitudEvaluacionFormRawValue['idSolicitudEvaluacion'] | NewSolicitudEvaluacion['idSolicitudEvaluacion']>;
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
    public createSolicitudEvaluacionFormGroup(solicitudEvaluacion: SolicitudEvaluacionFormGroupInput = { idSolicitudEvaluacion: null }): SolicitudEvaluacionFormGroup {
        
        const solicitudEvaluacionRawValue = this.doParseSolicitudEvaluacionToSolicitudEvaluacionRawValue({
          ...this.getFormDefaults(),
          ...solicitudEvaluacion,
        });

        return new FormGroup<SolicitudEvaluacionFormGroupContent>({
            idSolicitudEvaluacion: new FormControl(
                { value: solicitudEvaluacionRawValue.idSolicitudEvaluacion, disabled: true },
                /* {
                    nonNullable: true,
                    validators: [Validators.required],
                }, */
            ),
            institucionSolicitante: new FormControl(solicitudEvaluacionRawValue.institucionSolicitante, [
                Validators.required
            ]),
            solicitante: new FormControl(solicitudEvaluacionRawValue.solicitante, [
                Validators.required
            ]),
            fechaSolicitud: new FormControl<dayjs.Dayjs | null>(solicitudEvaluacionRawValue.fechaSolicitud ?? dayjs(),[
                Validators.required
            ]),
            viaSolicitud: new FormControl(solicitudEvaluacionRawValue.viaSolicitud, [
                Validators.required
            ]),
            numeroDocumento: new FormControl(solicitudEvaluacionRawValue.numeroDocumento, [
                Validators.required
            ]),
            objetivoEvaluacion: new FormControl(solicitudEvaluacionRawValue.objetivoEvaluacion, [
                Validators.required
            ]),
            rfc: new FormControl(solicitudEvaluacionRawValue.rfc, [
                Validators.required,
                Validators.pattern(RFC_REGEX)
            ]),
            curp: new FormControl(solicitudEvaluacionRawValue.curp, [
                Validators.required,
                Validators.pattern(CURP_REGEX)
            ]),
            apellidoPaterno: new FormControl(solicitudEvaluacionRawValue.apellidoPaterno, [
                Validators.required
            ]),
            apellidoMaterno: new FormControl(solicitudEvaluacionRawValue.apellidoMaterno),
            nombres: new FormControl(solicitudEvaluacionRawValue.nombres, [
                Validators.required
            ]),
            edad: new FormControl(solicitudEvaluacionRawValue.edad, [
                Validators.required
            ]),
            estadoCivil: new FormControl(solicitudEvaluacionRawValue.estadoCivil, [
                Validators.required
            ]),
            genero: new FormControl(solicitudEvaluacionRawValue.genero, [
                Validators.required
            ]),
            escolaridad: new FormControl(solicitudEvaluacionRawValue.escolaridad, [
                Validators.required
            ]),
            localidad: new FormControl(solicitudEvaluacionRawValue.localidad, [
                Validators.required
            ]),
            fechaIngresoInstitucion: new FormControl<dayjs.Dayjs | null>(solicitudEvaluacionRawValue.fechaIngresoInstitucion ?? dayjs(),[
                Validators.required
            ]),
            motivoEvaluacion: new FormControl(solicitudEvaluacionRawValue.motivoEvaluacion, [
                Validators.required
            ]),
            unidadResponsable: new FormControl(solicitudEvaluacionRawValue.unidadResponsable, [
                Validators.required
            ]),
            unidadAdministrativa: new FormControl(solicitudEvaluacionRawValue.unidadAdministrativa, [
                Validators.required
            ]),
            puesto: new FormControl(solicitudEvaluacionRawValue.puesto, [
                Validators.required
            ]),
            nivel: new FormControl(solicitudEvaluacionRawValue.nivel, [
                Validators.required
            ]),
            funciones: new FormControl(solicitudEvaluacionRawValue.funciones, [
                Validators.required
            ]),
        });
    }

    /**
     * Obtiene los valores del formulario de solicitud de evaluación.
     * @param form FormGroup asociado con la GUI y el contenido de un formulario de solicitud de evaluación.
     * @returns Datos de la solicitud de evaluación.
     */
    public getSolicitudEvaluacion(form: SolicitudEvaluacionFormGroup): ISolicitudEvaluacion | NewSolicitudEvaluacion {
        return this.doParseSolicitudEvaluacionToSolicitudEvaluacionRawValue(form.getRawValue() as SolicitudEvaluacionFormRawValue | NewSolicitudEvaluacionFormRawValue);
    }

    /**
     * Restablece los valores del formulario de solicitud de evaluación.
     * @param form FormGroup asociado con la GUI y el contenido de un formulario de solicitud de evaluación.
     * @param solicitudEvaluacion Datos de la solicitud de evaluación.
     */
    public doResetPartialForm(form: SolicitudEvaluacionFormGroup): void {
        form.patchValue(this.getFormDefaultPartial());
    }

    /** Obtiene los valores por defecto para un formulario de solicitud de evaluación. */
    private getFormDefaults(): SolicitudEvaluacionFormDefaults {
        const currentTime = dayjs();
        return {
          idSolicitudEvaluacion: null,
          fechaIngresoInstitucion: currentTime,
          fechaSolicitud: currentTime,
        };
    }

    private getFormDefaultPartial(): SolicitudEvaluacionResetDefaults {
        return {
            rfc: null,
            curp: null,
            apellidoPaterno: null,
            apellidoMaterno: null,
            nombres: null,
            edad: null,
            estadoCivil: null,
            genero: null,
            escolaridad: null,
            localidad: null,
            fechaIngresoInstitucion: null,
            motivoEvaluacion: null,
            unidadResponsable: null,
            unidadAdministrativa: null,
            puesto: null,
            nivel: null,
            funciones: null,
        }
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