# imp.cr-regular · implication (derived) · draft translation

def.completely-regular-space ⇒ def.regular-space

Retain closedness of singletons and take preimages under the separating function

A completely regular space satisfies both $T_{3.5}$ and $T_{1}$, and a regular space satisfies both $T_{3}$ and $T_{1}$. It suffices to show that $T_{3.5}$ implies $T_{3}$.

Let $F$ be closed and $x\notin F$. Choose a continuous function $f:X\to[0,1]$ with $f(x)=0$ and with $f$ identically one on $F$. Then $f^{-1}([0,1/2))$ and $f^{-1}((1/2,1])$ are disjoint open sets containing $x$ and $F$ respectively.

A completely regular space separates a point from a closed set not containing it by a continuous function. The preimages of two disjoint open sets in the codomain yield regularity.

[Chinese original](./imp.cr-regular.md)
