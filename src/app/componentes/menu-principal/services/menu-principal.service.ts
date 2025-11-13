import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { PermisoResponse } from '../../commons/models/permiso-response.model';

export type ResponseListPerfilUsuarioModel = HttpResponse<PermisoResponse>;

@Injectable({
  providedIn: 'root'
})
export class MenuPrincipalService {

  private readonly perfilMenus = [
  {
    "id": "1",
    "perfil": "AUTORIZADOR_EVALUACION_MEDICA",
    "nombre": "Autorizador de Evaluación Médica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Médica",
                "ruta": "/evaluacion/prueba/medica",
                "icono": "bi bi-heart",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"},
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_REVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_SUPERVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula" }
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "2",
    "perfil": "AUTORIZADOR_EVALUACION_PSICOLOGICA",
    "nombre": "Autorizador de Evaluación Psicológica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
             {
                "nombre": "Psicológica",
                "ruta": "/evaluacion/prueba/psicologica",
                "icono": "bi bi-pen",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"},
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_REVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_SUPERVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula" }
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "3",
    "perfil": "AUTORIZADOR_EVALUACION_PSICOTECNICA",
    "nombre": "Autorizador de Evaluación Psicotécnica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Psicotécnica",
                "ruta": "/evaluacion/prueba/psicotecnica",
                "icono": "bi bi-chat-dots",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluacion/turnado",
                    "acciones": [
                      { "accion": "turnar"},
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_REVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_SUPERVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula" }
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "4",
    "perfil": "AUTORIZADOR_EVALUACION_SOCIOECONOMICA",
    "nombre": "Autorizador de Evaluación Socioeconómica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Socioeconómica",
                "ruta": "/evaluacion/prueba/socioeconomica",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"},
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_REVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_SUPERVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula" }
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "5",
    "perfil": "AUTORIZADOR_EVALUACION_TOXICOLOGICA",
    "nombre": "Autorizador de Evaluación Toxicológica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Toxicológica",
                "ruta": "/evaluacion/prueba/toxicologica",
                "icono": "bi bi-capsule",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"},
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_REVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_SUPERVISION_EVALUACION",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "returnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula" }
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "6",
    "perfil": "PROGRAMADOR",
    "nombre": "Programador",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "PROGRAMACION",
            "alias": "Programación",
            "subModulos": [
              {
                "nombre": "Solicitud de Evaluación",
                "ruta": "/solicitud-evaluacion",
                "icono": "bi bi-file-earmark-person",
                "opciones": [
                  {
                    "nombreOpcion": "SOLICITUD_EVALUACION",
                    "rutaOpcion": "/solicitud-evaluacion/nueva-solicitud",
                    "acciones": [
                      { "accion": "agregar" },
                      { "accion": "programar" },
                      { "accion": "reprogramar" },
                      { "accion": "consultar" },
                    ]
                  }
                ]
              },
              { 
                "nombre": "Control de Asistencia",
                "ruta": "/control-asistencia",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "CONTROL_ASISTENCIA",
                    "rutaOpcion": "/control-asistencia",
                    "acciones": [
                      { "accion": "registro" },
                      { "accion": "validacion" }
                    ]
                  }                  
                 ]
              }

            ]
          }
        ]
      }
    ]
  },
  {
    "id": "7",
    "perfil": "VALIDADOR_PROCESO",
    "nombre": "Validador del Proceso",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "PROGRAMACION",
            "alias": "Programación",
            "subModulos": [
              {
                "nombre": "Solicitud de Evaluación",
                "ruta": "/solicitud-evaluacion",
                "icono": "bi bi-file-earmark-person",
                "opciones": [
                  {
                    "nombreOpcion": "SOLICITUD_EVALUACION",
                    "rutaOpcion": "/solicitud-evaluacion/nueva-solicitud",
                    "acciones": [
                      { "accion": "agregar" },
                      { "accion": "programar" },
                      { "accion": "reprogramar" },
                      { "accion": "consultar" },
                    ]
                  }
                ]
              },
              { 
                "nombre": "Control de Asistencia",
                "ruta": "/control-asistencia",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "CONTROL_ASISTENCIA",
                    "rutaOpcion": "/control-asistencia",
                    "acciones": [
                      { "accion": "registro" },
                      { "accion": "validacion" }
                    ]
                  }                  
                 ]
              }
            ]
          },
          {
            "modulo": "INTEGRACION",
            "alias": "Integración",
            "subModulos": [
              {
                "nombre": "Reporte Integral",
                "ruta": "/reporte-integral",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/reporte-integral/validacion",
                    "acciones": [
                      { "accion": "validacion" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Reimpresión de cédulas",
                "ruta": "/reimpresion-cedulas",
                "icono": "bi bi-patch-exclamation",
                "opciones": [
                  {
                    "nombreOpcion": "REIMPRESION_CEDULAS",
                    "rutaOpcion": "/reimpresion-cedulas",
                    "acciones": [
                      { "accion": "reimpresion" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "8",
    "perfil": "COORDINADOR",
    "nombre": "Coordinador",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Psicotécnica",
                "ruta": "/evaluacion/prueba/psicotecnica",
                "icono": "bi bi-chat-dots",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluacion/turnado",
                    "acciones": [
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              },
             {
                "nombre": "Psicológica",
                "ruta": "/evaluacion/prueba/psicologica",
                "icono": "bi bi-pen",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              },
              {
                "nombre": "Socioeconómica",
                "ruta": "/evaluacion/prueba/socioeconomica",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              },
              {
                "nombre": "Toxicológica",
                "ruta": "/evaluacion/prueba/toxicologica",
                "icono": "bi bi-capsule",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              },
              {
                "nombre": "Médica",
                "ruta": "/evaluacion/prueba/medica",
                "icono": "bi bi-heart",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          },
          {
            "modulo": "PROGRAMACION",
            "alias": "Programación",
            "subModulos": [
              {
                "nombre": "Solicitud de Evaluación",
                "ruta": "/solicitud-evaluacion",
                "icono": "bi bi-file-earmark-person",
                "opciones": [
                  {
                    "nombreOpcion": "SOLICITUD_EVALUACION",
                    "rutaOpcion": "/solicitud-evaluacion/nueva-solicitud",
                    "acciones": [
                      { "accion": "consultar" },
                    ]
                  }
                ]
              }
            ]
          },
          {
            "modulo": "INTEGRACION",
            "alias": "Integración",
            "subModulos": [
              {
                "nombre": "Reporte Integral",
                "ruta": "/reporte-integral",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/reporte-integral/validacion",
                    "acciones": [
                      { "accion": "elaboracion" },
                      { "accion": "revision" },
                      { "accion": "autorizacion" }
                    ]
                  }
                ]
              }
            ]
          }

        ]
      }
    ]
  },
  {
    "id": "9",
    "perfil": "AUTORIZADOR_PROGRAMACION",
    "nombre": "Administrador de Programación",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "PROGRAMACION",
            "alias": "Programación",
            "subModulos": [
              {
                "nombre": "Solicitud de Evaluación",
                "ruta": "/solicitud-evaluacion",
                "icono": "bi bi-file-earmark-person",
                "opciones": [
                  {
                    "nombreOpcion": "SOLICITUD_EVALUACION",
                    "rutaOpcion": "/solicitud-evaluacion/nueva-solicitud",
                    "acciones": [
                      { "accion": "agregar" },
                      { "accion": "programar" },
                      { "accion": "reprogramar" },
                      { "accion": "consultar" },
                    ]
                  }
                ]
              },
              { 
                "nombre": "Control de Asistencia",
                "ruta": "/control-asistencia",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "CONTROL_ASISTENCIA",
                    "rutaOpcion": "/control-asistencia",
                    "acciones": [
                      { "accion": "registro" },
                      { "accion": "validacion" }
                    ]
                  }                  
                 ]
              }
            ]
          },
          {
            "modulo": "INVESTIGACION_ANTECEDENTES",
            "alias": "Investigación de Antecedentes",
            "subModulos": [
              {
                "nombre": "Turnado para Investigación",
                "ruta": "/investigacion-antecedentes/turnado",
                "icono": "bi bi-person-rolodex",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO_INVESTIGACION",
                    "rutaOpcion": "/investigacion-antecedentes/turnado",
                    "acciones": [
                      { "accion": "turnar" },
                      { "accion": "returnar" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Captura Investigación",
                "ruta": "/investigacion-antecedentes/antecedentes-detail",
                "icono": "bi bi-pencil-square",
                "opciones": [
                  {
                    "nombreOpcion": "CAPTURA_INVESTIGACION",
                    "rutaOpcion": "/investigacion-antecedentes/antecedentes-detail",
                    "acciones": [
                      { "accion": "captura" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "10",
    "perfil": "SUPERVISOR_INVESTIGACION",
    "nombre": "Supervisor de Investigación",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "INVESTIGACION_ANTECEDENTES",
            "alias": "Investigación de Antecedentes",
            "subModulos": [
              {
                "nombre": "Turnado para Investigación",
                "ruta": "/investigacion-antecedentes/turnado",
                "icono": "bi bi-person-rolodex",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO_INVESTIGACION",
                    "rutaOpcion": "/investigacion-antecedentes/turnado",
                    "acciones": [
                      { "accion": "turnar" },
                    ]
                  }
                ]
              },
              {
                "nombre": "Captura Investigación",
                "ruta": "/investigacion-antecedentes/antecedentes-detail",
                "icono": "bi bi-pencil-square",
                "opciones": [
                  {
                    "nombreOpcion": "CAPTURA_INVESTIGACION",
                    "rutaOpcion": "/investigacion-antecedentes/antecedentes-detail",
                    "acciones": [
                      { "accion": "captura" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "11",
    "perfil": "INVESTIGADOR",
    "nombre": "Investigador",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "INVESTIGACION_ANTECEDENTES",
            "alias": "Investigación de Antecedentes",
            "subModulos": [
              {
                "nombre": "Captura Investigación",
                "ruta": "/investigacion-antecedentes/antecedentes-detail",
                "icono": "bi bi-pencil-square",
                "opciones": [
                  {
                    "nombreOpcion": "CAPTURA_INVESTIGACION",
                    "rutaOpcion": "/investigacion-antecedentes/antecedentes-detail",
                    "acciones": [
                      { "accion": "captura" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "12",
    "perfil": "SUPERVISOR_PROGRAMACION",
    "nombre": "Supervisor de Programación",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "PROGRAMACION",
            "alias": "Programación",
            "subModulos": [
              {
                "nombre": "Solicitud de Evaluación",
                "ruta": "/solicitud-evaluacion",
                "icono": "bi bi-file-earmark-person",
                "opciones": [
                  {
                    "nombreOpcion": "SOLICITUD_EVALUACION",
                    "rutaOpcion": "/solicitud-evaluacion/nueva-solicitud",
                    "acciones": [
                      { "accion": "agregar" },
                      { "accion": "programar" },
                      { "accion": "reprogramar" },
                      { "accion": "consultar" }
                    ]
                  }
                ]
              },
              { 
                "nombre": "Control de Asistencia",
                "ruta": "/control-asistencia",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "CONTROL_ASISTENCIA",
                    "rutaOpcion": "/control-asistencia",
                    "acciones": [
                      { "accion": "registro" },
                      { "accion": "validacion" }
                    ]
                  }                  
                 ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "13",
    "perfil": "EVALUADOR_MEDICO",
    "nombre": "Evaluador de Prueba Médica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Médica",
                "ruta": "/evaluacion/prueba/medica",
                "icono": "bi bi-heart",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "14",
    "perfil": "EVALUADOR_PSICOLOGICO",
    "nombre": "Evaluador de Prueba de Evaluación",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
             {
                "nombre": "Psicológica",
                "ruta": "/evaluacion/prueba/psicologica",
                "icono": "bi bi-pen",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "15",
    "perfil": "EVALUADOR_PSICOTECNICO",
    "nombre": "Evaluador de Prueba Psicotécnica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Psicotécnica",
                "ruta": "/evaluacion/prueba/psicotecnica",
                "icono": "bi bi-chat-dots",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluacion/turnado",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "16",
    "perfil": "EVALUADOR_SOCIOECONOMICO",
    "nombre": "Evaluador de Prueba Socioeconómica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Socioeconómica",
                "ruta": "/evaluacion/prueba/socioeconomica",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "17",
    "perfil": "EVALUADOR_TOXICOLOGICO",
    "nombre": "Evaluador de Prueba Toxicológica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Toxicológica",
                "ruta": "/evaluacion/prueba/toxicologica",
                "icono": "bi bi-capsule",
                "opciones": [
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "18",
    "perfil": "REVISOR_EVALUACION_TOXICOLOGICA",
    "nombre": "Revisor de Prueba Toxicológica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Toxicológica",
                "ruta": "/evaluacion/prueba/toxicologica",
                "icono": "bi bi-capsule",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "19",
    "perfil": "REVISOR_EVALUACION_MEDICA",
    "nombre": "Revisor de Prueba Médica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Médica",
                "ruta": "/evaluacion/prueba/medica",
                "icono": "bi bi-heart",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "20",
    "perfil": "REVISOR_EVALUACION_PSICOLOGICA",
    "nombre": "Revisor de Prueba Psicológica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Psicológica",
                "ruta": "/evaluacion/prueba/psicologica",
                "icono": "bi bi-pen",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "21",
    "perfil": "REVISOR_EVALUACION_PSICOTECNICA",
    "nombre": "Revisor de Prueba Psicotécnica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Psicotécnica",
                "ruta": "/evaluacion/prueba/psicotecnica",
                "icono": "bi bi-chat-dots",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluacion/turnado",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "22",
    "perfil": "REVISOR_EVALUACION_SOCIOECONOMICA",
    "nombre": "Revisor de Prueba Socioeconómica",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "EVALUACIONES",
            "alias": "Evaluaciones",
            "subModulos": [
              {
                "nombre": "Socioeconómica",
                "ruta": "/evaluacion/prueba/socioeconomica",
                "icono": "bi bi-clipboard2-check",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
                    ]
                  },
                  {
                    "nombreOpcion": "ALERTA_RIESGO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"},
                      { "accion": "supervision_cedula"}
                    ]
                  },
                  {
                    "nombreOpcion": "CONSULTAR_CEDULAS",
                    "rutaOpcion": "/",
                    "acciones": [
                      { "accion": "consultar_cedulas"}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "23",
    "perfil": "AUTORIZADOR_INTEGRACION",
    "nombre": "Autorizador de integración",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "INTEGRACION",
            "alias": "Integración",
            "subModulos": [
              {
                "nombre": "Reporte Integral",
                "ruta": "/reporte-integral",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/reporte-integral/validacion",
                    "acciones": [
                      { "accion": "elaboracion" },
                      { "accion": "revision" },
                      { "accion": "autorizacion" },
                      { "accion": "validacion" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Reimpresión de cédulas",
                "ruta": "/reimpresion-cedulas",
                "icono": "bi bi-patch-exclamation",
                "opciones": [
                  {
                    "nombreOpcion": "REIMPRESION_CEDULAS",
                    "rutaOpcion": "/reimpresion-cedulas",
                    "acciones": [
                      { "accion": "reimpresion" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Turnado para Integración",
                "ruta": "/turnado-integracion",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO_INTEGRACION",
                    "rutaOpcion": "/turnado-integracion",
                    "acciones": [
                      { "accion": "turnar" },
                      { "accion": "returnar" }
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_REVISION_INTEGRACION",
                    "rutaOpcion": "/turnado-revision-integracion",
                    "acciones": [
                      { "accion": "returnar" }
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_SUPERVISION_INTEGRACION",
                    "rutaOpcion": "/turnado-supervision-integracion",
                    "acciones": [
                      { "accion": "returnar" }
                    ]
                  },
                  {
                    "nombreOpcion": "TURNADO_VALIDACION_INTEGRACION",
                    "rutaOpcion": "/turnado-validacion-integracion",
                    "acciones": [
                      { "accion": "returnar" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "24",
    "perfil": "SUPERVISOR_INTEGRACION",
    "nombre": "Supervisor de Integración",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "INTEGRACION",
            "alias": "Integración",
            "subModulos": [
              {
                "nombre": "Reporte Integral",
                "ruta": "/reporte-integral",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/reporte-integral/validacion",
                    "acciones": [
                      { "accion": "elaboracion" },
                      { "accion": "revision" },
                      { "accion": "autorizacion" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Reimpresión de cédulas",
                "ruta": "/reimpresion-cedulas",
                "icono": "bi bi-patch-exclamation",
                "opciones": [
                  {
                    "nombreOpcion": "REIMPRESION_CEDULAS",
                    "rutaOpcion": "/reimpresion-cedulas",
                    "acciones": [
                      { "accion": "reimpresion" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Turnado para Integración",
                "ruta": "/turnado-integracion",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "TURNADO_INTEGRACION",
                    "rutaOpcion": "/turnado-integracion",
                    "acciones": [
                      { "accion": "turnar" },
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "25",
    "perfil": "INTEGRADOR",
    "nombre": "Integrador",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "INTEGRACION",
            "alias": "Integración",
            "subModulos": [
              {
                "nombre": "Reporte Integral",
                "ruta": "/reporte-integral",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/reporte-integral/validacion",
                    "acciones": [
                      { "accion": "elaboracion" }
                    ]
                  }
                ]
              },
              {
                "nombre": "Reimpresión de cédulas",
                "ruta": "/reimpresion-cedulas",
                "icono": "bi bi-patch-exclamation",
                "opciones": [
                  {
                    "nombreOpcion": "REIMPRESION_CEDULAS",
                    "rutaOpcion": "/reimpresion-cedulas",
                    "acciones": [
                      { "accion": "reimpresion" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  {
    "id": "26",
    "perfil": "NOTIFICADOR",
    "nombre": "Notificador",
    "permisos": [
      {
        "modulos": [
          {
            "modulo": "INTEGRACION",
            "alias": "Integración",
            "subModulos": [
              {
                "nombre": "Gestión de Notificación y Expediente",
                "ruta": "/notificacion-integracion",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "NOTIFICACION_INTEGRACION",
                    "rutaOpcion": "/notificacion-integracion",
                    "acciones": [
                      { "accion": "por_notificar" }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

          
]

  protected readonly http = inject(HttpClient);
  

  public getMenuByPerfil(perfil: string): any {
    return this.perfilMenus.find(m => m.perfil === perfil);
  }

  private pathService = 'api/v1/security';
  private apiUrlBase = `${environment.apiBackendUrl}/${environment.contextBackendUrl}/${this.pathService}`;

  public getPerfilUsuario(): Observable<ResponseListPerfilUsuarioModel> {
    const apiUrl = `${this.apiUrlBase}/perfil-usuario`;
    return this.http.get<PermisoResponse>(apiUrl, { observe: 'response' });
  }

}


