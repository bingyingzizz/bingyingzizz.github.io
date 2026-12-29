# Stalks and germs　`def.stalk`
English entry · root `../`
[in graph](../#n=def.stalk)　·　[Chinese page (authoritative)](./def.stalk.md)

## Statement · **draft**
Let $X$ be a topological space, $T$ a set-valued presheaf on $X$, and $x\in X$. The stalk of $T$ at $x$ is the filtered colimit over the open neighborhoods of $x$, ordered by reverse inclusion:
$$T_x=\varinjlim_{U\ni x}T(U).$$
Concretely, its elements are germs of local sections $s\in T(U)$, denoted by $s_x$. For another section $t\in T(V)$, the two germs coincide if and only if there is an open neighborhood $x\in W\subseteq U\cap V$ such that $s|_W=t|_W$. A presheaf morphism $u:T\to T'$ induces a stalk map $u_x:T_x\to T'_x$, sending $s_x$ to $u_U(s)_x$.

> continued in nodes/def.stalk.en.3.md
