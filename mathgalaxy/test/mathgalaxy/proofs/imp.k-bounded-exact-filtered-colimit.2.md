# 共同阶段上逼近微分的余极限半范数
`imp.k-bounded-exact-filtered-colimit` · 推出 · strong 边 · 根 `../`

`def.k-bounded-exact` K-有界正合 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.filtered-category` 滤过范畴 + `def.bounded-seminormed-ab-hom` 半范数阿贝尔群的有界同态 → `prop.k-bounded-exact-filtered-colimit` K-有界正合沿滤过余极限保持

取近似实现下确界的两个代表元，移至共同阶段，由 `def.bounded-seminormed-ab-hom`，非扩张转移的界可取一，因此范数不增；由该阶段的三角不等式令误差趋零得到余极限的三角不等式；对称性与零元条件直接成立，故得到 `def.semi-normed-ab-group` 所要求的半范数。给定 $s\in M^n$ 和 $\varepsilon>0$，选 $s$ 的一个代表元与 $ds$ 的一个范数小于 $\|ds\|+\varepsilon/(2(K+1))$ 的代表元。由滤过性，在共同的更后阶段 $j$，后者的像恰为前者的像 $s_j$ 的微分，故 $\|ds_j\|\le\|ds\|+\varepsilon/(2(K+1))$。按 `def.k-bounded-exact` 在此阶段取 $u_j$ 满足 

> 续见 proofs/imp.k-bounded-exact-filtered-colimit.3.md
