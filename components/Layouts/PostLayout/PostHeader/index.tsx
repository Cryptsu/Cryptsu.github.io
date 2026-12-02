import Style from "@/components/Style";
import BlinkingText from "@/components/BlinkingText";
import PostTitle from "./PostTitle";
import PostMetadatas from "./PostMetadatas";
import PostDescription from "./PostDescription";
import { theme } from "@/lib/styles/stitches.config";
import type { PropsWithChildren } from "react";
import type { CSS } from "@stitches/react";
import type { PostFrontMatterType } from "@/types/post.d";

type PostHeaderProps = PropsWithChildren<{
  frontMatter: PostFrontMatterType,
}>

const PostHeader = ({children, frontMatter, ...otherProps}: PostHeaderProps) => {
  /* I want to support Hot Reload via AutoRefresh component,
   * but with header title typing, it's hard to keep track
   * of the Y-coordinates, so I just disable typing instead. */
  return (
    <Style style={PostHeaderStyles} {...otherProps}>
      <PostTitle>
        <BlinkingText 
          text={frontMatter.title}
          blinkColor={theme.colors.secondary.value} 
          disableTyping={process.env.NODE_ENV === "development"}
        />
      </PostTitle>
      <PostDescription description={frontMatter.description}/>
      <PostMetadatas frontMatter={frontMatter}/>
    </Style>
  )
}

const PostHeaderStyles: CSS = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "0.5em",

  // Padding
  marginTop: "1.5em",
  marginBottom: "2.5em",
};

export default PostHeader;
