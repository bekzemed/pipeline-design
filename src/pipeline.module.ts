import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { PipelinesController } from './pipeline.controller';
import { PipelineEngineService } from './services/pipeline-engine.service';
import { DocumentPipelineService } from './services/document-pipeline.service';
import {
  PipelineStateDocument,
  PipelineStateSchema,
} from './models/pipeline-state.model';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGO_URL),
    MongooseModule.forFeature([
      { name: PipelineStateDocument.name, schema: PipelineStateSchema },
    ]),
  ],
  controllers: [PipelinesController],
  providers: [PipelineEngineService, DocumentPipelineService],
})
export class PipelineModule {}
