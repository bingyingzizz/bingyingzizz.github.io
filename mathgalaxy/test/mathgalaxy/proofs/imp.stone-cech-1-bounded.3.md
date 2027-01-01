# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 + `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

**有限逼近系统。** 取指标 $\lambda = (\mathcal{P}, \mathcal{Q})$，其中 $\mathcal{P}$ 是 $S$ 的有限闭开分划，$\mathcal{Q}$ 是 $S_{0}$ 的、细于 $p^{-1}\mathcal{P}$ 的有限闭开分划。它们按加细定向，$p$ 满故 $\mathcal{Q} \to \mathcal{P}$ 是有限集的满射，且由 `thm.stone-profinite` 和闭开分划分离点，$S = \varprojlim \mathcal{P}$、$S_{0} = \varprojlim \mathcal{Q}$。任何

> 续见 proofs/imp.stone-cech-1-bounded.4.md
