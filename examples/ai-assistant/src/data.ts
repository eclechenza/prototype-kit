// Тексты и данные из макета «ИИ-ассистент» (Figma mcFEmm4ViuLxORogX3Id2T, раздел TO BE).
export const navTitleStart = 'Kolesa AI – Подбор авто'
export const quickPrompts = ['Седан до 7 млн ₸ для семьи', 'Сравнить Camry и Sonata', 'Нормальная ли цена?']
export const cities = ['Алматы', 'Астана', 'Шымкент', 'Каранганда', 'Актобе', 'Актау', 'Атырау', 'Уральск']
export const clarifyText = 'Учту: седан для семьи, до 7 млн ₸.\nВ каком городе ищете?'

export interface CarResult { model: string; text: string; price: string; count: string; hue: number }
export const results: CarResult[] = [
  { model: 'Toyota Camry', text: 'Владельцы часто хвалят комфорт, простор и надёжность; среди минусов упоминают расход топлива и шумоизоляцию.', price: '4 200 000 – 7 850 000 ₸', count: '842 объявления', hue: 210 },
  { model: 'Hyundai Sonata', text: 'Владельцы часто хвалят салон, оснащение и управляемость; среди минусов упоминают подвеску и расход топлива.', price: '3 450 000 – 6 100 000 ₸', count: '1 056 объявлений', hue: 30 },
  { model: 'Toyota Corolla', text: 'Владельцы часто хвалят надёжность, экономичность и простор; среди минусов упоминают шумоизоляцию и подвеску.', price: '2 850 000 – 5 400 000 ₸', count: '1 294 объявления', hue: 0 },
]
export const followUps = ['Подписаться на поиск', 'Ещё варианты', 'Оценить ответ']
