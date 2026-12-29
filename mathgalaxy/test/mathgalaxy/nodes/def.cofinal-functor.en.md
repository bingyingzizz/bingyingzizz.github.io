# cofinal functor　`def.cofinal-functor`
English entry · root `../`
[in graph](../#n=def.cofinal-functor)　·　[Chinese page (authoritative)](./def.cofinal-functor.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 9 · definition · cluster Diagrams and Limits (`cat.limit`) · Category Theory

## Statement · **draft**
Let $F : J \to I$ be a functor. For $i \in I$, objects of the comma category $i \downarrow F$ are pairs $(j,f)$ with $j \in J$ and $f : i \to F(j)$. A morphism from $(j,f)$ to $(j',f')$ is specified by the condition $F(u)f=f'$ on a morphism $u:j\to j'$.

The functor $F$ is **cofinal** (also called **final**) if for each $i \in I$, the category $i \downarrow F$ is nonempty and connected.

> continued in nodes/def.cofinal-functor.en.2.md
