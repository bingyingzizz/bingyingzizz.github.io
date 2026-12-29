# imp.linear-system-solutions · implication · draft translation

If $b$ already lies in the column space, adjoining this column does not change the column space. Otherwise adjoining $b$ to a basis of the original column space gives a basis of the new column space, increasing its dimension by one. Thus a solution exists if and only if $\operatorname{rank} A = \operatorname{rank}(A \mid b)$.

**Structure of the solutions.** If $x_0$ is one solution, then for every $u \in \ker T$, $A(x_0 + u) = b$, so $x_0 + \ker T \subseteq$ the solution set.

Conversely, if $x$ is also a solution, then $A(x - x_0) = 0$, that is, $x - x_0 \in \ker T$, so $x \in x_0 + \ker T$.

The two sets are equal.

> continued in proofs/imp.linear-system-solutions.en.3.md
