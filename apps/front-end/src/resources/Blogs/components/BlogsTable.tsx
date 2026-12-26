import type { BlogSummary } from "@lexicon/models";
import type { ReactNode } from "react";

import type { PaginationComponents } from "src/groups/pagination";
import type { LexiconQueryBoundaryComponentsList } from "src/groups/QueryBoundary/creators/createListQueryBoundary";

import { InternalLink } from "@alextheman/components/routing";
import { formatDateAndTime } from "@alextheman/utility";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

import { useAuth } from "src/AuthContextProvider";
import BlogDropdown from "src/resources/Blogs/components/BlogDropdown";
import UserLink from "src/resources/Users/components/UserLink";

interface BlogsTableProps {
  PaginationGroup: PaginationComponents<BlogSummary>;
  QueryBoundary: LexiconQueryBoundaryComponentsList<BlogSummary>;
  totalRecordCount?: number;
  includeAuthor?: boolean;
  dateColumn?: "publishedAt" | "updatedAt";
  cardContent?: ReactNode;
}

function BlogsTable({
  PaginationGroup,
  QueryBoundary,
  totalRecordCount,
  includeAuthor,
  dateColumn = "publishedAt",
  cardContent,
}: BlogsTableProps) {
  const { currentUser } = useAuth();
  return (
    <Card>
      {cardContent ? (
        <>
          <CardContent>{cardContent}</CardContent>
          <Divider />
        </>
      ) : null}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <PaginationGroup.TableSortLabel columnName="title">
                  Title
                </PaginationGroup.TableSortLabel>
              </TableCell>
              {includeAuthor ? <TableCell>Author</TableCell> : null}
              <TableCell>
                <PaginationGroup.TableSortLabel columnName={dateColumn}>
                  {dateColumn === "publishedAt" ? "Published at" : "Updated at"}
                </PaginationGroup.TableSortLabel>
              </TableCell>
              {currentUser !== null ? <TableCell>Actions</TableCell> : null}
            </TableRow>
          </TableHead>
          <TableBody>
            <QueryBoundary.DataRowsMap
              columns={
                includeAuthor ? (currentUser !== null ? 4 : 3) : currentUser !== null ? 3 : 2
              }
            >
              {(blog) => {
                return (
                  <TableRow>
                    <TableCell>
                      <InternalLink to={`/blogs/${blog.id}`}>{blog.title}</InternalLink>
                    </TableCell>
                    {includeAuthor ? (
                      <TableCell>
                        <UserLink
                          userId={blog.authorId}
                          username={blog.authorUsername}
                          displayName={blog.authorDisplayName}
                          profilePictureUrl={blog.authorProfilePictureUrl}
                        />
                      </TableCell>
                    ) : null}
                    <TableCell>
                      {dateColumn === "publishedAt"
                        ? blog.publishedAt
                          ? formatDateAndTime(blog.publishedAt)
                          : "Not published yet"
                        : formatDateAndTime(blog.updatedAt)}
                    </TableCell>
                    {currentUser !== null ? (
                      <TableCell>
                        <BlogDropdown blog={blog} />
                      </TableCell>
                    ) : null}
                  </TableRow>
                );
              }}
            </QueryBoundary.DataRowsMap>
          </TableBody>
          <TableFooter>
            <TableRow>
              <PaginationGroup.TablePagination recordCount={totalRecordCount} />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </Card>
  );
}

export default BlogsTable;
