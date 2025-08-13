import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { Status } from 'src/enums/status.enum';
import { Steps } from 'src/enums/steps.enum';

@Schema({ collection: 'pipeline_states', timestamps: true })
export class PipelineStateDocument {
  @Prop({ required: true })
  type: string;

  @Prop({ type: String, enum: Status, default: Status.PENDING })
  status: Status;

  @Prop({ type: Array })
  steps: Array<{
    name: Steps;
    status: Status;
    attempts: number;
    input: any;
    output: any;
    error: string | null;
  }>;
}

const PipelineStateSchema = SchemaFactory.createForClass(PipelineStateDocument);
export { PipelineStateSchema };
