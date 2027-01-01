# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 + `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

**把范数控制到像上。** 投影 $S_{n+1} \to S_{n+1,\lambda}$ 未必满。对有限层中不在极限像内的每一点，必有某个更细层的像漏掉它，否则该点上各层纤维非空，由 `prop.compact-fip` 对有限离散层的紧乘积中的闭相容条件用有限交性质可取相容族，矛盾。对这些点取公共加细，故存在 $\mu \ge \lambda$，使 $S_{n+1,\mu} \to S_{n+1,\lambda}$ 的像等

> 续见 proofs/imp.stone-cech-1-bounded.10.md
