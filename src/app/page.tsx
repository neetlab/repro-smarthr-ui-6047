import Link from "next/link";
import {
  Base,
  Container,
  Header,
  PageHeading,
  Stack,
  Text,
  TextLink,
} from "smarthr-ui";
import { SomeComponent } from "./SomeComponent";

export default function Home() {
  return (
    <>
      <Header />

      <Container>
        <Stack gap={1}>
          <PageHeading>ホーム</PageHeading>
          <Base padding={2}>
            <Text>
              このアプリは、SmartHRのUIコンポーネントをNext.jsで使う例です
            </Text>

            <TextLink
              elementAs={Link}
              href="/another"
            >
              別ページへ
            </TextLink>

            <SomeComponent />
          </Base>
        </Stack>
      </Container>
    </>
  );
}
