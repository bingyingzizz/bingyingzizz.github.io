# Stone 覆盖加细与内射维数移位
`imp.cond-stone-cech-acyclic-criterion` · 推出 · strong 边 · 根 `../`

内射层 $I$ 在任意此类固定覆盖上有正合的增广 Čech 复形：由凝聚态化保持纤维积（`prop.condensation-sheaf`），覆盖神经与代表层的神经一致；覆盖给出代表层满射（`prop.covering-sieve-epi`），其增广自由阿贝尔层神经由 `lem.covering-free-acyclic` 正合，反变取到内射层 $I$ 的 Hom 保正合（`prop.injective-criterion`）；由 `prop.free-abelian-sheaf-adjunction`，所得复形恰是 $I$ 的增广 Čech 复形。每个神经项仍是 Stone，故 $0\to F\to I\to Q\to0$ 逐项给出短正合的 Čech 复形；由 `thm.long-exact`，$Q$ 也满足第二条件。

> 续见 proofs/imp.cond-stone-cech-acyclic-criterion.7.md
