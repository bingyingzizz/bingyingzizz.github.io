# 与恒等映射的锥三角比较，再用可表函子检验
`imp.homotopy-equivalence-cone` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.contractible-complex` 可缩复形 + `def.distinguished-triangle` 导出三角 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 + `prop.homotopy-equivalence-criterion` 同伦等价的判据 + `prop.cohomological-functor-sequence` 三角的长正合列 + `lem.yoneda` 米田引理 → `prop.homotopy-equivalence-cone` 同伦等价的锥判据

**必要性。** 设 $f$ 是同伦等价。考虑 $1_K$ 与 $f$ 的锥三角，它们按 `def.distinguished-triangle` 都是导出三角。前两个分量取 $1_K:K\to K$ 与 $f:K\to L$，首个方块是等式 $f\circ1_K=f\circ1_K$。由 `prop.triangle-rotation` 的延拓性质，存在 $w:M(1_K)\to M(f)$ 补成三角之间的态射。前两个分量都是同伦等价，由 `lem.triangle-morphism`，$w$ 也是同伦等价。$M(1_K)$ 可缩，由 `prop.homotopy-equivalence-criterion` 它在同伦范畴中同构于零复形，故 

> 续见 proofs/imp.homotopy-equivalence-cone.3.md
