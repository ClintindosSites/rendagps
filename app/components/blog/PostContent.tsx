import { MDXRemote } from "next-mdx-remote/rsc";

import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

interface PostContentProps {
  content: string;
}

export default function PostContent({ content }: PostContentProps) {
  return (
    <div
      className="
        prose prose-slate
        max-w-none

        prose-headings:font-bold
        prose-headings:tracking-tight
        prose-headings:text-foreground
        prose-headings:scroll-mt-36

        prose-h2:mt-12
        prose-h2:mb-5
        prose-h2:text-2xl

        prose-h3:mt-8
        prose-h3:text-xl

        prose-p:leading-8
        prose-p:text-slate-700

        prose-a:font-medium
        prose-a:text-secondary
        prose-a:underline
        hover:prose-a:text-primary

        prose-strong:text-foreground

        prose-li:text-slate-700

        prose-blockquote:border-secondary
        prose-blockquote:bg-emerald-50
        prose-blockquote:py-2
        prose-blockquote:pr-4

        prose-img:rounded-xl

        prose-th:bg-primary
        prose-th:p-3
        prose-th:text-white
        prose-td:p-3

        lg:prose-lg
      "
    >
      <MDXRemote
        source={content}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],

            rehypePlugins: [
              rehypeSlug,

              [
                rehypeAutolinkHeadings,
                {
                  behavior: "wrap",
                },
              ],
            ],
          },
        }}
        components={{
          table: ({ children, ...props }) => (
            <div className="my-8 overflow-x-auto rounded-xl border border-border">
              <table {...props} className="my-0 min-w-full">
                {children}
              </table>
            </div>
          ),
        }}
      />
    </div>
  );
}
