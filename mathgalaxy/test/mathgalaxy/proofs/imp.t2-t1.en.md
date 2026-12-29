# imp.t2-t1 · implication (derived) · draft translation

def.hausdorff ⇒ def.t1-space

Writing the complement of a singleton as a union of open sets

Fix $y\in X$. For arbitrary $x\ne y$, by $T_2$ choose disjoint open sets containing $x,y$ respectively. The first open set is contained in $X\setminus\{y\}$, so every point of this complement is an interior point. Thus $\{y\}$ is closed. This holds for each $y$, so the space satisfies $T_1$.

The converse fails. In the cofinite topology on an infinite set, open sets are the empty set and sets whose complements are finite. Every singleton complement is open, so $T_1$ holds. But the intersection of any two nonempty open sets still misses only finitely many points and is therefore nonempty, so $T_2$ fails.

> continued in proofs/imp.t2-t1.en.2.md
