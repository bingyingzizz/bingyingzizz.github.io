# 在 Stonean 测试空间上计算内部导出 Hom
`imp.rhom-zs-chaus` · 推出 · strong 边 · 根 `../`

`cor.ext-cond-set-section` Ext 的截面公式 + `thm.real-banach-chaus-acyclic` 实 Banach 在紧 Hausdorff 上零调 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.stonean-free-retract` 自由紧空间的收缩核是 Stonean 空间 → `ex.chaus-banach-rhom` 紧空间对实 Banach 空间的导出 Hom

对界内 Stonean 空间 $T$，由自由凝聚态阿贝尔群的内 Ext 截面公式，
$$\underline{\operatorname{Ext}}^q_{\mathbb Z}(\mathbb Z[S],\underline N)(T)\cong H^q_{\mathrm{cond}}(S\times T,\underline N).$$
积仍是界内紧 Hausdorff 空间，故由实 Banach 系数的无环性，正次截面均为零。由限制到界内自由紧 Hausdorff 测试空间的等价可逐点判零和判同构，而这些空间都是 Stonean 的，故正次内 Ext 为零。

> 续见 proofs/imp.rhom-zs-chaus.2.md
