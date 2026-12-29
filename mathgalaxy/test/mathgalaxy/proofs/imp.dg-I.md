# 在适配标架中展开内积并取行列式
`imp.dg-I` · 推出 · strong 边 · 根 `../`

`def.first-fundamental-form` 第一基本形式 + `def.moving-frame` 活动标架 + `lem.adapted-frame` 适配标架的余标架展开 + `thm.chain-rule-multi` 多元链式法则 + `def.arc-length` 弧长 → `prop.first-form-coordinates` 第一基本形式的坐标表示

直接把 $\mathrm{d}r = \sum_{i}\omega^{i}e_{i}$ 代进定义，用 $\langle e_{i}, e_{j}\rangle = \delta_{ij}$：

$$I(v,w) = \Bigl\langle \sum_{i}\omega^{i}(v)e_{i},\ \sum_{j}\omega^{j}(w)e_{j}\Bigr\rangle = \sum_{i,j}\omega^{i}(v)\omega^{j}(w)\delta_{ij} = \sum_{i}\omega^{i}(v)\omega^{i}(w),$$

即 $I = \sum_{i}(\omega^{i})^{2}$；沿曲面 $\omega^{3} = 0$，只剩两项。

另一方面，把 $\mathrm dr=r_u\,\mathrm du+r_v\,\mathrm dv$ 代入并按双线性展开，交叉项的两个系数都为 $F$，故 $I = E\,\mathrm{d}u^{2}+2F\,\mathrm{d}u\,\mathrm{d}v+G\,\mathrm{d}v^{2}$ —— 两组分量是同一个张量在不同基下的矩阵。

> 续见 proofs/imp.dg-I.2.md
