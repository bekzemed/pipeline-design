import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DocumentPipelineDto } from 'src/dto/document-pipeline.dto';
import { Status } from 'src/enums/status.enum';

import { PipelineStep } from 'src/interface/pipeline-state.interface';
import { PipelineStateDocument } from 'src/models/pipeline-state.model';

@Injectable()
export class PipelineEngineService {
  constructor(
    @InjectModel(PipelineStateDocument.name)
    private pipelineModel: Model<PipelineStateDocument>,
  ) {}

  async runPipeline(
    type: string,
    steps: PipelineStep[],
    initialInput: DocumentPipelineDto,
  ): Promise<PipelineStateDocument> {
    const pipeline = await this.pipelineModel.create({
      type,
      status: Status.RUNNING,
      steps: steps.map((step) => ({
        name: step.name,
        status: Status.PENDING,
        attempts: 0,
      })),
    });

    let currentInput = initialInput;

    for (const [i, step] of steps.entries()) {
      const stepState = pipeline.steps[i];

      await this.pipelineModel.updateOne(
        { _id: pipeline._id },
        {
          $set: {
            [`steps.${i}.status`]: Status.RUNNING,
            [`steps.${i}.input`]: currentInput,
            [`steps.${i}.attempts`]: (stepState.attempts || 0) + 1,
            status: Status.RUNNING,
          },
        },
      );

      try {
        const output = await step.execute(currentInput);

        await this.pipelineModel.updateOne(
          { _id: pipeline._id },
          {
            $set: {
              [`steps.${i}.status`]: Status.SUCCESS,
              [`steps.${i}.output`]: output,
            },
          },
        );

        currentInput = output;
      } catch (error) {
        await this.pipelineModel.updateOne(
          { _id: pipeline._id },
          {
            $set: {
              [`steps.${i}.status`]: Status.FAILED,
              [`steps.${i}.error`]: error.message,
              status: Status.FAILED,
            },
          },
        );

        throw new Error(error.message);
      }
    }

    await this.pipelineModel.updateOne(
      { _id: pipeline._id },
      { $set: { status: Status.COMPLETED } },
    );

    return this.pipelineModel.findById(pipeline._id);
  }
}
