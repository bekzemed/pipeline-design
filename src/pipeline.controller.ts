import { Body, Controller, Post } from '@nestjs/common';
import { DocumentPipelineService } from './services/document-pipeline.service';
import { DocumentPipelineDto } from './dto/document-pipeline.dto';

@Controller('pipelines')
export class PipelinesController {
  constructor(private readonly docPipelineService: DocumentPipelineService) {}

  @Post('documents')
  async startDocumentPipeline(@Body() body: DocumentPipelineDto) {
    return this.docPipelineService.runPipeline(body);
  }
}
