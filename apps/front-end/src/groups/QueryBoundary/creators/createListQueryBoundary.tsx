import type { QueryBoundaryDataMapProps } from "@alextheman/components/QueryBoundary";
import type { JSX } from "react";

import type { LexiconQueryBoundaryComponentsBase } from "src/groups/QueryBoundary/creators/createBaseQueryBoundary";
import type { QueryBoundaryDataRowsMapProps } from "src/groups/QueryBoundary/QueryBoundaryDataRowsMap";

import createBaseQueryBoundary from "src/groups/QueryBoundary/creators/createBaseQueryBoundary";
import QueryBoundaryDataMap from "src/groups/QueryBoundary/QueryBoundaryDataMap";
import QueryBoundaryDataRowsMap from "src/groups/QueryBoundary/QueryBoundaryDataRowsMap";

export interface LexiconQueryBoundaryComponentsList<
  ItemType,
> extends LexiconQueryBoundaryComponentsBase<Array<ItemType>> {
  DataMap: (props: QueryBoundaryDataMapProps<ItemType>) => JSX.Element;
  DataRowsMap: (props: QueryBoundaryDataRowsMapProps<ItemType>) => JSX.Element;
}

function createListQueryBoundary<ItemType>(): LexiconQueryBoundaryComponentsList<ItemType> {
  const baseComponents = createBaseQueryBoundary();

  return {
    ...baseComponents,
    DataMap: ({
      dataParser,
      itemParser,
      undefinedFallback,
      nullFallback,
      nullableFallback,
      ...props
    }) => {
      if (dataParser !== undefined) {
        if (nullableFallback !== undefined) {
          return (
            <QueryBoundaryDataMap
              {...props}
              nullableFallback={nullableFallback}
              dataParser={dataParser}
            />
          );
        }
        if (undefinedFallback !== undefined || nullFallback !== undefined) {
          return (
            <QueryBoundaryDataMap
              {...props}
              undefinedFallback={undefinedFallback}
              nullFallback={nullFallback}
              dataParser={dataParser}
            />
          );
        }
        return <QueryBoundaryDataMap {...props} dataParser={dataParser} />;
      }

      if (itemParser !== undefined) {
        if (nullableFallback !== undefined) {
          return (
            <QueryBoundaryDataMap
              {...props}
              nullableFallback={nullableFallback}
              itemParser={itemParser}
            />
          );
        }
        if (undefinedFallback !== undefined || nullFallback !== undefined) {
          return (
            <QueryBoundaryDataMap
              {...props}
              undefinedFallback={undefinedFallback}
              nullFallback={nullFallback}
              itemParser={itemParser}
            />
          );
        }
        return <QueryBoundaryDataMap {...props} itemParser={itemParser} />;
      }

      if (nullableFallback !== undefined) {
        return <QueryBoundaryDataMap {...props} nullableFallback={nullableFallback} />;
      }
      if (undefinedFallback !== undefined || nullFallback !== undefined) {
        return (
          <QueryBoundaryDataMap
            {...props}
            undefinedFallback={undefinedFallback}
            nullFallback={nullFallback}
          />
        );
      }
      return <QueryBoundaryDataMap {...props} />;
    },
    DataRowsMap: ({ undefinedFallback, nullFallback, nullableFallback, ...props }) => {
      if (nullableFallback !== undefined) {
        return <QueryBoundaryDataRowsMap {...props} nullableFallback={nullableFallback} />;
      }
      if (undefinedFallback !== undefined || nullFallback !== undefined) {
        return (
          <QueryBoundaryDataRowsMap
            {...props}
            undefinedFallback={undefinedFallback}
            nullFallback={nullFallback}
          />
        );
      }
      return <QueryBoundaryDataRowsMap {...props} />;
    },
  };
}

export default createListQueryBoundary;
