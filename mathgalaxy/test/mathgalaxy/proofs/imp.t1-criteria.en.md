# imp.t1-criteria · implication · draft translation

def.t1-space + def.closed-set + prop.closed-closure-laws ⇒ prop.t1-criteria

Take complements of singletons and compare open neighborhoods

**Conditions 1 and 2.** A finite set is a finite union of singletons; by `prop.closed-closure-laws` finite unions of closed sets are closed, including the empty set. Conversely, singletons are finite.

**Condition 1 implies condition 3.** For distinct points $x,y$, $X\setminus\{y\}$ and $X\setminus\{x\}$ are open neighborhoods of $x,y$ respectively, each omitting the other point.

**Condition 3 implies condition 4.** The point $x$ belongs to each of its open neighborhoods. Each $y\ne x$ is absent from some open neighborhood of $x$ and hence is absent from their intersection.

> continued in proofs/imp.t1-criteria.en.2.md
