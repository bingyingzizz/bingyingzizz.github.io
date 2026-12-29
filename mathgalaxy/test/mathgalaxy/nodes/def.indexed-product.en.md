# Cartesian product of an indexed family　`def.indexed-product`
English entry · root `../`
[in graph](../#n=def.indexed-product)　·　[Chinese page (authoritative)](./def.indexed-product.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 5 · definition · cluster Constructing Sets (`set.construct`) · Set Theory

## Statement · **draft**
Let $I$ be a set and $(A_i)_{i\in I}$ a family of sets. Its **Cartesian product** consists of the choice functions for the indexed family:
$$\prod_{i\in I}A_i:=\{f:I\to\bigcup_{i\in I}A_i\mid\forall i\in I,\ f(i)\in A_i\}.$$
For $j\in I$, the $j$-th projection is $\pi_j(f)=f(j)$.

## Notes · **draft**
For existence and the empty-index-set case, see `thm.arbitrary-product`.

> continued in nodes/def.indexed-product.en.2.md
