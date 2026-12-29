# 将核表示为比较对象的收缩
`imp.completion-complex-criterion` · 推出 · strong 边 · 根 `../`

`lem.solid-completion-criterion` 完备化判据 + `def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `def.finitely-presented-abelian` 阿贝尔范畴中的有限可表示对象 + `def.generator` 生成元集 + `def.section-retraction` 截面与收缩 → `lem.completion-complex-criterion` 从复形比较推出核的比较

取 $K$ 的投射消解 $P^\bullet\to K[0]$，各项取生成元的直和。生成元紧，故微分矩阵逐列有限。逐项逐列施行 $F$ 得复形 $Q^\bullet$ 与链映射 $P^\bullet\to Q^\bullet$。把 $P^0\to K\to Y$ 唯一延拓到 $Q^0\to Y$。再复合到 $Z$ 或预合成 $Q^{-1}\to Q^0$ 时，所得映射预合成原生成元的比较映射都为零，故由唯一性均为零。这给出链映射 $Q^\bullet\to K[0]$。

> 续见 proofs/imp.completion-complex-criterion.3.md
