import { ClassificationCategory } from 'src/enums/classification-category.enum';

export class TextClassificationRto {
  constructor(
    public text: string,
    public category: ClassificationCategory,
    public confidence: number,
  ) {}

  static fromClassfication(
    text: string,
    category: ClassificationCategory,
    confidence: number,
  ): TextClassificationRto {
    return new TextClassificationRto(text, category, confidence);
  }
}
