import React, { useState } from 'react';
import { Users, Building2, MapPin, GraduationCap, User, BookOpen, BarChart3, Settings, UserCheck, Award, Download, Eye, Plus, CheckCircle } from 'lucide-react';

const SENAPlatformRoles = () => {
  const [selectedRole, setSelectedRole] = useState('macroregion');
  
  const roles = {
    macroregion: {
      title: 'Macrorregión',
      icon: <MapPin className="w-6 h-6" />,
      color: 'bg-purple-500',
      description: 'Nivel estratégico nacional - Supervisión de múltiples ciudades',
      functionalities: [
        { icon: <BarChart3 className="w-5 h-5" />, text: 'Consultar consolidado de cursos por ciudad', detail: 'Dashboard con métricas agregadas de todas las ciudades' },
        { icon: <Eye className="w-5 h-5" />, text: 'Ver estadísticas generales', detail: 'Reportes de matrícula, finalización y certificación' },
        { icon: <Building2 className="w-5 h-5" />, text: 'Supervisar rendimiento por ciudades', detail: 'Comparativas y análisis de desempeño regional' },
        { icon: <Settings className="w-5 h-5" />, text: 'Configurar políticas nacionales', detail: 'Establecer lineamientos y estándares generales' }
      ],
      mockInterface: {
        title: 'Dashboard Macrorregión - Región Andina',
        content: [
          { label: 'Ciudades bajo supervisión', value: '8 ciudades' },
          { label: 'Total sedes activas', value: '45 sedes' },
          { label: 'Cursos activos totales', value: '234 cursos' },
          { label: 'Aprendices matriculados', value: '12,847' }
        ]
      }
    },
    ciudad: {
      title: 'Ciudad',
      icon: <Building2 className="w-6 h-6" />,
      color: 'bg-blue-500',
      description: 'Coordinación municipal - Gestión de sedes locales',
      functionalities: [
        { icon: <Eye className="w-5 h-5" />, text: 'Ver estado de sedes asociadas', detail: 'Monitor de actividad y capacidad de cada sede' },
        { icon: <BarChart3 className="w-5 h-5" />, text: 'Consolidar reportes de sedes', detail: 'Agregación de datos para reportar a macrorregión' },
        { icon: <Users className="w-5 h-5" />, text: 'Supervisar coordinadores de sede', detail: 'Seguimiento al desempeño de cada sede' },
        { icon: <Settings className="w-5 h-5" />, text: 'Asignar recursos entre sedes', detail: 'Distribución optimizada según demanda' }
      ],
      mockInterface: {
        title: 'Panel Ciudad - Bogotá D.C.',
        content: [
          { label: 'Sedes bajo coordinación', value: '12 sedes' },
          { label: 'Instructores activos', value: '89 instructores' },
          { label: 'Cursos en ejecución', value: '67 cursos' },
          { label: 'Ocupación promedio', value: '78%' }
        ]
      }
    },
    sede: {
      title: 'Sede',
      icon: <Building2 className="w-6 h-6" />,
      color: 'bg-green-500',
      description: 'Gestión operativa local - Administración de cursos e instructores',
      functionalities: [
        { icon: <Plus className="w-5 h-5" />, text: 'Crear y activar cursos', detail: 'Programación de nueva oferta formativa' },
        { icon: <UserCheck className="w-5 h-5" />, text: 'Asignar instructores a cursos', detail: 'Gestión de recursos humanos especializados' },
        { icon: <Eye className="w-5 h-5" />, text: 'Supervisar desarrollo de cursos', detail: 'Seguimiento a progreso y calidad' },
        { icon: <BarChart3 className="w-5 h-5" />, text: 'Generar reportes operativos', detail: 'Estadísticas para coordinación ciudad' }
      ],
      mockInterface: {
        title: 'Administración Sede - SENA Chapinero',
        content: [
          { label: 'Cursos activos', value: '8 cursos' },
          { label: 'Instructores asignados', value: '12 instructores' },
          { label: 'Aprendices matriculados', value: '245 aprendices' },
          { label: 'Capacidad disponible', value: '23%' }
        ]
      }
    },
    instructor: {
      title: 'Instructor',
      icon: <GraduationCap className="w-6 h-6" />,
      color: 'bg-orange-500',
      description: 'Facilitador pedagógico - Gestión directa del proceso formativo',
      functionalities: [
        { icon: <UserCheck className="w-5 h-5" />, text: 'Matricular aprendices', detail: 'Registro y validación de requisitos de ingreso' },
        { icon: <BookOpen className="w-5 h-5" />, text: 'Desarrollar contenido del curso', detail: 'Impartir formación según plan curricular' },
        { icon: <CheckCircle className="w-5 h-5" />, text: 'Evaluar aprendices', detail: 'Aplicar instrumentos de evaluación continua' },
        { icon: <Award className="w-5 h-5" />, text: 'Certificar aprendices', detail: 'Validar competencias y emitir certificaciones' }
      ],
      mockInterface: {
        title: 'Panel Instructor - Desarrollo Web Frontend',
        content: [
          { label: 'Curso asignado', value: 'Desarrollo Web Frontend' },
          { label: 'Aprendices matriculados', value: '28 aprendices' },
          { label: 'Progreso promedio', value: '65%' },
          { label: 'Próxima evaluación', value: 'En 3 días' }
        ]
      }
    },
    aprendiz: {
      title: 'Aprendiz',
      icon: <User className="w-6 h-6" />,
      color: 'bg-teal-500',
      description: 'Beneficiario final - Participante del proceso formativo',
      functionalities: [
        { icon: <Plus className="w-5 h-5" />, text: 'Preinscribirse a cursos', detail: 'Registro inicial y solicitud de cupo' },
        { icon: <Eye className="w-5 h-5" />, text: 'Consultar estados', detail: 'Seguimiento a proceso de matrícula y avances' },
        { icon: <BookOpen className="w-5 h-5" />, text: 'Acceder a contenidos', detail: 'Material didáctico y recursos de aprendizaje' },
        { icon: <Download className="w-5 h-5" />, text: 'Descargar certificados', detail: 'Obtener certificación al completar curso' }
      ],
      mockInterface: {
        title: 'Mi Portal - Juan Pérez',
        content: [
          { label: 'Curso actual', value: 'Desarrollo Web Frontend' },
          { label: 'Progreso del curso', value: '65% completado' },
          { label: 'Próxima actividad', value: 'Evaluación Módulo 3' },
          { label: 'Certificados obtenidos', value: '2 certificados' }
        ]
      }
    }
  };

  const hierarchy = [
    { id: 'macroregion', title: 'Macrorregión', level: 1 },
    { id: 'ciudad', title: 'Ciudad', level: 2 },
    { id: 'sede', title: 'Sede', level: 3 },
    { id: 'instructor', title: 'Instructor', level: 4 },
    { id: 'aprendiz', title: 'Aprendiz', level: 4 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Plataforma SENA - Gestión de Cursos Complementarios
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Sistema jerárquico nacional para la administración integral de formación complementaria
          </p>
        </div>

        {/* Hierarchy Visualization */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            Estructura Jerárquica del Sistema
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {hierarchy.map((item, index) => (
              <div key={item.id} className="flex items-center">
                <button
                  onClick={() => setSelectedRole(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedRole === item.id
                      ? roles[item.id].color + ' text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {roles[item.id].icon}
                    {item.title}
                  </div>
                </button>
                {index < hierarchy.length - 1 && item.level < hierarchy[index + 1]?.level && (
                  <div className="mx-2 text-gray-400">→</div>
                )}
                {index === 3 && (
                  <div className="mx-2 text-gray-400">→</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Role Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Role Information */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-lg ${roles[selectedRole].color} text-white`}>
                {roles[selectedRole].icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {roles[selectedRole].title}
                </h3>
                <p className="text-gray-600">{roles[selectedRole].description}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-800 border-b pb-2">
                Funcionalidades Principales
              </h4>
              {roles[selectedRole].functionalities.map((func, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`p-2 rounded ${roles[selectedRole].color} text-white`}>
                    {func.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{func.text}</p>
                    <p className="text-sm text-gray-600 mt-1">{func.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mock Interface */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h4 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">
              Vista de Interfaz Simulada
            </h4>
            
            <div className="bg-gray-50 rounded-lg p-4 border-2 border-dashed border-gray-300">
              <div className={`${roles[selectedRole].color} text-white px-3 py-2 rounded-t-lg mb-4`}>
                <h5 className="font-semibold">{roles[selectedRole].mockInterface.title}</h5>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {roles[selectedRole].mockInterface.content.map((item, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg border">
                    <p className="text-sm text-gray-600">{item.label}</p>
                    <p className="text-lg font-semibold text-gray-800">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 <strong>Nota:</strong> Esta es una representación visual de cómo se vería 
                la interfaz específica para el rol de {roles[selectedRole].title.toLowerCase()}.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Flujo de Información en el Sistema
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-lg mb-3">
                <MapPin className="w-8 h-8 text-purple-600 mx-auto" />
              </div>
              <h4 className="font-semibold text-gray-800">Nivel Estratégico</h4>
              <p className="text-sm text-gray-600">
                Macrorregiones supervisan y consolidan información de múltiples ciudades
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-lg mb-3">
                <Building2 className="w-8 h-8 text-blue-600 mx-auto" />
              </div>
              <h4 className="font-semibold text-gray-800">Nivel Táctico</h4>
              <p className="text-sm text-gray-600">
                Ciudades y sedes coordinan recursos y supervisan operaciones
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-lg mb-3">
                <Users className="w-8 h-8 text-green-600 mx-auto" />
              </div>
              <h4 className="font-semibold text-gray-800">Nivel Operativo</h4>
              <p className="text-sm text-gray-600">
                Instructores y aprendices ejecutan el proceso formativo directo
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SENAPlatformRoles;