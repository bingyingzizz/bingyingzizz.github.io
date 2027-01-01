# Two-Cocycles and Two-Coboundaries　`def.cocycle-2`
English entry · root `../`
[in graph](../#n=def.cocycle-2)　·　[Chinese page (authoritative)](./def.cocycle-2.md)

## Statement · **reviewed**
Let $R$ be a commutative unital ring, and $M$ a left $R[G]$-module. A **2-cochain** in the standard cochain complex is any map $c:G\times G\to M$. It is a **2-cocycle** if for all $g,h,k\in G$,
$$g\cdot c(h,k)+c(g,hk)=c(g,h)+c(gh,k).$$
It is a **2-coboundary** if there is a map $u:G\to M$ such that
$$c(g,h)=g\cdot u(h)-u(gh)+u(g).$$
Denote the sets of all 2-cocycles and 2-coboundaries by $Z^2(G,M)$ and $B^2(G,M)$, respectively. A cocycle is called normalized if in addition $c(1,g)=c(g,1)=0$.

> continued in nodes/def.cocycle-2.en.3.md
