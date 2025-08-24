export default function CaseStudyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <article className="py-12">
      <div className="max-w-4xl mx-auto px-8">
        {children}
      </div>
    </article>
  )
}