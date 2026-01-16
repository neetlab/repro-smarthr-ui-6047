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

export default function Another() {
  return (
    <>
      <Header />

      <Container>
        <Stack gap={1}>
          <PageHeading>別ページ</PageHeading>
          <Base padding={2}>
            <Text>
              このページは別ページです。
            </Text>

            <TextLink
              elementAs={Link}
              href="/"
            >
              ホームへ
            </TextLink>
          </Base>
        </Stack>
      </Container>
    </>
  );
}
