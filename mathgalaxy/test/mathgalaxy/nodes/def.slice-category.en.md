# slice category　`def.slice-category`
English entry · root `../`
[in graph](../#n=def.slice-category)　·　[Chinese page (authoritative)](./def.slice-category.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.
> fields: statement draft · notes reviewed · name derived

layer 15 · definition · cluster Presheaves and Yoneda (`cat.yoneda`) · Category Theory

## Statement · **draft**
Let $\mathcal{C}$ be a category and $T$ a presheaf on $\mathcal{C}$. The **slice category** $\mathcal{C}/T$ (also denoted $\mathcal{C}_{T}$) is defined as follows:

1. Objects are pairs $(X, s)$ of an object $X$ of $\mathcal{C}$ and a section $s \in T(X)$.
2. A morphism from $(X, s)$ to $(X', s')$ is $f : X \to X'$ such that $T(f)(s') = s$.

> continued in nodes/def.slice-category.en.2.md
