import { ClassificationCategory } from 'src/enums/classification-category.enum';
import { Steps } from 'src/enums/steps.enum';
import { PipelineStep } from 'src/interface/pipeline-state.interface';

export class KeywordExtractionStep implements PipelineStep {
  name = Steps.KEYWORD_EXTRACTION;

  async execute(input: any): Promise<any> {
    const { category, text } = input;
    let keywords: string[] = [];

    if (category === ClassificationCategory.BUSINESS) {
      keywords = text.match(/\b(finance|revenue|profit|management)\b/gi) || [];
    } else if (category === ClassificationCategory.TECHNICAL) {
      keywords = text.match(/\b(code|API|algorithm|database)\b/gi) || [];
    } else {
      keywords = text.match(/\b\w+\b/g) || [];
    }

    return { ...input, keywords };
  }
}
