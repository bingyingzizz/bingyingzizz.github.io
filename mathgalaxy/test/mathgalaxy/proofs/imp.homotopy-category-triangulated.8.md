# 把复合映射的三个锥写成分块，显式给出八面体的收缩同伦
`imp.homotopy-category-triangulated` · 推出 · strong 边 · 根 `../`

`def.triangulated-category` 三角范畴 + `def.complex-shift` 复形的平移 + `def.distinguished-triangle` 导出三角 + `def.mapping-cone` 映射锥 + `def.homotopy` 同伦 + `prop.homotopy-ideal` 零伦态射理想 + `prop.triangle-rotation` 三角的旋转与延拓 + `lem.triangle-morphism` 三角态射的性质 → `prop.homotopy-category-triangulated` 同伦范畴的三角结构

$$\begin{aligned}a'p_1&=w_2^{-1}\iota_{gf}g=p_2g,&d_2a'&=\pi_{gf}aw_1=d_1,\\b'p_2&=w_3^{-1}\iota_g=p_3,&d_3b'&=\pi_gbw_2=f[1]d_2.\end{aligned}$$
又 $w_1[1]p_1[1]d_3=\iota_f[1]\pi_gw_3$，所以 $(w_1,w_2,w_3)$ 是从 $(a',b',p_1[1]d_3)$ 到 $(a,b,\iota_f[1]\pi_g)$ 的三角同构。因此前者也是导出三角。
