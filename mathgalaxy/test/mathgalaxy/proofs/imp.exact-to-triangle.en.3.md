# imp.exact-to-triangle · implication · draft translation

Apply `thm.long-exact` to $0\to\ker\varphi\to M(f)\xrightarrow{\varphi}M^\bullet\to0$, obtaining in every degree
$$0\longrightarrow H^n(M(f))\xrightarrow{H^n(\varphi)}H^n(M^\bullet)\longrightarrow0.$$
Thus, by `def.quasi-iso`, $\varphi$ is a quasi-isomorphism. The long exact sequence being used here is the ordinary cohomology long exact sequence already proved using the snake lemma.

By `def.derived-category`, $\varphi$ is invertible in the derived category. Use it to replace the third term of the cone triangle of `def.distinguished-triangle`, and take for the final arrow the cone projection composed with $\varphi^{-1}$. This gives the stated distinguished triangle.

[Chinese original](./imp.exact-to-triangle.md)
