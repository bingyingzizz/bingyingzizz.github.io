# imp.normal-completely-regular · implication (derived) · draft translation

def.normal-space + lem.urysohn ⇒ def.completely-regular-space

Urysohn’s lemma for a point and a closed set

A normal space already satisfies $T_{1}$, so it suffices to prove $T_{3.5}$.

Suppose $F \subseteq X$ is closed and $x \notin F$. By $T_{1}$, $\{x\}$ is closed, so $F$ and $\{x\}$ are disjoint closed sets. By Urysohn's lemma there is a continuous function $f : X \to [0,1]$ such that

$$f(x)=0,\qquad f|_F\equiv1.$$

This separates a point and a closed set by a continuous function, giving complete regularity together with $T_1$.

Singletons are closed in a normal space. Applying Urysohn’s lemma to a singleton and a closed set missing it gives complete regularity.

[Chinese original](./imp.normal-completely-regular.md)
