import { Steps } from 'src/enums/steps.enum';
import { PipelineStep } from 'src/interface/pipeline-state.interface';

export class ReportGenerationStep implements PipelineStep {
  name = Steps.REPORT_GENERATION;

  async execute(input: any): Promise<any> {
    const { category, keywords } = input;

    const report = {
      summary: `Category: ${category}, Keywords: ${keywords.join(', ')}`,
      metadata: {
        generatedAt: new Date().toISOString(),
        totalKeywords: keywords.length,
      },
    };

    return { ...input, report };
  }
}
