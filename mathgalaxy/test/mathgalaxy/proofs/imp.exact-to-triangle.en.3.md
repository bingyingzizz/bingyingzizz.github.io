# imp.exact-to-triangle · implication · reviewed translation

Applying `thm.long-exact` to $0\to\ker\varphi\to M(f)\xrightarrow{\varphi}M^\bullet\to0$ gives in each degree
$$0\longrightarrow H^n(M(f))\xrightarrow{H^n(\varphi)}H^n(M^\bullet)\longrightarrow0.$$
Hence by `def.quasi-iso`, $\varphi$ is a quasi-isomorphism. What is used here is the ordinary long exact cohomology sequence already proved with the snake lemma.

By `def.derived-category`, $\varphi$ is invertible in the derived category; replacing the third term of the cone triangle of `def.distinguished-triangle` by means of it, and taking as last arrow the cone projection composed with $\varphi^{-1}$, gives the stated triangle in the derived category.

[Chinese original](./imp.exact-to-triangle.md)
