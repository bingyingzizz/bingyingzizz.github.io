# imp.metric-gdelta · implication · draft translation

def.metric-space + def.g-delta + def.closed-set + cor.archimedean-epsilon + prop.de-morgan-sets ⇒ prop.metric-gdelta

Covering a closed set with open balls of decreasing radius, then taking complements

Let $F$ be closed, and put $U_n=\bigcup_{y\in F}B(y,1/n)$. Every $U_n$ is open and contains $F$. If $x\notin F$, there exists $\varepsilon>0$ such that $B(x,\varepsilon)$ is disjoint from $F$. Choose $1/n<\varepsilon$; by symmetry of the metric, $x\notin U_n$. Hence $F=\bigcap_{n\ge1}U_n$. Taking complements gives the result for open sets. Separability and completeness are not needed.

[Chinese original](./imp.metric-gdelta.md)
