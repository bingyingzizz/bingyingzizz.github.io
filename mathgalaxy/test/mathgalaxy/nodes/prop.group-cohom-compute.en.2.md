# Computing Group Cohomology via the Bar Resolution　`prop.group-cohom-compute`
English entry · root `../`
[in graph](../#n=prop.group-cohom-compute)　·　[Chinese page (authoritative)](./prop.group-cohom-compute.md)

$$C^{n}(G, M) := \operatorname{Hom}_{R[G]}\bigl(B_{n},\ M\bigr) \;\cong\; \bigl\{\, c : G^{n} \to M \,\bigr\}$$

($C^{0}(G, M) = M$, with $G^{0}$ understood to be a singleton), with differential

$$(\delta c)(g_{1}, \cdots, g_{n+1}) := g_{1} c(g_{2}, \cdots, g_{n+1}) + \sum_{i=1}^{n} (-1)^{i} c(g_{1}, \cdots, g_{i} g_{i+1}, \cdots, g_{n+1}) + (-1)^{n+1} c(g_{1}, \cdots, g_{n}) .$$

Then $H^{n}(G, M) \cong H^{n}\bigl(C^{\bullet}(G, M)\bigr)$ for all $n \ge 0$.

> continued in nodes/prop.group-cohom-compute.en.3.md
