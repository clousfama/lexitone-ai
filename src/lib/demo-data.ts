import type { Word } from './types';

export const DEMO_WORDS: Omit<Word, 'user_id' | 'created_at'>[] = [
  { id: '1', original_text: 'Data', translation: 'Dados', phonetic: '/ˈdætə/', mastery_score: 0, last_failed_at: null },
  { id: '2', original_text: 'Deception', translation: 'Engano/Fraude', phonetic: '/dɪˈsɛpʃən/', mastery_score: 0, last_failed_at: null },
  { id: '3', original_text: 'Pretend', translation: 'Fingir', phonetic: '/prɪˈtɛnd/', mastery_score: 0, last_failed_at: null },
  { id: '4', original_text: 'Push', translation: 'Empurrar', phonetic: '/pʊʃ/', mastery_score: 0, last_failed_at: null },
  { id: '5', original_text: 'Archive', translation: 'Arquivo', phonetic: '/ˈɑːrkaɪv/', mastery_score: 0, last_failed_at: null },
  { id: '6', original_text: 'Cache', translation: 'Cache (armazenamento)', phonetic: '/kæʃ/', mastery_score: 0, last_failed_at: null },
  { id: '7', original_text: 'Library', translation: 'Biblioteca', phonetic: '/ˈlaɪbrɛri/', mastery_score: 0, last_failed_at: null },
  { id: '8', original_text: 'Variable', translation: 'Variável', phonetic: '/ˈvɛriəbəl/', mastery_score: 0, last_failed_at: null },
  { id: '9', original_text: 'Resume', translation: 'Currículo/Continuar', phonetic: '/ˈrɛzʊmeɪ/', mastery_score: 0, last_failed_at: null },
  { id: '10', original_text: 'Actually', translation: 'Na verdade', phonetic: '/ˈæktʃuəli/', mastery_score: 0, last_failed_at: null },
  { id: '11', original_text: 'Recipe', translation: 'Receita', phonetic: '/ˈrɛsəpi/', mastery_score: 0, last_failed_at: null },
  { id: '12', original_text: 'Parents', translation: 'Pais (genitores)', phonetic: '/ˈpɛrənts/', mastery_score: 0, last_failed_at: null },
  { id: '13', original_text: 'Expertise', translation: 'Especialização', phonetic: '/ˌɛkspɜːrˈtiːz/', mastery_score: 0, last_failed_at: null },
  { id: '14', original_text: 'Policy', translation: 'Política/Regra', phonetic: '/ˈpɒlɪsi/', mastery_score: 0, last_failed_at: null },
  { id: '15', original_text: 'Collaboration', translation: 'Colaboração', phonetic: '/kəˌlæbəˈreɪʃən/', mastery_score: 0, last_failed_at: null },
  { id: '16', original_text: 'Intention', translation: 'Intenção', phonetic: '/ɪnˈtɛnʃən/', mastery_score: 0, last_failed_at: null },
  { id: '17', original_text: 'Embarrassed', translation: 'Envergonhado', phonetic: '/ɪmˈbærəst/', mastery_score: 0, last_failed_at: null },
  { id: '18', original_text: ' Eventually', translation: 'Eventualmente (finalmente)', phonetic: '/ɪˈvɛntʃuəli/', mastery_score: 0, last_failed_at: null },
  { id: '19', original_text: 'Provide', translation: 'Fornecer', phonetic: '/prəˈvaɪd/', mastery_score: 0, last_failed_at: null },
  { id: '20', original_text: 'Retrieve', translation: 'Recuperar', phonetic: '/rɪˈtriːv/', mastery_score: 0, last_failed_at: null },
];
