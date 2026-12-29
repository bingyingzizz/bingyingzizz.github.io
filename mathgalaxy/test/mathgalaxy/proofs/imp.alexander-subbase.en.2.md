# imp.alexander-subbase · implication · draft translation

Fix $x\in X$ and take $x\in U\in\mathcal M$. By the subbasis condition of `def.topology-base`, $x\in S_1\cap\cdots\cap S_n\subseteq U$, where each $S_i$ is a subbasis element. Here $n>0$, otherwise $U=X$ already covers the whole space.

If none of $S_i$ belongs to $\mathcal M$, maximality implies adjoining $S_i$ allows a finite subcover. Hence $X\setminus S_i$ can be covered by finitely many members of $\mathcal M$. Combining these $n$ finite families and adding $U$ covers $X$, a contradiction. Thus every $x$ belongs to a subbasis open set in $\mathcal M$. These form a subbasis cover, which has a finite subcover by assumption, again contradicting the choice of $\mathcal M$.

[Chinese original](./imp.alexander-subbase.md)
