import { Page, useHash } from "@alextheman/components";
import { createTabGroup } from "@alextheman/components/Tab";
import { UserProfile } from "@lexicon/models";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import createObjectQueryBoundary from "src/groups/QueryBoundary/creators/createObjectQueryBoundary";
import AboutUser from "src/resources/Users/pages/UserProfile/AboutUser";
import UserBlogCollections from "src/resources/Users/pages/UserProfile/UserBlogCollections";
import UserBlogs from "src/resources/Users/pages/UserProfile/UserBlogs";
import useUserProfileQuery from "src/resources/Users/queries/useUserProfileQuery";
import subtitleFormatter from "src/utility/valueFormatters/subtitleFormatter";

interface UserProfileProps {
  userId: string;
}

type TabState = "blogs" | "collections" | "about";

const QueryBoundary = createObjectQueryBoundary<UserProfile>();

const Tab = createTabGroup<TabState>();

function UserProfile({ userId }: UserProfileProps) {
  const { data: user, isPending, error } = useUserProfileQuery(userId);

  const [tab, setTab] = useHash<TabState>("blogs");

  return (
    <QueryBoundary.Context data={user} isLoading={isPending} error={error}>
      <Tab.Context tab={tab} setTab={setTab}>
        <Page
          title={
            <QueryBoundary.Data>
              {(user) => {
                return (
                  <Stack spacing={2}>
                    <Avatar src={user.profilePictureUrl ?? ""} sx={{ width: 100, height: 100 }} />
                    <Typography variant="h6">{user.displayName ?? user.username}</Typography>
                  </Stack>
                );
              }}
            </QueryBoundary.Data>
          }
          subtitle={
            <QueryBoundary.Value propertyName="username" valueFormatter={subtitleFormatter} />
          }
          tabs={
            <Tab.List>
              <Tab.Item label="Blogs" value="blogs" />
              <Tab.Item label="Collections" value="collections" />
              <Tab.Item label="About" value="about" />
            </Tab.List>
          }
        >
          <QueryBoundary.Error />
          <QueryBoundary.Data>
            {(user) => {
              return (
                <>
                  <Tab.Panel value="about">
                    <AboutUser QueryBoundary={QueryBoundary} />
                  </Tab.Panel>
                  <Tab.Panel value="blogs">
                    <UserBlogs user={user} />
                  </Tab.Panel>
                  <Tab.Panel value="collections">
                    <UserBlogCollections user={user} />
                  </Tab.Panel>
                </>
              );
            }}
          </QueryBoundary.Data>
        </Page>
      </Tab.Context>
    </QueryBoundary.Context>
  );
}

export default UserProfile;
