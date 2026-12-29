# Inverse limit of a directed system of sets　`def.inverse-limit-sets`
English entry · root `../`
[in graph](../#n=def.inverse-limit-sets)　·　[Chinese page (authoritative)](./def.inverse-limit-sets.md)

## Statement · **draft**
Let $I$ be a nonempty directed poset. An **inverse system** of sets indexed by $I$, denoted $(X_i,f_{ij})$ consists of sets $X_i$ and transition maps $f_{ij}:X_j\to X_i$ ($i\le j$), requiring $f_{ii}=1_{X_i}$ and whenever $i\le j\le k$ we have $f_{ij}f_{jk}=f_{ik}$. Its **inverse limit** is the set of compatible families
$$\varprojlim_{i\in I}X_i=\Bigl\{(x_i)_i\in\prod_{i\in I}X_i:f_{ij}(x_j)=x_i\ (i\le j)\Bigr\},$$
with projections $p_i:\varprojlim_{i\in I}X_i\to X_i$. For any family satisfying $f_{ij}g_j=g_i$ and consisting of map

> continued in nodes/def.inverse-limit-sets.en.3.md
