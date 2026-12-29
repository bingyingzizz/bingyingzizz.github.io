# 逐点计算极限与余极限
`imp.condab-section` · 推出 · strong 边 · 根 `../`

`def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.condensed-abelian-group-category` 凝聚态阿贝尔群范畴 CondAb + `thm.cond-equiv-fchaus` 凝聚态集就是自由紧 Hausdorff 空间上的层 + `prop.fchaus-sheaf` 自由紧 Hausdorff 空间上层的判据 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `thm.gleason` Gleason 定理 → `prop.condab-section` 截面函子保极限余极限

对一般 Stonean 测试对象 $S$，固定不可数强极限基数 $\kappa$ 且 $|S|<\kappa$。由 `prop.chaus-quotient-of-free`，取底集赋离散拓扑的 Stone–Čech 紧化 $F=\beta S^{\mathrm{disc}}$ 及其到 $S$ 的满射。离散空间的 Stone–Čech 紧化可用底集上的超滤子描述，而每个超滤子都是幂集的一个子集，所以
$$|F|\le 2^{2^{|S|}}<\kappa.$$
两次应用强极限条件即得严格不等式，故 $F$ 仍是界内自由紧空间的测试对象。由 `thm.gleason` 取截面。反变限制使评价于 $S$ 的函子成为评价于 

> 续见 proofs/imp.condab-section.4.md
