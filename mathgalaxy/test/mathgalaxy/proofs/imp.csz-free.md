# 按字典序挑单项式，对序数超限归纳
`imp.csz-free` · 推出 · strong 边 · 根 `../`

`def.profinite` 投射有限空间 + `thm.wellordering` 良序定理 + `def.wellorder` 良序集 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-induction` 序数上的超限归纳 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.quotient-topology` 商拓扑 → `thm.csz-free` 整值连续函数群的自由性

把 $S$ 写成 $\{0,1\}^{\lambda}$ 的闭子空间，$\lambda$ 是一个序数：用 $S$ 的全部闭开子集的指示函数嵌入，把指标良序化（`thm.wellordering`），再按序型把指标编号为小于 $\lambda$ 的序数。对 $\mu \le \lambda$ 记 $S_{\mu}$ 为 $S$ 在 $\{0,1\}^{\mu}$ 中的像，$e_{i}$ 为第 $i$ 个坐标函数（幂等）。

> 续见 proofs/imp.csz-free.2.md
