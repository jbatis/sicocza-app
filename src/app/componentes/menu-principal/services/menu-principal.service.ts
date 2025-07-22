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
    "perfil": "AUTORIZADOR_EVALUACION",
    "nombre": "Autorizador de Evaluación",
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
                  }
                ]
              },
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
                  }
                ]
              },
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
                  }
                ]
              },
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
                  }
                ]
              },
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
    "id": "3",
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
                "nombre": "Integración",
                "ruta": "/integracion",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/integracion/validacion",
                    "acciones": [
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
    "id": "4",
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
                "nombre": "Integración",
                "ruta": "/integracion",
                "icono": "bi bi-puzzle",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/integracion/validacion",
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
                "ruta": "/integracion/reimpresion-cedulas",
                "icono": "bi bi-file-earmark-pdf",
                "opciones": [
                  {
                    "nombreOpcion": "VALIDACION_INTEGRACION",
                    "rutaOpcion": "/integracion/validacion",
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
    "id": "5",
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
    "id": "6",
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
    "id": "7",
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
    "id": "8",
    "perfil": "SUPERVISOR_EVALUACION",
    "nombre": "Supervisor de Evaluación",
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
                      { "accion": "turnar"}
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
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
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
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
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
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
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
                    "nombreOpcion": "TURNADO",
                    "rutaOpcion": "/evaluaciones/turnado/turnar",
                    "acciones": [
                      { "accion": "turnar"}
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
    "id": "10",
    "perfil": "EVALUADOR_PRUEBA_EVALUACION",
    "nombre": "Evaluador de Prueba de Evaluación",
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
    "id": "11",
    "perfil": "REVISOR_PRUEBA_EVALUACION",
    "nombre": "Revisor de Prueba de Evaluación",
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
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"}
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
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"}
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
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"}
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
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"}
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
                      { "accion": "captura_alerta"},
                      { "accion": "captura_cedula"},
                      { "accion": "revision_cedula"}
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
    "id": "12",
    "perfil": "AUTORIZADOR_PRUEBA_EVALUACION",
    "nombre": "Autorizador de Prueba de Evaluación",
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
  }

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


