# special adjoint functor theorem　`thm.saft`
English entry · root `../`
[in graph](../#n=thm.saft)　·　[Chinese page (authoritative)](./thm.saft.md)

$$F(X) \;=\; \varprojlim_{(Y,\, f) \in (X \downarrow G)} Y$$
Here $\mathcal D$ itself must be small. For each $X$, all arrows $X\to G(Y)$ form a set, so the entire comma category can index a small limit. If $\mathcal D$ is merely locally small and has all small limits, this does not imply that the indexing category is small.

By `prop.small-complete-preorder`, $\mathcal D$ under these hypotheses must be a preorder, so the theorem has a narrow scope. For example, if $\mathcal C,\mathcal D$ are complete lattices, the theorem says that an order-preserving map $G$ preserving arbitrary infima has a left adjoint, and $F(x)=\inf\{y\in\mathcal D:x\le G(y)\}$.

> continued in nodes/thm.saft.en.3.md
