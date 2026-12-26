import type { QueryBoundaryDataProps } from "@alextheman/components/QueryBoundary";
import type { JSX } from "react";

import type { LexiconQueryBoundaryComponentsBase } from "src/groups/QueryBoundary/creators/createBaseQueryBoundary";

import { createItemQueryBoundary as createAlexItemQueryBoundary } from "@alextheman/components/QueryBoundary";
import Skeleton from "@mui/material/Skeleton";

import createBaseQueryBoundary from "src/groups/QueryBoundary/creators/createBaseQueryBoundary";

export interface LexiconQueryBoundaryComponentsItem<
  DataType,
> extends LexiconQueryBoundaryComponentsBase<DataType> {
  Data: (props: QueryBoundaryDataProps<DataType>) => JSX.Element;
}

function createItemQueryBoundary<DataType>(): LexiconQueryBoundaryComponentsItem<DataType> {
  const baseComponents = createBaseQueryBoundary<DataType>();
  const { Data } = createAlexItemQueryBoundary<DataType>();

  return {
    ...baseComponents,
    Data: ({ loadingFallback, ...props }) => {
      return <Data loadingFallback={loadingFallback ?? <Skeleton />} {...props} />;
    },
  };
}

export default createItemQueryBoundary;
