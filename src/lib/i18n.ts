import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome',
      room: 'Room',
      requestService: 'Request a Service',
      serviceType: 'Service Type',
      description: 'Description',
      preferredTime: 'Preferred Time',
      submit: 'Submit Request',
      activeRequests: 'Active Requests',
      completedRequests: 'Completed Requests',
      noRequests: 'No requests',
      status: {
        received: 'Received',
        inProgress: 'In Progress',
        onTheWay: 'On the Way',
        completed: 'Completed'
      }
    }
  },
  hi: {
    translation: {
      welcome: 'स्वागत है',
      room: 'कमरा',
      requestService: 'सेवा का अनुरोध करें',
      serviceType: 'सेवा का प्रकार',
      description: 'विवरण',
      preferredTime: 'पसंदीदा समय',
      submit: 'अनुरोध भेजें',
      activeRequests: 'सक्रिय अनुरोध',
      completedRequests: 'पूर्ण अनुरोध',
      noRequests: 'कोई अनुरोध नहीं',
      status: {
        received: 'प्राप्त हुआ',
        inProgress: 'प्रगति में',
        onTheWay: 'रास्ते में',
        completed: 'पूर्ण'
      }
    }
  },
  fr: {
    translation: {
      welcome: 'Bienvenue',
      room: 'Chambre',
      requestService: 'Demander un Service',
      serviceType: 'Type de Service',
      description: 'Description',
      preferredTime: 'Heure Préférée',
      submit: 'Envoyer la Demande',
      activeRequests: 'Demandes Actives',
      completedRequests: 'Demandes Terminées',
      noRequests: 'Aucune demande',
      status: {
        received: 'Reçue',
        inProgress: 'En Cours',
        onTheWay: 'En Route',
        completed: 'Terminée'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;