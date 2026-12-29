# 用形算子自伴性与标架展开计算系数
`imp.dg-II` · 推出 · strong 边 · 根 `../`

`def.second-fundamental-form` 第二基本形式 + `prop.weingarten-self-adjoint` 形算子的自伴性 + `lem.adapted-frame` 适配标架的余标架展开 → `prop.second-form-coordinates` 第二基本形式的坐标表示

由形算子自伴，$II(X,Y)=\langle X,W(Y)\rangle=\langle W(X),Y\rangle$，故第二基本形式对称。
用 $\mathrm{d}r = \sum_{i}\omega^{i}e_{i}$、$e_{3} = n$、$\mathrm{d}n = \mathrm{d}e_{3} = \sum_{i}\omega^{i}_{\ 3}e_{i}$：

$$II(v,w) = \langle \mathrm{d}r(v), -\mathrm{d}n(w)\rangle = -\sum_{i}\omega^{i}(v)\,\langle e_{i}, \mathrm{d}e_{3}(w)\rangle = -\sum_{i}\omega^{i}(v)\,\omega^{i}_{\ 3}(w).$$

再代入 $\omega^{i}_{\ 3} = \sum_{j}c_{ij}\omega^{j}$ 与 $h_{ij} = -c_{ij}$，并用 $c_{12} = c_{21}$：

> 续见 proofs/imp.dg-II.2.md
