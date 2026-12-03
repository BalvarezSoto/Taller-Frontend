import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext.jsx';
import HomeView from '../components/HomeView.jsx';

/**
 * Datos de identificación de los integrantes del grupo.
 * Reemplazar los placeholders de Rol USM y Correo antes de la entrega final.
 */
const TEAM_MEMBERS = [
  {
    fullName: 'Bastián Antonio Álvarez Soto',
    initials: 'BA',
    roleLabel: 'Integrante · Desarrollo Frontend & BFF',
    rolUsm: '[REEMPLAZAR_ROL_USM]',
    email: '[REEMPLAZAR_CORREO]@usm.cl',
  },
  {
    fullName: 'Eduardo Alfonso Guerra Lobo',
    initials: 'EG',
    roleLabel: 'Integrante · Desarrollo Frontend & BFF',
    rolUsm: '[REEMPLAZAR_ROL_USM]',
    email: '[REEMPLAZAR_CORREO]@usm.cl',
  },
];

const ARCHITECTURE_LAYERS = [
  {
    icon: 'public',
    title: '1. API Pública Nacional (Boostr)',
    description:
      'Fuente externa oficial (api.boostr.cl/holidays.json) con el catálogo anual de feriados civiles, religiosos e irrenunciables de Chile.',
  },
  {
    icon: 'hub',
    title: '2. Capa BFF (NestJS + Axios)',
    description:
      'Orquestador intermedio que desacopla al cliente web, exponiendo /api/holidays con tipado estricto entre DTO Externo y DTO Cliente.',
  },
  {
    icon: 'storage',
    title: '3. Mapper Puro + Dayjs',
    description:
      'Transforma fechas al formato chileno, calcula días restantes, detecta fines de semana largos (lunes/viernes) y vincula leyes asociadas.',
  },
  {
    icon: 'shield',
    title: '4. Resiliencia & Context API',
    description:
      'Ante caídas o timeouts del servicio externo, el BFF responde con datos de Fallback estructurados consumidos globalmente mediante React Context.',
  },
];

export default function HomeContainer() {
  const navigate = useNavigate();
  const { summary, isFallback, loading } = useData();

  const handleGoToImplementation = () => {
    navigate('/implementacion');
  };

  return (
    <HomeView
      teamMembers={TEAM_MEMBERS}
      architectureLayers={ARCHITECTURE_LAYERS}
      summary={summary}
      isFallback={isFallback}
      loading={loading}
      onGoToImplementation={handleGoToImplementation}
    />
  );
}
