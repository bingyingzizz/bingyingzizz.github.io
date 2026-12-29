# 比较嵌套的去心球的约化同调
`imp.invariance-of-dimension` · 推出 · strong 边 · 根 `../`

`thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 + `prop.singular-chain-functor` 奇异链与同调的函子性 → `prop.invariance-of-dimension` 维数不变性

记 $\dot D$ 为 $D$ 去掉球心所得的空间，则有包含映射
$$\dot D'_1\xrightarrow{\ \gamma\ }h(\dot D_1)\xrightarrow{\ \alpha\ }\dot D'_2\xrightarrow{\ \beta\ }h(\dot D_2).$$

**复合是同构。** 沿半径收缩，$\dot D_1$ 与 $\dot D_2$ 都形变收缩到同一个小球面，所以包含映射 $\dot D_1\hookrightarrow\dot D_2$ 是同伦等价。经同胚 $h$ 搬运，$\beta\circ\alpha$ 是同伦等价。同理，$\alpha\circ\gamma$ 是同伦等价。由 `thm.homotopy-invariance` 与 `prop.singular-chain-functor`，$\beta_*\alpha_*$ 与 $\alpha_*\gamma_*$ 都是约化同调群的同构。前者推出 $\alpha_*$ 是单射，后者推出 $\alpha_*$ 是满射。因此对每个 $j$，
$$\widetilde H_j(h(\dot D_1))\cong\widetilde H_j(\dot D'_2).$$

> 续见 proofs/imp.invariance-of-dimension.3.md
