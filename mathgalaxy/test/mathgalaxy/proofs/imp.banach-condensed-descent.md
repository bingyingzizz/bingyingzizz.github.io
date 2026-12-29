# 粘合相容截面，再用收敛序列检测加法映射的连续性
`imp.banach-condensed-descent` · 推出 · strong 边 · 根 `../`

`prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 → `prop.banach-as-condensed` Banach 空间都是凝聚态阿贝尔群

**层条件。** 在界内紧 Hausdorff 测试空间上，覆盖是有限联合满射族 $q_i:S_i\to S$。逐点加法和取负保持连续性，预复合保持这些运算且满足函子律。给定相容截面 $f_i:S_i\to E$，在各纤维积 $S_i\times_S S_j$ 上相等意味着 $q_i(x)=q_j(y)$ 时 $f_i(x)=f_j(y)$。所以有唯一集合映射 $f:S\to E$ 使 $fq_i=f_i$。

对任意闭集 $D\subseteq E$，有 $f^{-1}(D)=\bigcup_i q_i(f_i^{-1}(D))$。由 `prop.compact-hausdorff-closed-map`，各 $q_i$ 是闭映射，故各项在 $S$ 中闭，有限并闭。这证明 $f$ 连续，因而满足凝聚态阿贝尔群的层条件。

> 续见 proofs/imp.banach-condensed-descent.2.md
