// Declare module so TS knows about it
declare module "cornerstone-wado-image-loader" {
  import * as cornerstone from "cornerstone-core";
  import * as dicomParser from "dicom-parser";

  export const external: {
    cornerstone: typeof cornerstone;
    dicomParser: typeof dicomParser;
  };

  export function configure(options: any): void;
}
