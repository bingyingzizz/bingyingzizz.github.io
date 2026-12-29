# 比较嵌套的去心球的约化同调
`imp.invariance-of-dimension` · 推出 · strong 边 · 根 `../`

`thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 + `prop.singular-chain-functor` 奇异链与同调的函子性 → `prop.invariance-of-dimension` 维数不变性

**比较球面。** 左边同构于 $\widetilde H_j(S^{n-1})$，右边同构于 $\widetilde H_j(S^{m-1})$。由 `thm.sphere-homology`，前者只在 $j=n-1$ 时非零，后者只在 $j=m-1$ 时非零。所以 $n=m$。

**图卡与流形。** 若两张图卡 $(W,\varphi)$、$(W',\psi)$ 的定义域相交，则 $\psi\circ\varphi^{-1}$ 是两个非空欧氏开集 $\varphi(W\cap W')$ 与 $\psi(W\cap W')$ 之间的同胚，故维数相同。若非空空间 $M$ 既是 $n$ 维又是 $m$ 维拓扑流形，在同一点各取一张图卡即得 $n=m$。∎
