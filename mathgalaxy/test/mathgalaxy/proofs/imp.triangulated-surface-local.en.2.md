# imp.triangulated-surface-local · implication · draft translation

Write $S=|K|$ and use integer coefficients throughout. For a simplex $\sigma$, let $A_\sigma$ be the subcomplex consisting of all simplices not containing $\sigma$, and let $b$ be the barycenter of $\sigma$. Then $S\setminus\{b\}$ strongly deformation retracts onto $|A_\sigma|$. Concretely, for barycentric coordinates $(t_v)$, set $a=\min_{v\in\sigma}t_v$. For each vertex coordinate of $\sigma$, subtract $sa$, then divide all coordinates by $1-s|\sigma|a$, where $|\sigma|$ here denotes the number of vertices and $0\le s\le1$. Only the removed point $b$ can make the denominator zero; the support of the coordinates never expands, and at the endpoint it lies in the desired subcomplex.

> continued in proofs/imp.triangulated-surface-local.en.3.md
