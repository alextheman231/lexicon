import type { DefaultQueryBoundaryComponentsBase } from "@alextheman/components/QueryBoundary";
import type { JSX } from "react";

import type { QueryBoundaryErrorProps } from "src/groups/QueryBoundary/QueryBoundaryError";

import { createBaseQueryBoundary as createAlexBaseQueryBoundary } from "@alextheman/components/QueryBoundary";

import QueryBoundaryError from "src/groups/QueryBoundary/QueryBoundaryError";

export interface LexiconQueryBoundaryComponentsBase<DataType> extends Omit<
  DefaultQueryBoundaryComponentsBase<DataType>,
  "Error" | "Fallback"
> {
  Error: (props: QueryBoundaryErrorProps) => JSX.Element;
}

function createBaseQueryBoundary<DataType>(): LexiconQueryBoundaryComponentsBase<DataType> {
  const baseComponents = createAlexBaseQueryBoundary<DataType>();

  return {
    ...baseComponents,
    Error: ({ children, codeErrorMap, errorFunction, ...props }) => {
      if (children !== undefined) {
        return <QueryBoundaryError {...props}>{children}</QueryBoundaryError>;
      }
      if (codeErrorMap !== undefined || errorFunction !== undefined) {
        return (
          <QueryBoundaryError
            {...props}
            codeErrorMap={codeErrorMap}
            errorFunction={errorFunction}
          />
        );
      }
      return <QueryBoundaryError {...props} />;
    },
  };
}

export default createBaseQueryBoundary;
