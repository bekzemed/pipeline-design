import { Injectable } from '@nestjs/common';
import { PipelineEngineService } from './pipeline-engine.service';
import { TextClassificationStep } from 'src/steps/text-classification.steps';
import { KeywordExtractionStep } from 'src/steps/keyword-extraction.steps';
import { ReportGenerationStep } from 'src/steps/report-generation.step';
import { DocumentPipelineDto } from 'src/dto/document-pipeline.dto';
import { PipelineStateDocument } from 'src/models/pipeline-state.model';

@Injectable()
export class DocumentPipelineService {
  constructor(private readonly engine: PipelineEngineService) {}

  async runPipeline(body: DocumentPipelineDto): Promise<PipelineStateDocument> {
    const steps = [
      new TextClassificationStep(),
      new KeywordExtractionStep(),
      new ReportGenerationStep(),
    ];

    return this.engine.runPipeline('document-processing', steps, body);
  }

  async retryMechanism(body: DocumentPipelineDto, id: string) {
    const steps = [new KeywordExtractionStep(), new ReportGenerationStep()];

    // query the pipeline using the id
    // get the last sucessful pipeline
    // pass the output to the runPipeline function

    return this.engine.runPipeline('document-processing', steps, body);
  }
}
