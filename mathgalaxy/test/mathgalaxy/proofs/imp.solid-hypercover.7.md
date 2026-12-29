# 超覆盖下降与分裂正合列的对偶
`imp.solid-hypercover` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `lem.stone-constant-acyclic` Stone 上常系数零调 + `thm.csz-free` 整值连续函数群的自由性 + `prop.bicomplex-spectral` 双复形给出谱序列 + `def.profinite-hypercover` 投射有限集的超覆盖 + `def.free-solid-group` 自由固态阿贝尔群 + `def.internal-hom` 内 Hom + `def.projective-object` 投射 / 内射对象 → `prop.solid-hypercover` 固态化把超覆盖变成正合列

由 `thm.csz-free` 每项都是自由阿贝尔群。每个像是下一项的子群，由 `thm.pid-free-submodule` 也自由。以这些像为分界的短正合列的商群都投射，所以逐段分裂。将各项看作离散凝聚态群，分裂仍保留，故对 $\mathbb Z$ 取内 Hom 后仍正合。每个连续整数值函数都经有限商分解，故函数群是有限商

> 续见 proofs/imp.solid-hypercover.8.md
