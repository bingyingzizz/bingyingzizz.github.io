# 分别转置两端的恒等态射
`imp.unit-counit-examples` · 推出 · strong 边 · 根 `../`

`def.adjunction-unit` 单位与余单位 + `prop.forgetful-adjoints-examples` 遗忘与含入的伴随 + `thm.sheafification` 层化 → `prop.unit-counit-examples` 常见伴随的单位与余单位

单位是左伴随取值上的恒等态射的转置，余单位是右伴随取值上的恒等态射的逆转置。在自由对象的双射中，前者限制到生成元，后者把每个以元素为标号的生成元送到该元素。

层化的双射把恒等态射送到层化映射。若 $S$ 已是层，恒等态射经 $S^\sharp$ 唯一分解给出余单位。记层化映射为 $\eta$，余单位为 $\varepsilon$。由定义 $\varepsilon\eta=1_S$，于是 $(\eta\varepsilon)\eta=\eta$，再由唯一性得 $\eta\varepsilon=1_{S^\sharp}$。

在 $i\dashv k$ 的双射中，连续映射只改变所用的拓扑，底层函数不变。分别代入两个恒等态射，就得到所述的单位和余单位。∎
