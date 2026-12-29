# union and intersection　`def.union-inter`
English entry · root `../`
[in graph](../#n=def.union-inter)　·　[Chinese page (authoritative)](./def.union-inter.md)

For a family indexed by a set $I$, denoted $(A_i)_{i\in I}$, likewise define
$$x\in\bigcup_{i\in I}A_i\iff\exists i\in I,\ x\in A_i,$$
$$x\in\bigcap_{i\in I}A_i\iff\forall i\in I,\ x\in A_i\qquad(I\ne\emptyset).$$

If an ambient set $X$ has been fixed in advance, and only families consisting of subsets of $X$ are considered, define the intersection of the empty family to be $X$.

## Notes · **draft**
Existence of unions follows from `ax.union`, and for binary unions see also `thm.binunion`. For existence of intersections of nonempty families, see `prop.family-intersection`.

> continued in nodes/def.union-inter.en.4.md
