# imp.convex-hull-combinations · implication · reviewed translation

def.convex-hull + prop.convex-finite-combinations + def.convex-set ⇒ prop.convex-hull-combinations

Concatenate weights and use closure under convex combinations

Let $D$ consist of all finite convex combinations of points of $S$. A single weight of one gives $S\subseteq D$. By `prop.convex-finite-combinations`, every convex set containing $S$ also contains $D$. Taking intersections gives $D\subseteq\operatorname{conv}(S)$.

Take $u,v\in D$ with respective weights $(\lambda_i)$ and $(\mu_j)$. For $0\le t\le1$, concatenate the two lists of points and give them weights $(1-t)\lambda_i$ and $t\mu_j$. These are nonnegative, sum to $(1-t)+t=1$, and yield $(1-t)u+tv$. Thus $D$ is convex.

> continued in proofs/imp.convex-hull-combinations.en.2.md
