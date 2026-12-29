# 与恒等映射的锥三角比较，再用可表函子检验
`imp.homotopy-equivalence-cone` · 推出 · strong 边 · 根 `../`

`def.mapping-cone` 映射锥 + `def.contractible-complex` 可缩复形 + `def.distinguished-triangle` 导出三角 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 + `prop.homotopy-equivalence-criterion` 同伦等价的判据 + `prop.cohomological-functor-sequence` 三角的长正合列 + `lem.yoneda` 米田引理 → `prop.homotopy-equivalence-cone` 同伦等价的锥判据

**充分性。** 设 $M(f)$ 可缩，则 $M(f)$ 及其平移 $M(f)[-1]$ 在同伦范畴中都是零对象。任取复形 $P$，对 $f$ 的锥三角应用 `prop.cohomological-functor-sequence` 中的上同调函子 $\operatorname{Hom}_{\mathbf K}(P,-)$，得到正合段
$$0=\operatorname{Hom}_{\mathbf K}(P,M(f)[-1])\to\operatorname{Hom}_{\mathbf K}(P,K)\xrightarrow{f_*}\operatorname{Hom}_{\mathbf K}(P,L)\to\operatorname{Hom}_{\mathbf K}(P,M(f))=0.$$
所以 $f_*$ 对每个 $P$ 都是双射，且关于 $P$ 自然。由 

> 续见 proofs/imp.homotopy-equivalence-cone.5.md
