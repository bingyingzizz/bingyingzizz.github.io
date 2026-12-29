# 按直和展开并用不可约特征标正交性
`imp.character-multiplicity` · 推出 · strong 边 · 根 `../`

`thm.character-orthogonality` 不可约特征标的正交性 + `prop.character-operations` 特征标的运算 + `def.character-inner-product` 特征标配对 + `def.characteristic` 域的特征 → `cor.character-multiplicity` 重数与特征标配对

由直和的特征标公式，$\chi_V=\sum_j(n_j\cdot1_F)\chi_{V_j}$。与 $\chi_{V_i}$ 配对，利用双线性得到
$$\langle\chi_V,\chi_{V_i}\rangle=\sum_j (n_j\cdot1_F)\langle\chi_{V_j},\chi_{V_i}\rangle.$$
由不可约特征标的正交性，$j\ne i$ 时对应项为零，$j=i$ 时配对为一。于是右端只剩 $n_i\cdot1_F$。特征零时这唯一确定整数 $n_i$。

> 设 $G$ 是有限群，$F$ 为域，$|G|\cdot1_F\ne0$，$F$ 代数闭，$V$ 是有限维半单表示，$V\cong\bigoplus_i n_iV_i$，其中 $V_i$ 两两不同构不可约。则在 $F$ 中 $n_i\cdot1_F=\langle\chi_V,\chi_{V_i}\rangle$；$\operatorname{char}F=0$ 时即 $n_i=\langle\chi_V,\chi_{V_i}\rangle$。
