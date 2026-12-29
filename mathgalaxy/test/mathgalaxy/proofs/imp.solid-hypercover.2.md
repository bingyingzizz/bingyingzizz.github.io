# 超覆盖下降与分裂正合列的对偶
`imp.solid-hypercover` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `lem.stone-constant-acyclic` Stone 上常系数零调 + `thm.csz-free` 整值连续函数群的自由性 + `prop.bicomplex-spectral` 双复形给出谱序列 + `def.profinite-hypercover` 投射有限集的超覆盖 + `def.free-solid-group` 自由固态阿贝尔群 + `def.internal-hom` 内 Hom + `def.projective-object` 投射 / 内射对象 → `prop.solid-hypercover` 固态化把超覆盖变成正合列

像局部选取顶点，再给每个单形添一个新首顶点，规定第零面为原单形，其余面依次为原各面的锥。由归纳这些面相容，匹配映射满射，沿它拉回得到覆盖，故加细后可填充。只需对最初有限族中相同的面沿用同一选择，加细时保留原标号（即使不同标号的面限制后重合）。有限多次取

> 续见 proofs/imp.solid-hypercover.3.md
