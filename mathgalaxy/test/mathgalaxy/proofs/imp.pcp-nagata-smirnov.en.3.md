# imp.pcp-nagata-smirnov · implication · draft translation

$$\bigcup_n\left(P_n\setminus\bigcup_{j\le n}\overline{Q_j}\right),
\qquad \bigcup_n\left(Q_n\setminus\bigcup_{j\le n}\overline{P_j}\right)$$

contain $A,C$, respectively, and are disjoint because the term whose index is at least as large excludes the other term. Thus $X$ is normal.

**Construct the metric layer by layer.** For each basis element $B$ and positive integer $m$, use `lem.urysohn` to choose a continuous function $f_{B,m}:X\to[0,1]$ that on $\overline{V_m(B)}$ equals $1$ and on $X\setminus B$ equals $0$. Set

$$d_{n,m}(x,y)=\sup_{B\in\mathcal B_n}|f_{B,m}(x)-f_{B,m}(y)|,\qquad
d(x,y)=\sum_{n,m\ge1}2^{-n-m}d_{n,m}(x,y).$$

> continued in proofs/imp.pcp-nagata-smirnov.en.4.md
