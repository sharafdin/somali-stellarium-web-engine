import { source } from '@/lib/source';
import { Card, Cards } from 'fumadocs-ui/components/card';

function compareObjectives(a: string, b: string) {
  const [aMajor, aMinor] = a.split('.').map(Number);
  const [bMajor, bMinor] = b.split('.').map(Number);
  return aMajor - bMajor || aMinor - bMinor;
}

export function ObjectivesIndex() {
  const groups = new Map<string, { title: string; description?: string; href: string }[]>();

  for (const page of source.getPages()) {
    if (page.path.endsWith('/index.mdx')) continue;

    for (const objective of page.data.objectives ?? []) {
      const list = groups.get(objective) ?? [];
      list.push({
        title: page.data.title,
        description: page.data.description,
        href: page.url,
      });
      groups.set(objective, list);
    }
  }

  const objectives = [...groups.keys()].sort(compareObjectives);

  return (
    <>
      {objectives.map((objective) => (
        <div key={objective}>
          <h2>Objective {objective}</h2>
          <Cards>
            {groups
              .get(objective)!
              .sort((a, b) => a.href.localeCompare(b.href))
              .map((page) => (
                <Card key={page.href} title={page.title} description={page.description} href={page.href} />
              ))}
          </Cards>
        </div>
      ))}
    </>
  );
}
