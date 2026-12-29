# closed graph theorem　`thm.closed-graph`
English entry · root `../`
[in graph](../#n=thm.closed-graph)　·　[Chinese page (authoritative)](./thm.closed-graph.md)

Completeness of the domain cannot be omitted. Take the identity map on the space of continuous functions, from $(C[0,1],\|\cdot\|_1)$ to $(C[0,1],\|\cdot\|_\infty)$; see `ex.continuous-integral-norm` for the two norms and their completeness properties. By $\|h\|_1\le\|h\|_\infty$, uniform convergence implies convergence in the integral norm. If the same sequence converges in the domain and codomain to $f,g$, respectively, both are limits in the integral norm, so $f=g$, and the graph is closed. Yet $h_n(t)=\max\{1-nt,0\}$ ($n\ge1$) has supremum norm one and integral norm equal to the triangular area $1/(2n)$, so the map is unbounded.

> continued in nodes/thm.closed-graph.en.4.md
