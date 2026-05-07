/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, ExerciseType } from './types';

export const DATE_VOCAB_LESSON: Lesson = {
  id: 'date-vocab',
  title: 'Ամսաթվեր (Բառապաշար)',
  description: 'Սովորիր օրերը և ամիսները:',
  progress: 0,
  exercises: [
    { id: 'd1', type: ExerciseType.MULTIPLE_CHOICE, question: 'Ամսաթիվ', options: ['la fecha', 'el día', 'el mes'], answer: 'la fecha' },
    { id: 'd2', type: ExerciseType.MULTIPLE_CHOICE, question: 'Այսօր', options: ['hoy', 'mañana', 'ayer'], answer: 'hoy' },
    { id: 'd3', type: ExerciseType.MULTIPLE_CHOICE, question: 'Մայիս', options: ['mayo', 'marzo', 'abril'], answer: 'mayo' },
    { id: 'd4', type: ExerciseType.MULTIPLE_CHOICE, question: 'Հունվարի 1', options: ['el primero de enero', 'el uno de enero', 'el uno de febrero'], answer: 'el primero de enero' },
    { id: 'd5', type: ExerciseType.MULTIPLE_CHOICE, question: 'Տարի', options: ['el año', 'el día', 'la semana'], answer: 'el año' },
  ]
};

export const DATE_SENTENCES_LESSON: Lesson = {
  id: 'date-sentences',
  title: 'Ամսաթվեր (Կիրառում)',
  description: 'Կազմիր նախադասություններ ամսաթվով:',
  progress: 0,
  exercises: [
    { id: 'ds1', type: ExerciseType.SENTENCE_BUILDER, question: 'Այսօր մայիսի 5-ն է:', options: ['Hoy', 'es', 'el', '5', 'de', 'mayo'], answer: 'Hoy es el 5 de mayo' },
    { id: 'ds2', type: ExerciseType.SENTENCE_BUILDER, question: 'Այսօր հունվարի 1-ն է:', options: ['Hoy', 'es', 'el', 'primero', 'de', 'enero'], answer: 'Hoy es el primero de enero' },
    { id: 'ds3', type: ExerciseType.SENTENCE_BUILDER, question: 'Վաղը հունիսի 10-ն է:', options: ['Mañana', 'es', 'el', '10', 'de', 'junio'], answer: 'Mañana es el 10 de junio' },
    { id: 'ds4', type: ExerciseType.SENTENCE_BUILDER, question: 'Ի՞նչ օր է այսօր:', options: ['¿Qué', 'fecha', 'es', 'hoy?'], answer: '¿Qué fecha es hoy?' },
    { id: 'ds5', type: ExerciseType.SENTENCE_BUILDER, question: '2024 թվականն է:', options: ['Es', 'el', 'año', '2024'], answer: 'Es el year 2024' },
  ]
};
