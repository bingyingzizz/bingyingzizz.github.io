# 在 Hom 空间上平均，取等变映射
`imp.character-inner-product-hom` · 推出 · strong 边 · 根 `../`

`lem.fixed-space-dimension` 不动点维数与特征标 + `prop.character-operations` 特征标的运算 + `def.hom-conjugation-representation` Hom 共轭表示 + `prop.hom-conjugation-invariants` Hom 共轭表示的不变量 + `prop.hom-conjugation-tensor-dual` Hom 共轭表示的对偶张量实现 + `def.character-inner-product` 特征标配对 → `prop.character-inner-product-hom` 特征标配对与 Hom 维数

$$(\dim_F W^G)\cdot1_F=\frac1{|G|}\sum_h\chi_{V_1}(h)\chi_{V_2}(h^{-1})=\langle\chi_{V_1},\chi_{V_2}\rangle.$$

> 设 $G$ 是有限群，$F$ 为域，且 $|G|\cdot1_F\ne0$，$V_1,V_2$ 是有限维表示，特征标分别为 $\chi_{V_1},\chi_{V_2}$。则在 $F$ 中
$$\langle\chi_{V_1},\chi_{V_2}\rangle=\bigl(\dim_F\operatorname{Hom}_G(V_1,V_2)\bigr)\cdot1_F;$$
$\operatorname{char}F=0$ 时即 $\langle\chi_{V_1},\chi_{V_2}\rangle=\dim_F\operatorname{Hom}_G(V_1,V_2)$。
