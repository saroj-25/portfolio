import { SITE_URL } from "@/data/seo";
import type { courses } from "@/data/programmingCourses";

export function References({ course }: { course: (typeof courses)[number] }) {
  return (
    <>
      <h3>References and further reading</h3>
      <ul className="note-topics">
        {course.refs.map(([text, url]) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {text} ↗
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Resource({
  title,
  description,
  path,
  topics,
  file,
}: {
  title: string;
  description: string;
  path: string;
  topics?: string[];
  file?: string;
}) {
  const isDsa = path.startsWith("/notes/data-structures-and-algorithms");
  const data = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "@id": SITE_URL + path + "#resource",
    ...(path === "/notes/advanced-java" || isDsa || topics
      ? {
          educationalLevel: isDsa ? "Undergraduate" : "BCA 6th semester",
          teaches: topics,
          isPartOf: topics
            ? {
                "@id":
                  SITE_URL + path.slice(0, path.lastIndexOf("/")) + "#resource",
                "@type": "LearningResource",
                name: isDsa
                  ? "DSA Notes for BCA, TU CSIT and FWU CSIT"
                  : "Advanced Java Notes for BCA 6th Semester (CACS354)",
              }
            : undefined,
          hasPart: topics?.map((name, i) => ({
            "@type": "LearningResource",
            name,
            url: SITE_URL + path + "#concept-" + (i + 1),
          })),
        }
      : {}),
    name: title,
    description,
    url: SITE_URL + path,
    inLanguage: "en",
    learningResourceType: file ? "Lecture notes" : "Study guide",
    author: {
      "@type": "Person",
      "@id": SITE_URL + "/#person",
      name: "Saroj Bhandari",
      url: SITE_URL,
    },
    isAccessibleForFree: true,
    encoding: file
      ? {
          "@type": "MediaObject",
          contentUrl: SITE_URL + file,
          encodingFormat: "application/pdf",
        }
      : undefined,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
