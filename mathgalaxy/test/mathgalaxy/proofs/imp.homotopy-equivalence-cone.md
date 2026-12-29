# 与恒等映射的锥三角比较，再用可表函子检验
`imp.homotopy-equivalence-cone` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.contractible-complex` 可缩复形 + `def.distinguished-triangle` 导出三角 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 + `prop.homotopy-equivalence-criterion` 同伦等价的判据 + `prop.cohomological-functor-sequence` 三角的长正合列 + `lem.yoneda` 米田引理 → `prop.homotopy-equivalence-cone` 同伦等价的锥判据

**恒等映射的锥。** 按 `def.mapping-cone`，$M(1_K)$ 的微分是 $d(k,l)=(-dk,k+dl)$。令 $h(k,l)=(l,0)$，则
$$(dh+hd)(k,l)=(-dl,l)+(k+dl,0)=(k,l).$$
按 `def.contractible-complex`，$M(1_K)$ 可缩。

> 续见 proofs/imp.homotopy-equivalence-cone.2.md
