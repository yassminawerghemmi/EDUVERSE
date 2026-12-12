export interface Question { text: string; options: string[]; answer: number; }
export interface Quiz { id: number; topicId: number; questions: Question[]; }
