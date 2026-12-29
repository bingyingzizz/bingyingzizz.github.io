# imp.simplicial-identities · implication · draft translation

def.simplicial + def.simplex-category + def.functor ⇒ prop.simplicial-identities

Identities for face and degeneracy maps

Write order-preserving maps as value sequences read from left to right. Precomposition with $\delta^i$ deletes the $i$-th term, and precomposition with $\sigma^i$ repeats the $i$-th term once. Performing the following operations on the value sequence of the identity map compares composite arrows in the simplex category.

Deleting $j$ and then $i<j$ is the same as deleting $i$ and then deleting at position $j-1$ the original $j$-th term. Repeating $j$ and then $i\le j$ is the same as repeating $i$ and then $j+1$; when $i=j$, one term occurs three times.

> continued in proofs/imp.simplicial-identities.en.2.md
