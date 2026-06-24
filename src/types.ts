export interface TimelineSectionData {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  descriptionLines: string[];
  videoUrl: string;
}

export interface PizzaTopping {
  id: string;
  name: string;
  price: number;
  category: 'sauce' | 'cheese' | 'meat' | 'veg' | 'finishing';
  icon: string;
}
