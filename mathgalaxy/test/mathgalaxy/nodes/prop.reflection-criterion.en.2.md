# Criterion for a Reflection　`prop.reflection-criterion`
English entry · root `../`
[in graph](../#n=prop.reflection-criterion)　·　[Chinese page (authoritative)](./prop.reflection-criterion.md)

## Statement · **reviewed**
Let $i:\mathcal D\hookrightarrow\mathcal C$ be the inclusion of a full subcategory and let $F:\mathcal C\to\mathcal D$ be a functor. Then $F\dashv i$ if and only if there exists a natural transformation $\eta:1_{\mathcal C}\to iF$ such that $\eta_{iY}$ is invertible for every $Y\in\mathcal D$ and $iF(\eta_X)=\eta_{iF(X)}$ holds for every $X\in\mathcal C$.

## Notes · **reviewed**
Invertibility gives a candidate factorization for each $X\to iY$. The compatibility equation lets one recover the original morphism from this factorization and ensures uniqueness.

> continued in nodes/prop.reflection-criterion.en.3.md
