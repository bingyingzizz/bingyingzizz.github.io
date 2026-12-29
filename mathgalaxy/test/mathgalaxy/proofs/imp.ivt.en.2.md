# imp.ivt · implication · reviewed translation

If $f(\xi)>c$, take $\varepsilon=(f(\xi)-c)/2$. By continuity there exists $\delta>0$ such that all points of the interval at distance less than $\delta$ from $\xi$ satisfy $f(x)>c$. But $\xi-\delta$ is not an upper bound, so some $s\in S$ satisfies $\xi-\delta<s\le\xi$, a contradiction.

Thus $f(\xi)\le c$, and $f(b)>c$ implies $\xi<b$. If $f(\xi)<c$, use $\varepsilon=(c-f(\xi))/2$ similarly to choose $\delta>0$. Then $x=\min\{\xi+\delta/2,b\}$ satisfies $f(x)<c$ and $x>\xi$, contradicting the upper bound $\xi$. Hence $f(\xi)=c$.

The argument uses continuity only at points of the interval, so it also applies to one-sided neighborhoods of the endpoints.

[Chinese original](./imp.ivt.md)
