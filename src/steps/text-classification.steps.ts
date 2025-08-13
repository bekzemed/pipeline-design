import { ClassificationCategory } from 'src/enums/classification-category.enum';
import { Steps } from 'src/enums/steps.enum';
import { PipelineStep } from 'src/interface/pipeline-state.interface';
// import { TextClassificationRto } from 'src/rto/text-classification.rto';

export class TextClassificationStep implements PipelineStep {
  name = Steps.TEXT_CLASSIFICATION;

  async execute(input: any): Promise<any> {
    const text = input.text;
    let category: ClassificationCategory;
    const confidence = Math.random() * 0.5 + 0.5;

    if (/finance|management|business/i.test(text)) {
      category = ClassificationCategory.BUSINESS;
    } else if (/code|programming|technical/i.test(text)) {
      category = ClassificationCategory.TECHNICAL;
    } else {
      category = ClassificationCategory.GENERAL;
    }

    // here we can use the rto created
    // return TextClassificationRto.fromClassfication(text, category, confidence);
    return { ...input, category, confidence };
  }
}
