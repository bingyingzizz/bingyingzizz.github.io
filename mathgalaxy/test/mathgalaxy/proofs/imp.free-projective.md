# 在自由紧空间的离散生成集上逐点提升
`imp.free-projective` · 推出 · strong 边 · 根 `../`

`prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 + `ax.choice` 选择公理 + `def.projective-object` 投射 / 内射对象 → `prop.free-projective` 自由紧 Hausdorff 空间的投射性

设 $P=\beta I$，给定满态射 $p:T\to S$ 与 $u:P\to S$。由 `prop.chaus-quotient-equiv`，紧 Hausdorff 空间之间的满态射为满射，故可用选择公理对每个基点 $i$ 选取 $t_i\in T$ 使 $p(t_i)=u(i)$。由 `prop.free-chaus-universal`，这一族唯一延拓为 $v:P\to T$。$pv$ 与 $u$ 在基上相等，故由延拓的唯一性处处相等。
