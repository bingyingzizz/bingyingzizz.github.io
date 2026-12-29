# 把函子在态射集上的作用化为与单位的后复合
`imp.adjoint-ff` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjunction-unit` 单位与余单位 + `def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.adjoint-full-faithful` 全忠实与单位

是双射。固定 $Y$，「对一切 $X$ 有 $\eta_{Y}\circ-$ 是双射」当且仅当 $\eta_{Y}$ 是同构。具体地，取 $X=GF(Y)$，取 $1_{GF(Y)}$ 的原像 $s$，则 $\eta_Ys=1_{GF(Y)}$。再取 $X=Y$，因 $\eta_Ys\eta_Y=\eta_Y$，由后复合的单性知 $s\eta_Y=1_Y$，故 $s$ 是 $\eta_{Y}$ 的逆；反之同构的后复合显然是双射。

$X, Y$ 任意，所以 $F$ 全忠实 $\iff$ 每个 $\eta_{Y}$ 是同构，即 $\eta$ 是自然同构。

> 续见 proofs/imp.adjoint-ff.4.md
