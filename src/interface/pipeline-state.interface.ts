import { Steps } from 'src/enums/steps.enum';

export interface PipelineStep {
  name: Steps;
  execute(input: any): Promise<any>;
}
