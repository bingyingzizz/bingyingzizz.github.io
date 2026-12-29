# imp.stone-cech · implication · draft translation

By `prop.compact-hausdorff-closed-map`, $e_K$ is a closed map. In particular, $e_K(K)$ is closed and dense in $\beta K$, so equals $\beta K$. Thus $e_K$ is a continuous bijection, a homeomorphism by `prop.homeomorphism-criteria`.

**Embedding criterion for general spaces.** If $e_X$ is an embedding, $X$ is homeomorphic to a subspace of a cube, hence completely regular by `prop.tychonoff-cube`. Conversely, the criterion gives some embedding $j:X\to[0,1]^J$. Every coordinate function of this embedding belongs to the index set defining $e_X$, so there is a continuous coordinate map $P:Q_X\to[0,1]^J$ with $Pe_X=j$. Thus $e_X$ is injective and its inverse on the image is $j^{-1}P|_{e_X(X)}$, hence it is an embedding.

> continued in proofs/imp.stone-cech.en.5.md
