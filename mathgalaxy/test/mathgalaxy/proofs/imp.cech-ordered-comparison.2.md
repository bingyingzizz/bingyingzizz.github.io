# 将全指标与递增指标看成同一覆盖筛的投射消解
`imp.cech-ordered-comparison` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `prop.projective-coproduct` 投射对象的余积投射 → `prop.cech-ordered-comparison` 有序 Čech 复形

在开集 $V$ 上求值，指标是所有满足 $V\subseteq U_i$ 的 $i$。若无此指标，增广列全为零。否则固定其中一个 $a$。全指标链用首位插入 $a$ 收缩。递增链若已有 $a$ 则置零，否则在第 $j$ 位插入 $a$ 并乘 $(-1)^j$（从零编号），在增广项把 $1$ 送到顶点 $a$。若原链含 $a$，边界中仅删去 $a$ 后再插回的项非零，符号乘积为一。若原链不含 $a$，插入再删去 $a$ 给原链，其余项与先删后插逐对反号。因此两列都逐对象正合。收缩仅用于检验正合性，无需对 $V$ 自然。

> 续见 proofs/imp.cech-ordered-comparison.3.md
