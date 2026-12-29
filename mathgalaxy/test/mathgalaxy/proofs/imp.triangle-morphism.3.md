# 对 Hom 长正合列应用五引理
`imp.triangle-morphism` · 推出 · strong 边 · 根 `../`

`def.distinguished-triangle` 导出三角 + `def.homotopy` 同伦 + `thm.five-lemma` 五引理 + `lem.yoneda` 米田引理 + `prop.cohomological-functor-sequence` 三角的长正合列 + `prop.triangle-rotation` 三角的旋转与延拓 → `lem.triangle-morphism` 三角态射的性质

若 $u, v$ 是同伦等价，则 $u_{*}, v_{*}$ 以及它们的平移 $u[1]_{*}, v[1]_{*}$ 都是双射 —— 由 `thm.five-lemma` 得中间的 $w_{*}$ 也是双射。这对**每个** $T$ 都成立，于是由 `lem.yoneda`，$w$ 本身就是同伦等价。∎

> 续见 proofs/imp.triangle-morphism.4.md
