# 本原元的线性选取　`prop.primitive-element-one-separable`　·　说明
根 `../`

例外参数可以写出：取 $\alpha,\beta$ 极小多项式的全部根 $\alpha_i,\beta_j$，只需避开 $t=0$ 与各个 $(\alpha_i-\alpha)/(\beta-\beta_j)$，其中 $\beta_j\ne\beta$。

$\alpha$ 不必可分。$F$ 有限时，有限扩张都是单扩张（`cor.finite-field-extension-simple`），但本命题的计数不再保证能取到合适的 $t$。逐个合并生成元的论证见 `thm.primitive-element`。
