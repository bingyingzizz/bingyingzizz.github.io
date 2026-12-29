# imp.archimedean-epsilon · implication · draft translation

**Existence of the floor.** Choose $N\in\mathbb N$ such that $N>|x|$, so $-N<x<N$. Let $S=\{m\in\mathbb Z:m\le x\}$. Since $-N\in S$ and $N$ is an upper bound, $\{N-m:m\in S\}$ is a nonempty set of natural numbers. By well-ordering of the natural numbers, it has a least element $N-n$; the corresponding $n$ is the greatest element of $S$, hence $n\le x$ and $n+1\notin S$, i.e. $x<n+1$.

**Uniqueness.** If $n\le x<n+1$ and $m\le x<m+1$, then $n<m$ would imply $m\ge n+1>x$, a contradiction; similarly for $m<n$. Hence $m=n$.

[Chinese original](./imp.archimedean-epsilon.md)
