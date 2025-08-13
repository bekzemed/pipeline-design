import { IsNotEmpty, IsString } from 'class-validator';

export class DocumentPipelineDto {
  @IsNotEmpty()
  @IsString()
  text: string;
}
