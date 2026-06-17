import { concepts } from "@/lib/concepts"
import { PresentationHeader } from "@/components/presentation-header"
import { ConceptGallery } from "@/components/concept-gallery"
import { PresentationFooter } from "@/components/presentation-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <PresentationHeader />
      <ConceptGallery concepts={concepts} />
      <PresentationFooter />
    </main>
  )
}
