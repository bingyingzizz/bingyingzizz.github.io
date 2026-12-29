# 从离散生成集提升，再用自由紧化延拓
`imp-link.condepi-opensurj` · 推出 · strong 边 · 根 `../`

`prop.cond-epi` 凝聚态集满态射的判据 + `prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `def.locally-compact-space` 局部紧空间 + `ax.choice` 选择公理 → `prop.cond-epi-open-surjective` 紧提升与凝聚态满态射

取界内自由紧空间 $F=\beta I$ 和连续映射 $g:F\to Y$。由 `prop.weak-hausdorff-basic`，弱 Hausdorff 空间中紧 Hausdorff 空间的连续像 $g(F)$ 仍紧 Hausdorff。取紧 Hausdorff 的 $S\subseteq X$ 使 $g(F)\subseteq f(S)$，同理 $f(S)$ 紧 Hausdorff。对 $i\in I$ 选 $s_i\in S$ 使 $f(s_i)=g(i)$，把 $I$ 视为离散空间，由`prop.free-chaus-universal`唯一延拓成 $h:F\to S$。$fh$ 与 $g$ 在稠密集 $I$ 上一致且都取值于 Hausdorff 空间 $f(S)$，所以相等。`prop.cond-epi`给出结论。

> 续见 proofs/imp-link.condepi-opensurj.2.md
